<?php

namespace Database\Seeders;

use App\Models\AnswerOption;
use App\Models\Language;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Collection;

class AnswerOptionSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        /** @var Collection<Language> $languages */
        $languages = Language::select("code")->get();

        $answerOptions = [
            [
                "answerOption" => ["value" => AnswerOption::FALSE],
                "translations" => $languages->map(function (Language $language) {
                    $translation = match ($language->code) {
                        "en" => ["body" => "Not true at all"],
                        "hr" => ["body" => "Uopce nije tocno"],
                        "sl" => ["body" => "Sploh ni res"],
                        "sk" => ["body" => "Vobec nie je Pravda"],
                        "pl" => ["body" => "Zupelnie nieprawda"],
                        "de" => ["body" => "Ueberhaupt nicht zutreffend"],
                        "it" => ["body" => "Per niente vero"],
                    };

                    return ["language_code" => $language->code, ...$translation];
                }),
            ],
            [
                "answerOption" => ["value" => AnswerOption::RATHER_FALSE],
                "translations" => $languages->map(function (Language $language) {
                    $translation = match ($language->code) {
                        "en" => ["body" => "Rather false"],
                        "hr" => ["body" => "Uglavnom netocno"],
                        "sl" => ["body" => "Precej neresnicno"],
                        "sk" => ["body" => "Skor nepravda"],
                        "pl" => ["body" => "Raczej nieprawda"],
                        "de" => ["body" => "Eher falsch"],
                        "it" => ["body" => "Piuttosto falso"],
                    };

                    return ["language_code" => $language->code, ...$translation];
                }),
            ],
            [
                "answerOption" => ["value" => AnswerOption::NEUTRAL],
                "translations" => $languages->map(function (Language $language) {
                    $translation = match ($language->code) {
                        "en" => ["body" => "Somewhat true"],
                        "hr" => ["body" => "Donekle tocno"],
                        "sl" => ["body" => "Delno res"],
                        "sk" => ["body" => "Ciastocne Pravda"],
                        "pl" => ["body" => "Czesciowo prawda"],
                        "de" => ["body" => "Teilweise zutreffend"],
                        "it" => ["body" => "Abbastanza vero"],
                    };

                    return ["language_code" => $language->code, ...$translation];
                }),
            ],
            [
                "answerOption" => ["value" => AnswerOption::RATHER_TRUE],
                "translations" => $languages->map(function (Language $language) {
                    $translation = match ($language->code) {
                        "en" => ["body" => "True"],
                        "hr" => ["body" => "Tocno"],
                        "sl" => ["body" => "Res"],
                        "sk" => ["body" => "Pravda"],
                        "pl" => ["body" => "Prawda"],
                        "de" => ["body" => "Zutreffend"],
                        "it" => ["body" => "Vero"],
                    };

                    return ["language_code" => $language->code, ...$translation];
                }),
            ],
            [
                "answerOption" => ["value" => AnswerOption::TRUE],
                "translations" => $languages->map(function (Language $language) {
                    $translation = match ($language->code) {
                        "en" => ["body" => "Completely true"],
                        "hr" => ["body" => "Potpuno tocno"],
                        "sl" => ["body" => "Popolnoma res"],
                        "sk" => ["body" => "Uplna pravda"],
                        "pl" => ["body" => "Calkowita prawda"],
                        "de" => ["body" => "Vollig zutreffend"],
                        "it" => ["body" => "Completamente vero"],
                    };

                    return ["language_code" => $language->code, ...$translation];
                }),
            ],
        ];

        foreach ($answerOptions as $answerOptionContent) {
            /** @var AnswerOption $answerOption */
            $answerOption = AnswerOption::create($answerOptionContent["answerOption"]);

            $answerOption->translations()->createMany($answerOptionContent["translations"]);
        }
    }
}
