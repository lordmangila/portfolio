<?php

declare(strict_types=1);

namespace App\Services;

final class ContactService
{
    public function createContact(array $data): array
    {
        return [
            'success' => true,
            'email' => $data['email'] ?? '',
            'message' => $data['message'] ?? '',
            'service' => 'php',
        ];
    }
}
