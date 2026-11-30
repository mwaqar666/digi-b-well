<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application"s database.
     */
    public function run(): void
    {
        $this->call([
            UserSeeder::class,
            LanguageSeeder::class,
            ParticipantTypeSeeder::class,
            SectionSeeder::class,
            QuestionGroupSeeder::class,
            QuestionSeeder::class,
            AnswerOptionSeeder::class,
            StressClassSeeder::class,
        ]);
    }
}
