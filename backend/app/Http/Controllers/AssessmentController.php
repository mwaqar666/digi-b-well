<?php

namespace App\Http\Controllers;

use App\Http\Requests\SubmitAssessmentRequest;

class AssessmentController extends Controller
{
    public function submit(SubmitAssessmentRequest $request)
    {
        $data = $request->validated();

        dd($data);
    }
}
