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
                        "en" => ["title" => "Digital Demand", "description" => "How would you rate your digital demands in this section?"],
                        "hr" => ["title" => "Digitalni zahtjevi", "description" => "Kako biste ocijenili svoje digitalne zahtjeve u ovom odjeljku?"],
                        "sl" => ["title" => "Digitalne zahteve", "description" => "Kako bi ocenili svoje digitalne zahteve v tem razdelku?"],
                        "sk" => ["title" => "Digitálne nároky", "description" => "Ako by ste ohodnotili svoje digitálne požiadavky v tejto sekcii?"],
                        "pl" => ["title" => "Wymagania cyfrowe", "description" => "Jak oceniłbyś swoje wymagania cyfrowe w tej sekcji?"],
                        "de" => ["title" => "Digitale Anforderungen", "description" => "Wie würden Sie Ihre digitalen Anforderungen in diesem Bereich bewerten?"],
                        "it" => ["title" => "Domande digitali", "description" => "Come valuteresti le tue esigenze digitali in questa sezione?"],
                    };

                    return ["language_code" => $language->code, ...$translation];
                }),
            ],
            [
                "questionGroup" => ["code" => QuestionGroup::RESOURCE, "sort_order" => 2],
                "translations" => $languages->map(function (Language $language) {
                    $translation = match ($language->code) {
                        "en" => ["title" => "Digital Resource", "description" => "How would you rate your digital resources in this section?"],
                        "hr" => ["title" => "Digitalni resursi", "description" => "Kako biste ocijenili svoje digitalne resurse u ovom odjeljku?"],
                        "sl" => ["title" => "Digitalni viri", "description" => "Kako bi ocenili svoje digitalne vire v tem razdelku?"],
                        "sk" => ["title" => "Digitálne zdroje", "description" => "Ako by ste ohodnotili svoje digitálne zdroje v tejto sekcii?"],
                        "pl" => ["title" => "Zasoby cyfrowe", "description" => "Jak oceniłbyś swoje zasoby cyfrowe w tej sekcji?"],
                        "de" => ["title" => "Digitale Ressourcen", "description" => "Wie würden Sie Ihre digitalen Ressourcen in diesem Bereich bewerten?"],
                        "it" => ["title" => "Risorse digitali", "description" => "Come valuteresti le tue risorse digitali in questa sezione?"],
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
