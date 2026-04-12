<?php

namespace DigiB\API\Controllers;

use DigiB\Models\Section;

class SectionController extends BaseCrudController
{
    protected function getModelClass(): string
    {
        return Section::class;
    }
}
