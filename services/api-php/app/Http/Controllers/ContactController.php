<?php

declare(strict_types=1);

namespace App\Http\Controllers;

use App\Http\Requests\ContactRequest;
use App\Services\ContactService;
use Illuminate\Http\JsonResponse;

final class ContactController extends Controller
{
    public function __construct(
        private readonly ContactService $contactService,
    ) {
    }

    public function store(ContactRequest $request): JsonResponse
    {
        $response = $this->contactService->createContact($request->validated());

        return response()->json($response);
    }
}
