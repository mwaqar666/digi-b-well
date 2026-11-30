<?php

namespace App\Services;

use App\Enums\ScoreClass;
use App\Enums\ScoreScale;
use App\Models\AnswerOption;
use App\Models\ParticipantType;
use App\Models\QuestionGroup;
use App\Models\StressClass;
use Illuminate\Support\Collection;

class AssessmentService
{
    public function calculateScore(array $validatedData)
    {
        $answers = $validatedData["answers"];
        $fromParticipantType = $validatedData["participant_type"];

        /**
         * @var ParticipantType $participantType
         */
        $participantType = ParticipantType::where("code", $fromParticipantType)->firstOrFail();

        /**
         * @var Collection<int, int> $answerValues
         */
        $answerValues = AnswerOption::pluck("value");

        /**
         * @var Collection<int, string> $questionGroupCodes
         */
        $questionGroupCodes = QuestionGroup::pluck("code");

        /**
         * @var Collection<int, StressClass> $stressClasses
         */
        $stressClasses = StressClass::all();

        $sections = collect($answers)->mapWithKeys(function ($sectionAnswers, $sectionCode) use ($answerValues, $questionGroupCodes, $stressClasses) {
            $scores = collect($sectionAnswers)->mapWithKeys(function ($groupAnswers, $groupCode) use ($answerValues) {
                $scaled = $this->calculateGroupScore($groupAnswers, $answerValues);
                $class = $this->mapToScoreClass($scaled);

                return [$groupCode => compact("scaled", "class")];
            });

            $stress = $this->mapToStressClass($scores, $questionGroupCodes, $stressClasses);

            return [$sectionCode => compact("scores", "stress")];
        });

        $total["scores"] = $questionGroupCodes->mapWithKeys(function ($groupCode) use ($sections) {
            $groupScaledTotal = $sections->sum(fn ($section) => $section["scores"][$groupCode]["scaled"]);

            $scaled = round($groupScaledTotal / $sections->count(), 2);
            $class = $this->mapToScoreClass($scaled);

            return [$groupCode => compact("scaled", "class")];
        });

        $total["stress"] = $this->mapToStressClass($total["scores"], $questionGroupCodes, $stressClasses);

        return compact("sections", "total");
    }

    /**
     * @param  array<string, int>  $groupAnswers
     * @param  Collection<int, int>  $answerValues
     */
    private function calculateGroupScore(array $groupAnswers, $answerValues): float
    {
        $groupAnswerCollection = collect($groupAnswers);

        $originalScore = $groupAnswerCollection->sum();

        $minPossibleScore = $groupAnswerCollection->count() * $answerValues->min();
        $maxPossibleScore = $groupAnswerCollection->count() * $answerValues->max();

        $scaled = $this->mapToScale($originalScore, $minPossibleScore, $maxPossibleScore, ScoreScale::MIN->value, ScoreScale::MAX->value);

        return round($scaled, 2);
    }

    private function mapToScale(float $xValue, float $xStart, float $xEnd, float $yStart, float $yEnd): float
    {
        return $yStart + (($xValue - $xStart) * (($yEnd - $yStart) / ($xEnd - $xStart)));
    }

    private function mapToScoreClass(float $score): ScoreClass
    {
        $scoreClassCount = count(ScoreClass::cases());
        $stepSize = (ScoreScale::MAX->value - ScoreScale::MIN->value) / $scoreClassCount;

        $breakPointLowMod = 1 + ($stepSize * 1);
        $breakPointModHigh = 1 + ($stepSize * 2);

        return match (true) {
            $score < $breakPointLowMod => ScoreClass::LOW,
            $score < $breakPointModHigh => ScoreClass::MODERATE,
            default => ScoreClass::HIGH,
        };
    }

    /**
     * @param  Collection<string, array{scaled: float, class: ScoreClass}>  $scores
     * @param  Collection<int, string>  $questionGroupCodes
     * @param  Collection<int, StressClass>  $stressClasses
     */
    private function mapToStressClass($scores, $questionGroupCodes, $stressClasses)
    {
        $scoreClassByGroup = $questionGroupCodes->mapWithKeys(function ($groupCode) use ($scores) {
            return [$groupCode => $scores[$groupCode]["class"]];
        });

        $demandScoreClass = $scoreClassByGroup["demand"];
        $resourceScoreClass = $scoreClassByGroup["resource"];

        $stressClassCode = match (true) {
            $demandScoreClass === ScoreClass::LOW && $resourceScoreClass === ScoreClass::LOW => StressClass::BALANCE_LOW,
            $demandScoreClass === ScoreClass::LOW && $resourceScoreClass === ScoreClass::MODERATE => StressClass::READINESS,
            $demandScoreClass === ScoreClass::LOW && $resourceScoreClass === ScoreClass::HIGH => StressClass::READINESS,
            $demandScoreClass === ScoreClass::MODERATE && $resourceScoreClass === ScoreClass::LOW => StressClass::STRESS,
            $demandScoreClass === ScoreClass::MODERATE && $resourceScoreClass === ScoreClass::MODERATE => StressClass::BALANCE_PROPORTIONAL,
            $demandScoreClass === ScoreClass::MODERATE && $resourceScoreClass === ScoreClass::HIGH => StressClass::READINESS,
            $demandScoreClass === ScoreClass::HIGH && $resourceScoreClass === ScoreClass::LOW => StressClass::STRESS,
            $demandScoreClass === ScoreClass::HIGH && $resourceScoreClass === ScoreClass::MODERATE => StressClass::STRESS,
            $demandScoreClass === ScoreClass::HIGH && $resourceScoreClass === ScoreClass::HIGH => StressClass::BALANCE_PROPORTIONAL,
        };

        $stressClass = $stressClasses->where("code", $stressClassCode)->firstOrFail();

        $stressClass->sections();

        return $stressClass;
    }
}
