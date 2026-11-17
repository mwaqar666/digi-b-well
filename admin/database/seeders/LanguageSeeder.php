<?php

namespace Database\Seeders;

use App\Models\Language;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class LanguageSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Language::insert([
            ["code" => "en", "name" => "English", "is_active" => true],
            ["code" => "hr", "name" => "Hrvatski", "is_active" => true],
            ["code" => "sl", "name" => "Slovenščina", "is_active" => true],
            ["code" => "sk", "name" => "Slovenský", "is_active" => true],
            ["code" => "pl", "name" => "Polski", "is_active" => true],
            ["code" => "de", "name" => "Deutsch", "is_active" => true],
            ["code" => "it", "name" => "Italiano", "is_active" => true],
        ]);
    }
}
