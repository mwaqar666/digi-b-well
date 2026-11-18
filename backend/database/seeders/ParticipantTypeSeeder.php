<?php

namespace Database\Seeders;

use App\Models\ParticipantType;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ParticipantTypeSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        ParticipantType::insert([
            ["code" => ParticipantType::EMPLOYEE, "name" => "Employee", "description" => "Explore your personal digital wellbeing and identify areas for improvement."],
            ["code" => ParticipantType::LEADER, "name" => "Leader", "description" => "Explore your team's digital wellbeing and support better workplace practices."],
        ]);
    }
}
