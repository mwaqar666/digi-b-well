<?php

namespace DigiB\Database\Seeds;

use DigiB\Models\Answer;

class AnswerSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $answers = [
            ["ans_text" => "Not True At All", "ans_value" => 1],
            ["ans_text" => "Rather False", "ans_value" => 2],
            ["ans_text" => "Somewhat True", "ans_value" => 3],
            ["ans_text" => "True", "ans_value" => 4],
            ["ans_text" => "Completely True", "ans_value" => 5],
        ];

        Answer::insert($answers);
    }
}
