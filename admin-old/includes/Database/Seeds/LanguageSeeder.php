<?php

namespace DigiB\Database\Seeds;

use DigiB\Models\Language;

class LanguageSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        $languages = [
            ['lang_name' => 'English', 'lang_symbol' => 'en'],
            ['lang_name' => 'Polish', 'lang_symbol' => 'pl'],
            ['lang_name' => 'Croatian', 'lang_symbol' => 'hr'],
            ['lang_name' => 'Slovenian', 'lang_symbol' => 'sl'],
            ['lang_name' => 'Slovakian', 'lang_symbol' => 'sk'],
        ];

        Language::insert($languages);
    }
}
