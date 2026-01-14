<?php

declare(strict_types=1);

namespace App\Services;

final class AboutService
{
    public function getAbout(): array
    {
        return [
            'name' => 'Your Name',
            'backend' => 'PHP (Laravel)',
        ];
    }
}
