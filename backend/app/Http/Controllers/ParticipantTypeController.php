<?php

namespace App\Http\Controllers;

use App\Models\ParticipantType;
use Illuminate\Support\Collection;

class ParticipantTypeController extends Controller
{
    /**
     * @return array{participantTypes: Collection<int, ParticipantType>}
     */
    public function index()
    {
        /** @var Collection<int, ParticipantType> $participantTypes */
        $participantTypes = ParticipantType::select(["code", "name", "description"])->get();

        return compact("participantTypes");
    }
}
