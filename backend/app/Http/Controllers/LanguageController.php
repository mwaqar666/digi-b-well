<?php

namespace App\Http\Controllers;

use App\Models\Language;

class LanguageController extends Controller
{
    public function index()
    {
        $languages = Language::select(["code", "name"])->get();

        return response()->json(["data" => $languages]);
    }
}
