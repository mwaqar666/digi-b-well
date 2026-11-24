<?php

namespace Database\Seeders;

use App\Models\Language;
use App\Models\ParticipantType;
use App\Models\Section;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Collection;

class SectionSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        /** @var Collection<Language> $languages */
        $languages = Language::select("code")->get();

        /** @var Collection<ParticipantType> $participantTypes */
        $participantTypes = ParticipantType::select(["pt_id", "code"])->get();

        $sections = [
            [
                "section" => ["code" => "technological", "sort_order" => 1, "is_active" => true],
                "participantTypes" => $participantTypes,
                "translations" => $languages->map(function (Language $language) {
                    $translation = match ($language->code) {
                        "en" => ["title" => "Technological Level", "description" => "The next statements focus on digital tools and workflows in your work."],
                        "hr" => ["title" => "Tehnološka razina", "description" => "Sljedeće tvrdnje odnose se na digitalne alate i radne procese u vašem radu."],
                        "sl" => ["title" => "Tehnološka raven", "description" => "Naslednje trditve se osredotočajo na digitalna orodja in delovne procese pri vašem delu."],
                        "sk" => ["title" => "Technologická úroveň", "description" => "Nasledujúce tvrdenia sa zameriavajú na digitálne nástroje a pracovné postupy vo vašej práci."],
                        "pl" => ["title" => "Poziom technologiczny", "description" => "Kolejne stwierdzenia dotyczą narzędzi cyfrowych oraz przepływów pracy w Twojej pracy."],
                        "de" => ["title" => "Technologisches Niveau", "description" => "Die nächsten Aussagen beziehen sich auf digitale Werkzeuge und Arbeitsabläufe in Ihrer Arbeit."],
                        "it" => ["title" => "Livello tecnologico", "description" => "Le prossime affermazioni riguardano gli strumenti digitali e i flussi di lavoro nella tua attività."],
                    };

                    return ["language_code" => $language->code, ...$translation];
                }),
            ],
            [
                "section" => ["code" => "individual", "sort_order" => 2, "is_active" => true],
                "participantTypes" => $participantTypes,
                "translations" => $languages->map(function (Language $language) {
                    $translation = match ($language->code) {
                        "en" => ["title" => "Individual Level", "description" => "The next statements focus on your personal skills, attitudes, and experiences with digital change."],
                        "hr" => ["title" => "Individualna razina", "description" => "Sljedeće tvrdnje odnose se na vaše osobne vještine, stavove i iskustva s digitalnim promjenama."],
                        "sl" => ["title" => "Individualna raven", "description" => "Naslednje trditve se osredotočajo na vaše osebne spretnosti, stališča in izkušnje z digitalnimi spremembami."],
                        "sk" => ["title" => "Individuálna úroveň", "description" => "Nasledujúce tvrdenia sa zameriavajú na vaše osobné zručnosti, postoje a skúsenosti s digitálnou zmenou."],
                        "pl" => ["title" => "Poziom indywidualny", "description" => "Kolejne stwierdzenia dotyczą Twoich osobistych umiejętności, postaw oraz doświadczeń związanych ze zmianami cyfrowymi."],
                        "de" => ["title" => "Individuelle Ebene", "description" => "Die nächsten Aussagen beziehen sich auf Ihre persönlichen Fähigkeiten, Einstellungen und Erfahrungen im Umgang mit dem digitalen Wandel."],
                        "it" => ["title" => "Livello individuale", "description" => "Le prossime affermazioni riguardano le tue competenze personali, i tuoi atteggiamenti e le tue esperienze rispetto al cambiamento digitale."],
                    };

                    return ["language_code" => $language->code, ...$translation];
                }),
            ],
            [
                "section" => ["code" => "group", "sort_order" => 3, "is_active" => true],
                "participantTypes" => $participantTypes,
                "translations" => $languages->map(function (Language $language) {
                    $translation = match ($language->code) {
                        "en" => ["title" => "Group Level", "description" => "The next statements focus on collaboration, communication, and mutual support within your team."],
                        "hr" => ["title" => "Grupna razina", "description" => "Sljedeće tvrdnje odnose se na suradnju, komunikaciju i međusobnu podršku unutar vašeg tima."],
                        "sl" => ["title" => "Skupinska raven", "description" => "Naslednje trditve se osredotočajo na sodelovanje, komunikacijo in medsebojno podporo znotraj vaše ekipe."],
                        "sk" => ["title" => "Skupinová úroveň", "description" => "Nasledujúce tvrdenia sa zameriavajú na spoluprácu, komunikáciu a vzájomnú podporu vo vašom tíme."],
                        "pl" => ["title" => "Poziom grupowy", "description" => "Kolejne stwierdzenia dotyczą współpracy, komunikacji oraz wzajemnego wsparcia w Twoim zespole."],
                        "de" => ["title" => "Gruppenebene", "description" => "Die nächsten Aussagen beziehen sich auf die Zusammenarbeit, Kommunikation und gegenseitige Unterstützung in Ihrem Team."],
                        "it" => ["title" => "Livello di gruppo", "description" => "Le prossime affermazioni riguardano la collaborazione, la comunicazione e il supporto reciproco all'interno del tuo team."],
                    };

                    return ["language_code" => $language->code, ...$translation];
                }),
            ],
            [
                "section" => ["code" => "leadership", "sort_order" => 4, "is_active" => true],
                "participantTypes" => $participantTypes,
                "translations" => $languages->map(function (Language $language) {
                    $translation = match ($language->code) {
                        "en" => ["title" => "Leadership Level", "description" => "The next statements focus on how leadership guides, supports, and shapes digital transformation."],
                        "hr" => ["title" => "Razina vodstva", "description" => "Sljedeće tvrdnje odnose se na to kako vodstvo usmjerava, podržava i oblikuje digitalnu transformaciju."],
                        "sl" => ["title" => "Raven vodenja", "description" => "Naslednje trditve se osredotočajo na to, kako vodstvo usmerja, podpira in oblikuje digitalno preobrazbo."],
                        "sk" => ["title" => "Úroveň vedenia", "description" => "Nasledujúce tvrdenia sa zameriavajú na to, ako vedenie usmerňuje, podporuje a formuje digitálnu transformáciu."],
                        "pl" => ["title" => "Poziom przywództwa", "description" => "Kolejne stwierdzenia dotyczą tego, w jaki sposób kadra kierownicza prowadzi, wspiera i kształtuje transformację cyfrową."],
                        "de" => ["title" => "Führungsebene", "description" => "Die nächsten Aussagen beziehen sich darauf, wie Führungskräfte die digitale Transformation begleiten, unterstützen und gestalten."],
                        "it" => ["title" => "Livello di leadership", "description" => "Le prossime affermazioni riguardano il modo in cui la leadership guida, supporta e plasma la trasformazione digitale."],
                    };

                    return ["language_code" => $language->code, ...$translation];
                }),
            ],
            [
                "section" => ["code" => "organizational", "sort_order" => 5, "is_active" => true],
                "participantTypes" => $participantTypes,
                "translations" => $languages->map(function (Language $language) {
                    $translation = match ($language->code) {
                        "en" => ["title" => "Organizational Level", "description" => "The next statements focus on structures, strategies, and resources within your organization."],
                        "hr" => ["title" => "Organizacijska razina", "description" => "Sljedeće tvrdnje odnose se na strukture, strategije i resurse unutar vaše organizacije."],
                        "sl" => ["title" => "Organizacijska raven", "description" => "Naslednje trditve se osredotočajo na strukture, strategije in vire znotraj vaše organizacije."],
                        "sk" => ["title" => "Organizačná úroveň", "description" => "Nasledujúce tvrdenia sa zameriavajú na štruktúry, stratégie a zdroje vo vašej organizácii."],
                        "pl" => ["title" => "Poziom organizacyjny", "description" => "Kolejne stwierdzenia dotyczą struktur, strategii oraz zasobów w Twojej organizacji."],
                        "de" => ["title" => "Organisationsebene", "description" => "Die nächsten Aussagen beziehen sich auf Strukturen, Strategien und Ressourcen innerhalb Ihrer Organisation."],
                        "it" => ["title" => "Livello organizzativo", "description" => "Le prossime affermazioni riguardano le strutture, le strategie e le risorse all'interno della tua organizzazione."],
                    };

                    return ["language_code" => $language->code, ...$translation];
                }),
            ],
            [
                "section" => ["code" => "overarching", "sort_order" => 6, "is_active" => true],
                "participantTypes" => $participantTypes->where("code", ParticipantType::LEADER),
                "translations" => $languages->map(function (Language $language) {
                    $translation = match ($language->code) {
                        "en" => ["title" => "Overarching Level", "description" => "The next statements focus on overarching framework conditions, external factors, and broader impacts."],
                        "hr" => ["title" => "Sveobuhvatna razina", "description" => "Sljedeće tvrdnje odnose se na sveobuhvatne okvirne uvjete, vanjske čimbenike i šire učinke."],
                        "sl" => ["title" => "Splošna raven", "description" => "Naslednje trditve se osredotočajo na krovne okvirne pogoje, zunanje dejavnike in širše vplive."],
                        "sk" => ["title" => "Celková úroveň", "description" => "Nasledujúce tvrdenia sa zameriavajú na zastrešujúce rámcové podmienky, vonkajšie faktory a širšie dopady."],
                        "pl" => ["title" => "Poziom nadrzędny", "description" => "Kolejne stwierdzenia dotyczą nadrzędnych warunków ramowych, czynników zewnętrznych oraz szerszych skutków."],
                        "de" => ["title" => "Übergreifende Ebene", "description" => "Die nächsten Aussagen beziehen sich auf übergreifende Rahmenbedingungen, externe Faktoren und weiterreichende Auswirkungen."],
                        "it" => ["title" => "Livello sovraordinato", "description" => "Le prossime affermazioni riguardano le condizioni quadro generali, i fattori esterni e gli impatti più ampi."],
                    };

                    return ["language_code" => $language->code, ...$translation];
                }),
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
