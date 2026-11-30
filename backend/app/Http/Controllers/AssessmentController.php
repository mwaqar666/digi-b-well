<?php

namespace App\Http\Controllers;

use App\Http\Requests\SubmitAssessmentRequest;
use App\Services\AssessmentService;

class AssessmentController extends Controller
{
    public function __construct(private AssessmentService $assessmentService) {}

    public function submit(SubmitAssessmentRequest $request)
    {
        return $this->assessmentService->calculateScore($request->validated());
    }
}
