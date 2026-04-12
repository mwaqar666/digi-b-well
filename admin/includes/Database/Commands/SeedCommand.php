<?php

namespace DigiB\Database\Commands;

use DigiB\Database\Seeds\Seeder;
use Psr\Container\ContainerInterface;

class SeedCommand
{
    private ContainerInterface $container;

    public function __construct(ContainerInterface $container)
    {
        $this->container = $container;
    }

    /**
     * Run the database seeders.
     *
     * ## EXAMPLES
     *
     *     wp digib-db seed
     */
    public function handle()
    {
        \WP_CLI::log("Running Database Seeders...");

        $seeders = [
            \DigiB\Database\Seeds\LanguageSeeder::class,
            \DigiB\Database\Seeds\AnswerSeeder::class,
            \DigiB\Database\Seeds\QuestionTypeSeeder::class,
            \DigiB\Database\Seeds\ParticipantTypeSeeder::class,
            \DigiB\Database\Seeds\SectionSeeder::class,
            \DigiB\Database\Seeds\AttemptStatusSeeder::class,
            \DigiB\Database\Seeds\ParticipantTypeSectionSeeder::class,
            \DigiB\Database\Seeds\QuestionSeeder::class,
        ];

        try {
            foreach ($seeders as $seederClass) {
                \WP_CLI::log("Running {$seederClass}...");
                /** @var Seeder $seeder */
                $seeder = $this->container->make($seederClass);
                $seeder->run();
            }

            \WP_CLI::success("Database seeding completed successfully.");
        } catch (\Exception $e) {
            \WP_CLI::error("Seeding failed: " . $e->getMessage());
        }
    }
}
