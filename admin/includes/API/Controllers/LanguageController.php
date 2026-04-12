<?php

namespace DigiB\API\Controllers;

use DigiB\Models\Language;

class LanguageController extends BaseCrudController
{
    protected function getModelClass(): string
    {
        return Language::class;
    }
}
