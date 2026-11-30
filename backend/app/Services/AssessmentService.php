<?php

namespace App\Services;

use App\Enums\ScoreClass;
use App\Enums\ScoreScale;
use App\Models\AnswerOption;
use App\Models\ParticipantType;
use App\Models\QuestionGroup;
use App\Models\Section;
use App\Models\StressClass;
use Illuminate\Support\Collection;

class AssessmentService
{
    public function calculateScore(array $validatedData)
    {
        $answers = $validatedData["answers"];
        $fromParticipantType = $validatedData["participantType"];

        /**
         * @var ParticipantType $participantType
         */
        $participantType = ParticipantType::where("code", $fromParticipantType)->firstOrFail();

        /**
         * @var Collection<int, Section> $sections
         */
        $allSections = Section::all();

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

        $sections = collect($answers)->mapWithKeys(function ($sectionAnswers, $sectionCode) use ($allSections, $answerValues, $questionGroupCodes, $stressClasses, $participantType) {
            $scores = collect($sectionAnswers)->mapWithKeys(function ($groupAnswers, $groupCode) use ($answerValues) {
                $scaled = $this->calculateGroupScore($groupAnswers, $answerValues);
                $class = $this->mapToScoreClass($scaled);

                return [$groupCode => compact("scaled", "class")];
            });

            $stress = $this->mapToStressClass($scores, $questionGroupCodes, $stressClasses);

            $content = $stress
                ->sectionStressClasses()
                ->where("section_id", $allSections->where("code", $sectionCode)->pluck("section_id")->firstOrFail())
                ->firstOrFail()
                ->participantStresses()
                ->where("pt_id", $participantType->pt_id)
                ->firstOrFail()
                ->translations()
                ->get();

            return [$sectionCode => compact("scores", "stress", "content")];
        });

        $total["scores"] = $questionGroupCodes->mapWithKeys(function ($groupCode) use ($sections) {
            $groupScaledTotal = $sections->sum(fn ($section) => $section["scores"][$groupCode]["scaled"]);

            $scaled = round($groupScaledTotal / $sections->count(), 2);
            $class = $this->mapToScoreClass($scaled);

            return [$groupCode => compact("scaled", "class")];
        });

        $total["stress"] = $this->mapToStressClass($total["scores"], $questionGroupCodes, $stressClasses);

        $description = $this->getResultDescription($participantType, $total["scores"]);

        return compact("sections", "total", "description");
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
    private function mapToStressClass($scores, $questionGroupCodes, $stressClasses): StressClass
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

        return $stressClasses->where("code", $stressClassCode)->firstOrFail();
    }

    /**
     * @param  Collection<string, array{scaled: float, class: ScoreClass}>  $scores
     */
    private function getResultDescription(ParticipantType $participantType, Collection $scores): array
    {
        return $participantType->code === ParticipantType::EMPLOYEE ? $this->getEmployeeResultDescription($scores) : $this->getLeaderResultDescription($scores);
    }

    /**
     * @param  Collection<string, array{scaled: float, class: ScoreClass}>  $scores
     */
    private function getEmployeeResultDescription(Collection $scores): array
    {
        $demandScoreClass = $scores["demand"]["class"];
        $resourceScoreClass = $scores["resource"]["class"];

        return match (true) {
            $demandScoreClass === ScoreClass::LOW && $resourceScoreClass === ScoreClass::LOW => [
                "name" => "Nook",
                "title" => "A quiet patch",
                "description" => "Digital demands are currently low, and resources are limited too. There may be breathing room now, but stronger foundations would help if new tools, tasks or expectations arrive.",
            ],
            $demandScoreClass === ScoreClass::LOW && $resourceScoreClass === ScoreClass::MODERATE => [
                "name" => "Sprout",
                "title" => "Space to prepare",
                "description" => "Digital demands are light, with some resources already in place. This gives you breathing room to prepare for future changes at a manageable pace.",
            ],
            $demandScoreClass === ScoreClass::LOW && $resourceScoreClass === ScoreClass::HIGH => [
                "name" => "Spark",
                "title" => "Support in reserve",
                "description" => "Digital demands are currently light, while resources are strong. You have a well-supported base to draw on when needs change, with capacity available for useful opportunities.",
            ],
            $demandScoreClass === ScoreClass::MODERATE && $resourceScoreClass === ScoreClass::LOW => [
                "name" => "Loop",
                "title" => "Everyday friction",
                "description" => "Digital demands are moderate, but limited resources can make everyday work harder than it needs to be. A smoother workflow, clearer arrangements or accessible help could make a difference.",
            ],
            $demandScoreClass === ScoreClass::MODERATE && $resourceScoreClass === ScoreClass::MODERATE => [
                "name" => "Tempo",
                "title" => "A steady rhythm",
                "description" => "Digital demands and resources are reasonably matched. You have a workable rhythm, with support that fits what your current situation asks of you.",
            ],
            $demandScoreClass === ScoreClass::MODERATE && $resourceScoreClass === ScoreClass::HIGH => [
                "name" => "Scout",
                "title" => "Room to explore",
                "description" => "Strong resources support you through a moderate level of digital demand. You have a useful foundation for handling change and trying improvements without taking everything on at once.",
            ],
            $demandScoreClass === ScoreClass::HIGH && $resourceScoreClass === ScoreClass::LOW => [
                "name" => "Juggle",
                "title" => "Full hands",
                "description" => "Digital work is asking a lot of you, while the resources available offer limited support. That can leave little room to pause or recover. A lighter load and more dependable support could make a difference.",
            ],
            $demandScoreClass === ScoreClass::HIGH && $resourceScoreClass === ScoreClass::MODERATE => [
                "name" => "Ripple",
                "title" => "Support catching up",
                "description" => "Some support is already in place, but the demands of digital work are stretching beyond it. There is a foundation to build on. It needs to match what work is asking of you.",
            ],
            $demandScoreClass === ScoreClass::HIGH && $resourceScoreClass === ScoreClass::HIGH => [
                "name" => "Sway",
                "title" => "Busy, with backup",
                "description" => "Digital work is demanding, and strong resources help you meet those demands. That support is an important part of keeping a busy situation manageable.",
            ],
        };
    }

    /**
     * @param  Collection<string, array{scaled: float, class: ScoreClass}>  $scores
     */
    private function getLeaderResultDescription(Collection $scores): array
    {
        $demandScoreClass = $scores["demand"]["class"];
        $resourceScoreClass = $scores["resource"]["class"];

        return match (true) {
            $demandScoreClass === ScoreClass::LOW && $resourceScoreClass === ScoreClass::LOW => [
                "name" => "Nook Nest",
                "title" => "A quiet patch",
                "description" => "Your answers suggest low digital demands and limited resources across your organisation. There may be breathing room now. Strengthening skills, routines and support during this quieter period could make future changes easier to handle.",
            ],
            $demandScoreClass === ScoreClass::LOW && $resourceScoreClass === ScoreClass::MODERATE => [
                "name" => "Sprout Patch",
                "title" => "Space to prepare",
                "description" => "Your answers suggest light digital demands, with some resources already available across your organisation. This creates space to prepare for future changes gradually. Building on one useful skill, routine or connection is a practical starting point.",
            ],
            $demandScoreClass === ScoreClass::LOW && $resourceScoreClass === ScoreClass::HIGH => [
                "name" => "Spark Sprinkle",
                "title" => "Support in reserve",
                "description" => "Your answers suggest light digital demands alongside strong resources across your organisation. There is a well-supported base to draw on when needs change. A meaningful opportunity can put those resources to use when it serves a real need.",
            ],
            $demandScoreClass === ScoreClass::MODERATE && $resourceScoreClass === ScoreClass::LOW => [
                "name" => "Loop Bundle",
                "title" => "Everyday friction",
                "description" => "Your answers suggest moderate digital demands alongside limited resources. Everyday tasks across your organisation may take more effort than they need to. Clearer arrangements, smoother workflows and accessible help could ease that friction.",
            ],
            $demandScoreClass === ScoreClass::MODERATE && $resourceScoreClass === ScoreClass::MODERATE => [
                "name" => "Tempo Band",
                "title" => "A steady rhythm",
                "description" => "Your answers suggest that digital demands and resources are reasonably matched across your organisation. There is a workable rhythm to build on. Keeping useful routines and adjusting to changes can help maintain it.",
            ],
            $demandScoreClass === ScoreClass::MODERATE && $resourceScoreClass === ScoreClass::HIGH => [
                "name" => "Scout Crew",
                "title" => "Room to explore",
                "description" => "Your answers suggest strong resources alongside moderate digital demands across your organisation. There is room to explore a useful improvement at a manageable pace, while keeping the support that already helps people in place.",
            ],
            $demandScoreClass === ScoreClass::HIGH && $resourceScoreClass === ScoreClass::LOW => [
                "name" => "Juggle Troupe",
                "title" => "Full hands",
                "description" => "Your answers suggest that digital work is asking a lot of your organisation, while resources offer limited support. A lighter load and more dependable help could give people more room to pause and recover.",
            ],
            $demandScoreClass === ScoreClass::HIGH && $resourceScoreClass === ScoreClass::MODERATE => [
                "name" => "Ripple Pond",
                "title" => "Support catching up",
                "description" => "Your answers suggest that some support is in place, but digital demands are stretching beyond it. There is a foundation to build on across your organisation. Strengthening the right resources could help support catch up.",
            ],
            $demandScoreClass === ScoreClass::HIGH && $resourceScoreClass === ScoreClass::HIGH => [
                "name" => "Sway Grove",
                "title" => "Busy, with backup",
                "description" => "Your answers suggest high digital demands alongside strong resources across your organisation. Digital work can stay manageable when that support is sustained. Protecting it helps people handle change without relying on constant extra effort.",
            ],
        };
    }
}
