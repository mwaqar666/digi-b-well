<?php

namespace DigiB\Database\Commands;

use DigiB\Database\Seeds\AnswerSeeder;
use DigiB\Database\Seeds\AttemptStatusSeeder;
use DigiB\Database\Seeds\LanguageSeeder;
use DigiB\Database\Seeds\ParticipantTypeSectionSeeder;
use DigiB\Database\Seeds\ParticipantTypeSeeder;
use DigiB\Database\Seeds\QuestionSeeder;
use DigiB\Database\Seeds\QuestionTypeSeeder;
use DigiB\Database\Seeds\SectionSeeder;
use DigiB\Database\Seeds\Seeder;
use Illuminate\Contracts\Container\Container;

class SeedCommand
{
    public function __construct(private Container $container) {}

    /**
     * Run the database seeders.
     *
     * ## EXAMPLES
     *
     *     wp digib-db seed
     */
    public function handle()
    {
        \WP_CLI::log('Running Database Seeders...');

        $seeders = [
            LanguageSeeder::class,
            AnswerSeeder::class,
            QuestionTypeSeeder::class,
            ParticipantTypeSeeder::class,
            SectionSeeder::class,
            AttemptStatusSeeder::class,
            ParticipantTypeSectionSeeder::class,
            QuestionSeeder::class,
        ];

        try {
            foreach ($seeders as $seederClass) {
                \WP_CLI::log("Running {$seederClass}...");
                /** @var Seeder $seeder */
                $seeder = $this->container->make($seederClass);
                $seeder->run();
            }

            \WP_CLI::success('Database seeding completed successfully.');
        } catch (\Exception $e) {
            \WP_CLI::error('Seeding failed: '.$e->getMessage());
        }
    }
}
