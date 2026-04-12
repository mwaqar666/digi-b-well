<?php

namespace DigiB\Database\Seeds;

use DigiB\Models\AttemptStatus;

class AttemptStatusSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $statuses = [
            ["as_name" => "Started"],
            ["as_name" => "In Progress"],
            ["as_name" => "Completed"],
            ["as_name" => "Abandoned"],
        ];

        AttemptStatus::insert($statuses);
    }
}
