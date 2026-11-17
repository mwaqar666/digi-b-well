<?php

namespace DigiB\Database;

use Dbout\WpOrm\Orm\Database as WpDatabase;
use DigiB\Contracts\ServiceProvider;
use Illuminate\Database\Connection;

class DatabaseServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->container->singleton(Connection::class, function () {
            return WpDatabase::getInstance();
        });
    }

    public function run(): void
    {
        // Nothing to bootstrap at runtime for the database layer.
    }
}
