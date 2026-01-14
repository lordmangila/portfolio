<?php

declare(strict_types=1);

namespace Tests\Feature;

use Tests\TestCase;

final class HealthControllerTest extends TestCase
{
    public function test_health_endpoint_returns_successful_response(): void
    {
        $response = $this->getJson('/health');

        $response->assertStatus(200)
            ->assertJson([
                'status' => 'ok',
                'service' => 'php',
            ]);
    }
}
