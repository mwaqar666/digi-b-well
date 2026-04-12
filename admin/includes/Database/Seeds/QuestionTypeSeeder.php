<?php

namespace DigiB\Database\Seeds;

use DigiB\Models\QuestionType;

class QuestionTypeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $types = [
            ["qt_name" => "Demand Question"],
            ["qt_name" => "Resource Question"],
        ];

        QuestionType::insert($types);
    }
}
