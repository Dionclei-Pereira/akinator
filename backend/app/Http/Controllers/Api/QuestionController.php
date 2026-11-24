<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Question;
use Illuminate\Http\JsonResponse;

class QuestionController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json([
            'data' => Question::orderBy('id')->get(['id', 'label', 'weight']),
        ]);
    }
}
