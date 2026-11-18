<?php

namespace Database\Seeders;

use App\Models\Language;
use App\Models\QuestionGroup;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Collection;

class QuestionGroupSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        /** @var Collection<Language> $languages */
        $languages = Language::select("code")->get();

        $questionGroups = [
            [
                "questionGroup" => ["code" => QuestionGroup::DEMAND, "sort_order" => 1],
                "translations" => $languages->map(function (Language $language) {
                    $translation = match ($language->code) {
                        "en" => ["title" => "Digital Demand", "description" => "Digital Demand"],
                        "hr" => ["title" => "Digitalni zahtjevi", "description" => "Digitalni zahtjevi"],
                        "sl" => ["title" => "Digitalne zahteve", "description" => "Digitalne zahteve"],
                        "sk" => ["title" => "Digitálne nároky", "description" => "Digitálne nároky"],
                        "pl" => ["title" => "Wymagania cyfrowe", "description" => "Wymagania cyfrowe"],
                        "de" => ["title" => "Digitale Anforderungen", "description" => "Digitale Anforderungen"],
                        "it" => ["title" => "Domande digitali", "description" => "Domande digitali"],
                    };

                    return ["language_code" => $language->code, ...$translation];
                }),
            ],
            [
                "questionGroup" => ["code" => QuestionGroup::RESOURCE, "sort_order" => 2],
                "translations" => $languages->map(function (Language $language) {
                    $translation = match ($language->code) {
                        "en" => ["title" => "Digital Resource", "description" => "Digital Resource"],
                        "hr" => ["title" => "Digitalni resursi", "description" => "Digitalni resursi"],
                        "sl" => ["title" => "Digitalni viri", "description" => "Digitalni viri"],
                        "sk" => ["title" => "Digitálne zdroje", "description" => "Digitálne zdroje"],
                        "pl" => ["title" => "Zasoby cyfrowe", "description" => "Zasoby cyfrowe"],
                        "de" => ["title" => "Digitale Ressourcen", "description" => "Digitale Ressourcen"],
                        "it" => ["title" => "Risorse digitali", "description" => "Risorse digitali"],
                    };

                    return ["language_code" => $language->code, ...$translation];
                }),
            ],
        ];

        foreach ($questionGroups as $questionGroupContent) {
            /** @var QuestionGroup $questionGroup */
            $questionGroup = QuestionGroup::create($questionGroupContent["questionGroup"]);

            $questionGroup->translations()->createMany($questionGroupContent["translations"]);
        }
    }
}
