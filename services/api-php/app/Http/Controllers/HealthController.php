<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Services\HealthService;
use Illuminate\Http\JsonResponse;

final class HealthController extends Controller
{
    public function __construct(
        private readonly HealthService $healthService,
    ) {
    }

    public function index(): JsonResponse
    {
        return response()->json($this->healthService->getHealth());
    }
}
