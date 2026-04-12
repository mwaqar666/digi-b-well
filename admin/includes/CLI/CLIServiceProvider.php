<?php

namespace DigiB\CLI;

use DigiB\Contracts\ServiceProvider;
use DigiB\Database\Commands\InitCommand;
use DigiB\Database\Commands\SeedCommand;

class CLIServiceProvider extends ServiceProvider
{
    /**
     * @var array<string, string> Map of WP-CLI commands to their handler classes.
     */
    private array $commands = [
        "digib-db init" => InitCommand::class,
        "digib-db seed" => SeedCommand::class,
    ];

    public function register(): void
    {
        // No container bindings needed for CLI — commands are resolved
        // from the container lazily inside the WP_CLI callback in run().
    }

    public function run(): void
    {
        foreach ($this->commands as $name => $class) {
            $this->registerCommand($name, $class);
        }
    }

    /**
     * Register a CLI command lazily.
     *
     * @param string $name
     * @param string $class
     */
    private function registerCommand(string $name, string $class)
    {
        \WP_CLI::add_command($name, function ($args, $assoc_args) use ($class) {
            $this->container->make($class)->handle($args, $assoc_args);
        });
    }
}
