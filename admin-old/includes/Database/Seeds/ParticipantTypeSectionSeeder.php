<?php

namespace DigiB\Database\Seeds;

use DigiB\Models\ParticipantType;
use DigiB\Models\ParticipantTypeSection;
use DigiB\Models\Section;

class ParticipantTypeSectionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $manager = ParticipantType::where('pt_name', 'Managers')->firstOrFail();
        $employee = ParticipantType::where('pt_name', 'Employees')->firstOrFail();

        $sections = Section::all();

        $inserts = [];

        foreach ($sections as $section) {
            // 1. Managers get connection to EVERY section
            $inserts[] = [
                'pts_pt_id' => $manager->pt_id,
                'pts_sec_id' => $section->sec_id,
            ];

            // 2. Employees get connection to every section EXCEPT "Overarching Level"
            if ($section->sec_name === 'Overarching Level') {
                continue;
            }

            $inserts[] = [
                'pts_pt_id' => $employee->pt_id,
                'pts_sec_id' => $section->sec_id,
            ];
        }

        ParticipantTypeSection::insert($inserts);
    }
}
