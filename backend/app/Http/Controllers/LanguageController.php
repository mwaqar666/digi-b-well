<?php

namespace App\Http\Controllers;

use App\Models\Language;
use Illuminate\Support\Collection;

class LanguageController extends Controller
{
    /**
     * @return array{languages: Collection<int, Language>}
     */
    public function index()
    {
        /** @var Collection<int, Language> $languages */
        $languages = Language::select(["code", "name"])->get();

        return compact("languages");
    }
}
