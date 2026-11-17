<?php

namespace DigiB\Database\Seeds;

use Illuminate\Database\Connection;

abstract class Seeder
{
    /**
     * The database instance.
     *
     * @var Connection
     */
    protected $db;

    public function __construct(Connection $db)
    {
        $this->db = $db;
    }

    /**
     * Run the database seeds.
     *
     * @return void
     */
    abstract public function run();
}
