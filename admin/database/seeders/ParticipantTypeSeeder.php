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
            ["code" => ParticipantType::EMPLOYEE],
            ["code" => ParticipantType::MANAGER],
        ]);
    }
}
