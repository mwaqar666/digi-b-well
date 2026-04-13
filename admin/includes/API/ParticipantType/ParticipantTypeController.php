<?php

namespace DigiB\API\ParticipantType;

use DigiB\Models\ParticipantType;
use DigiB\Http\Exceptions\NotFoundException;

class ParticipantTypeController
{
    public function index(): array
    {
        return ParticipantType::all()->toArray();
    }

    public function show(string $ptUuid): array
    {
        $participantType = ParticipantType::where("pt_uuid", $ptUuid)->first();

        if ($participantType) return compact("participantType");

        throw new NotFoundException();
    }

    public function store(CreateOrUpdateParticipantTypeRequest $request): array
    {
        $participantType = ParticipantType::create($request->validated());

        return compact("participantType");
    }

    public function update(CreateOrUpdateParticipantTypeRequest $request, string $ptUuid): array
    {
        $participantType = ParticipantType::where("pt_uuid", $ptUuid)->first();

        if (!$participantType) {
            throw new NotFoundException();
        }

        $participantType->update($request->validated());

        return compact("participantType");
    }

    public function destroy(string $ptUuid): array
    {
        $participantType = ParticipantType::where("pt_uuid", $ptUuid)->first();

        if (!$participantType) {
            throw new NotFoundException();
        }

        $deleted = $participantType->delete() ?? false;

        return compact("deleted");
    }
}
