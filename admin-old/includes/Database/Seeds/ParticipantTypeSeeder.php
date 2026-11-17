<?php

namespace DigiB\Database\Seeds;

use DigiB\Models\ParticipantType;

class ParticipantTypeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $types = [
            ['pt_name' => 'Managers'],
            ['pt_name' => 'Employees'],
        ];

        ParticipantType::insert($types);
    }
}
