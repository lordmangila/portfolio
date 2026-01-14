<?php

declare(strict_types=1);

namespace Tests\Feature;

use Tests\TestCase;

final class ContactControllerTest extends TestCase
{
    public function test_contact_endpoint_returns_successful_response(): void
    {
        $data = [
            'email' => 'test@example.com',
            'message' => 'This is a test message',
        ];

        $response = $this->postJson('/contact', $data);

        $response->assertStatus(200)
            ->assertJson([
                'success' => true,
                'email' => 'test@example.com',
                'message' => 'This is a test message',
                'service' => 'php',
            ]);
    }

    public function test_contact_endpoint_validates_email_required(): void
    {
        $data = [
            'message' => 'This is a test message',
        ];

        $response = $this->postJson('/contact', $data);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['email']);
    }

    public function test_contact_endpoint_validates_email_format(): void
    {
        $data = [
            'email' => 'invalid-email',
            'message' => 'This is a test message',
        ];

        $response = $this->postJson('/contact', $data);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['email']);
    }

    public function test_contact_endpoint_validates_message_required(): void
    {
        $data = [
            'email' => 'test@example.com',
        ];

        $response = $this->postJson('/contact', $data);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['message']);
    }

    public function test_contact_endpoint_validates_message_max_length(): void
    {
        $data = [
            'email' => 'test@example.com',
            'message' => str_repeat('a', 5001),
        ];

        $response = $this->postJson('/contact', $data);

        $response->assertStatus(422)
            ->assertJsonValidationErrors(['message']);
    }
}
