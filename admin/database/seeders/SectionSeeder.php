<?php

namespace Database\Seeders;

use App\Models\Language;
use App\Models\ParticipantType;
use App\Models\Section;
use Illuminate\Database\Seeder;

class SectionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $languages = Language::select("code")->get();

        $participantTypeManager = ParticipantType::whereCode(ParticipantType::MANAGER)->select("pt_id")->firstOrFail();
        $participantTypeEmployee = ParticipantType::whereCode(ParticipantType::EMPLOYEE)->select("pt_id")->firstOrFail();

        $sections = [
            [
                "section" => ["code" => "technological", "sort_order" => 1, "is_active" => true],
                "translations" => $languages->map(function ($language) {
                    $translation = match ($language->code) {
                        "en" => ["title" => "Technological Level", "description" => "Technological Level"],
                        "hr" => ["title" => "Tehnološka razina", "description" => "Tehnološka razina"],
                        "sl" => ["title" => "Tehnološka raven", "description" => "Tehnološka raven"],
                        "sk" => ["title" => "Technologická úroveň", "description" => "Technologická úroveň"],
                        "pl" => ["title" => "Poziom technologiczny", "description" => "Poziom technologiczny"],
                        "de" => ["title" => "Technologisches Niveau", "description" => "Technologisches Niveau"],
                        "it" => ["title" => "Technological Level", "description" => "Technological Level"],
                    };

                    return ["language_code" => $language->code, ...$translation];
                }),
                "participantTypes" => [$participantTypeEmployee, $participantTypeManager],
            ],
            [
                "section" => ["code" => "individual", "sort_order" => 2, "is_active" => true],
                "translations" => $languages->map(function ($language) {
                    $translation = match ($language->code) {
                        "en" => ["title" => "Individual Level", "description" => "Individual Level"],
                        "hr" => ["title" => "Individualna razina", "description" => "Individualna razina"],
                        "sl" => ["title" => "Individualna raven", "description" => "Individualna raven"],
                        "sk" => ["title" => "Individuálna úroveň", "description" => "Individuálna úroveň"],
                        "pl" => ["title" => "Poziom indywidualny", "description" => "Poziom indywidualny"],
                        "de" => ["title" => "Individuelle Ebene", "description" => "Individuelle Ebene"],
                        "it" => ["title" => "Individual Level", "description" => "Individual Level"],
                    };

                    return ["language_code" => $language->code, ...$translation];
                }),
                "participantTypes" => [$participantTypeEmployee, $participantTypeManager],
            ],
            [
                "section" => ["code" => "group", "sort_order" => 3, "is_active" => true],
                "translations" => $languages->map(function ($language) {
                    $translation = match ($language->code) {
                        "en" => ["title" => "Group Level", "description" => "Group Level"],
                        "hr" => ["title" => "Grupna razina", "description" => "Grupna razina"],
                        "sl" => ["title" => "Skupinska raven", "description" => "Skupinska raven"],
                        "sk" => ["title" => "Skupinová úroveň", "description" => "Skupinová úroveň"],
                        "pl" => ["title" => "Poziom grupowy", "description" => "Poziom grupowy"],
                        "de" => ["title" => "Gruppenebene", "description" => "Gruppenebene"],
                        "it" => ["title" => "Group Level", "description" => "Group Level"],
                    };

                    return ["language_code" => $language->code, ...$translation];
                }),
                "participantTypes" => [$participantTypeEmployee, $participantTypeManager],
            ],
            [
                "section" => ["code" => "leadership", "sort_order" => 1, "is_active" => true],
                "translations" => $languages->map(function ($language) {
                    $translation = match ($language->code) {
                        "en" => ["title" => "Leadership Level", "description" => "Leadership Level"],
                        "hr" => ["title" => "Razina vodstva", "description" => "Razina vodstva"],
                        "sl" => ["title" => "Raven vodenja", "description" => "Raven vodenja"],
                        "sk" => ["title" => "Úroveň vedenia", "description" => "Úroveň vedenia"],
                        "pl" => ["title" => "Poziom przywództwa", "description" => "Poziom przywództwa"],
                        "de" => ["title" => "Führungsebene", "description" => "Führungsebene"],
                        "it" => ["title" => "Leadership Level", "description" => "Leadership Level"],
                    };

                    return ["language_code" => $language->code, ...$translation];
                }),
                "participantTypes" => [$participantTypeEmployee, $participantTypeManager],
            ],
            [
                "section" => ["code" => "organizational", "sort_order" => 2, "is_active" => true],
                "translations" => $languages->map(function ($language) {
                    $translation = match ($language->code) {
                        "en" => ["title" => "Organizational Level", "description" => "Organizational Level"],
                        "hr" => ["title" => "Organizacijska razina", "description" => "Organizacijska razina"],
                        "sl" => ["title" => "Organizacijska raven", "description" => "Organizacijska raven"],
                        "sk" => ["title" => "Organizačná úroveň", "description" => "Organizačná úroveň"],
                        "pl" => ["title" => "Poziom organizacyjny", "description" => "Poziom organizacyjny"],
                        "de" => ["title" => "Organisationsebene", "description" => "Organisationsebene"],
                        "it" => ["title" => "Organizational Level", "description" => "Organizational Level"],
                    };

                    return ["language_code" => $language->code, ...$translation];
                }),
                "participantTypes" => [$participantTypeEmployee, $participantTypeManager],
            ],
            [
                "section" => ["code" => "overarching", "sort_order" => 3, "is_active" => true],
                "translations" => $languages->map(function ($language) {
                    $translation = match ($language->code) {
                        "en" => ["title" => "Overarching Level", "description" => "Overarching Level"],
                        "hr" => ["title" => "Sveobuhvatna razina", "description" => "Sveobuhvatna razina"],
                        "sl" => ["title" => "Splošna raven", "description" => "Splošna raven"],
                        "sk" => ["title" => "Celková úroveň", "description" => "Celková úroveň"],
                        "pl" => ["title" => "Poziom nadrzędny", "description" => "Poziom nadrzędny"],
                        "de" => ["title" => "Übergreifende Ebene", "description" => "Übergreifende Ebene"],
                        "it" => ["title" => "Overarching Level", "description" => "Overarching Level"],
                    };

                    return ["language_code" => $language->code, ...$translation];
                }),
                "participantTypes" => [$participantTypeManager],
            ],
        ];

        foreach ($sections as $sectionContent) {
            /** @var Section $section */
            $section = Section::create($sectionContent["section"]);

            $section->translations()->createMany($sectionContent["translations"]);

            $section->participantTypes()->sync($sectionContent["participantTypes"]);
        }
    }
}
