<?php

namespace DigiB\Database\Commands;

use DigiB\Database\Schema;

class InitCommand
{
    private Schema $schema;

    public function __construct(Schema $schema)
    {
        $this->schema = $schema;
    }

    /**
     * Initialize the database schema.
     *
     * ## EXAMPLES
     *
     *     wp digib-db init
     */
    public function handle()
    {
        \WP_CLI::log("Initializing Digi-B Database Schema...");
        
        try {
            $this->schema->init();
            \WP_CLI::success("Database schema initialized successfully.");
        } catch (\Exception $e) {
            \WP_CLI::error("Failed to initialize schema: " . $e->getMessage());
        }
    }
}
