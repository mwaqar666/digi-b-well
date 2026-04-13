<?php

namespace DigiB\API\Language;

use DigiB\Models\Language;
use DigiB\Http\Exceptions\NotFoundException;

class LanguageController
{
    public function index(): array
    {
        return Language::all()->toArray();
    }

    public function show(string $langUuid): array
    {
        $language = Language::where("lang_uuid", $langUuid)->first();

        if ($language) return compact("language");

        throw new NotFoundException();
    }

    public function store(CreateOrUpdateLanguageRequest $request): array
    {
        $language = Language::create($request->validated());

        return compact("language");
    }

    public function update(CreateOrUpdateLanguageRequest $request, string $langUuid): array
    {
        $language = Language::where("lang_uuid", $langUuid)->first();

        if (!$language) {
            throw new NotFoundException();
        }

        $language->update($request->validated());

        return compact("language");
    }

    public function destroy(string $langUuid): array
    {
        $language = Language::where("lang_uuid", $langUuid)->first();

        if (!$language) {
            throw new NotFoundException();
        }

        $deleted = $language->delete() ?? false;

        return compact("deleted");
    }
}
