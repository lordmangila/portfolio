<?php

declare(strict_types=1);

namespace Tests\Feature;

use Tests\TestCase;

final class AboutControllerTest extends TestCase
{
    public function test_about_endpoint_returns_successful_response(): void
    {
        $response = $this->getJson('/about');

        $response->assertStatus(200)
            ->assertJsonStructure([
                'name',
                'backend',
            ])
            ->assertJson([
                'backend' => 'PHP (Laravel)',
            ]);
    }
}
