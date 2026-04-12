<?php

namespace DigiB\API\Controllers;

use DigiB\Models\AttemptStatus;

class AttemptStatusController extends BaseCrudController
{
    protected function getModelClass(): string
    {
        return AttemptStatus::class;
    }
}
