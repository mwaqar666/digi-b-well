<?php

namespace App\Http\Controllers;

use App\Models\ParticipantType;

class ParticipantTypeController extends Controller
{
    public function index()
    {
        $participantTypes = ParticipantType::select(["code", "name", "description"])->get();

        return compact("participantTypes");
    }
}
