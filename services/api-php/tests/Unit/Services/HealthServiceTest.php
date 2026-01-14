<?php

declare(strict_types=1);

namespace Tests\Unit\Services;

use App\Services\HealthService;
use PHPUnit\Framework\TestCase;

final class HealthServiceTest extends TestCase
{
    private HealthService $healthService;

    protected function setUp(): void
    {
        parent::setUp();
        $this->healthService = new HealthService();
    }

    public function test_get_health_returns_correct_structure(): void
    {
        $result = $this->healthService->getHealth();

        $this->assertIsArray($result);
        $this->assertArrayHasKey('status', $result);
        $this->assertArrayHasKey('service', $result);
        $this->assertEquals('ok', $result['status']);
        $this->assertEquals('php', $result['service']);
    }
}
