<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Services\AboutService;
use Illuminate\Http\JsonResponse;

final class AboutController extends Controller
{
    public function __construct(
        private readonly AboutService $aboutService,
    ) {
    }

    public function index(): JsonResponse
    {
        return response()->json($this->aboutService->getAbout());
    }
}
