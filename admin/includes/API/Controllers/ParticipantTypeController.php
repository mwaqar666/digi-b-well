<?php

namespace DigiB\API\Controllers;

use DigiB\Models\ParticipantType;

class ParticipantTypeController extends BaseCrudController
{
    protected function getModelClass(): string
    {
        return ParticipantType::class;
    }
}
