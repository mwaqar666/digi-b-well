<?php

namespace DigiB\API\AttemptStatus;

use DigiB\Http\Exceptions\NotFoundException;
use DigiB\Models\AttemptStatus;

class AttemptStatusController
{
    public function index(): array
    {
        $attemptStatuses = AttemptStatus::all()->toArray();

        return compact('attemptStatuses');
    }

    public function show(string $asUuid): array
    {
        $attemptStatus = AttemptStatus::whereAsUuid($asUuid)->first();

        if ($attemptStatus) {
            return compact('attemptStatus');
        }

        throw new NotFoundException;
    }

    public function store(CreateOrUpdateAttemptStatusRequest $request): array
    {
        $attemptStatus = AttemptStatus::create($request->validated());

        return compact('attemptStatus');
    }

    public function update(CreateOrUpdateAttemptStatusRequest $request, string $asUuid): array
    {
        $attemptStatus = AttemptStatus::whereAsUuid($asUuid)->first();

        if (! $attemptStatus) {
            throw new NotFoundException;
        }

        $attemptStatus->update($request->validated());

        return compact('attemptStatus');
    }

    public function destroy(string $asUuid): array
    {
        $attemptStatus = AttemptStatus::whereAsUuid($asUuid)->first();

        if (! $attemptStatus) {
            throw new NotFoundException;
        }

        $deleted = $attemptStatus->delete() ?? false;

        return compact('deleted');
    }
}
