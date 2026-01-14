<?php

declare(strict_types=1);

namespace App\Services;

final class HealthService
{
    public function getHealth(): array
    {
        return [
            'status' => 'ok',
            'service' => 'php',
        ];
    }
}
