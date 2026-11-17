<?php

namespace DigiB\API\ParticipantType;

use DigiB\Http\Exceptions\NotFoundException;
use DigiB\Models\ParticipantType;

class ParticipantTypeController
{
    public function index(): array
    {
        $participantTypes = ParticipantType::all()->toArray();

        return compact('participantTypes');
    }

    public function show(string $ptUuid): array
    {
        $participantType = ParticipantType::wherePtUuid($ptUuid)->first();

        if ($participantType) {
            return compact('participantType');
        }

        throw new NotFoundException;
    }

    public function store(CreateOrUpdateParticipantTypeRequest $request): array
    {
        $participantType = ParticipantType::create($request->validated());

        return compact('participantType');
    }

    public function update(CreateOrUpdateParticipantTypeRequest $request, string $ptUuid): array
    {
        $participantType = ParticipantType::wherePtUuid($ptUuid)->first();

        if (! $participantType) {
            throw new NotFoundException;
        }

        $participantType->update($request->validated());

        return compact('participantType');
    }

    public function destroy(string $ptUuid): array
    {
        $participantType = ParticipantType::wherePtUuid($ptUuid)->first();

        if (! $participantType) {
            throw new NotFoundException;
        }

        $deleted = $participantType->delete() ?? false;

        return compact('deleted');
    }
}
