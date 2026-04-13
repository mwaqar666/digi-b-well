<?php

namespace DigiB\API\Section;

use DigiB\Models\Section;
use DigiB\Http\Exceptions\NotFoundException;

class SectionController
{
    public function index(): array
    {
        return Section::all()->toArray();
    }

    public function show(string $secUuid): array
    {
        $section = Section::where("sec_uuid", $secUuid)->first();

        if ($section) return compact("section");

        throw new NotFoundException();
    }

    public function store(CreateOrUpdateSectionRequest $request): array
    {
        $section = Section::create($request->validated());

        return compact("section");
    }

    public function update(CreateOrUpdateSectionRequest $request, string $secUuid): array
    {
        $section = Section::where("sec_uuid", $secUuid)->first();

        if (!$section) {
            throw new NotFoundException();
        }

        $section->update($request->validated());

        return compact("section");
    }

    public function destroy(string $secUuid): array
    {
        $section = Section::where("sec_uuid", $secUuid)->first();

        if (!$section) {
            throw new NotFoundException();
        }

        $deleted = $section->delete() ?? false;

        return compact("deleted");
    }
}
