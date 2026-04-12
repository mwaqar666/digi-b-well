<?php

namespace DigiB\Database\Seeds;

use DigiB\Models\Section;

class SectionSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $sections = [
            ["sec_name" => "Technological Level"],
            ["sec_name" => "Individual Level"],
            ["sec_name" => "Group Level"],
            ["sec_name" => "Leadership Level"],
            ["sec_name" => "Organizational Level"],
            ["sec_name" => "Overarching Level"],
        ];

        Section::insert($sections);
    }
}
