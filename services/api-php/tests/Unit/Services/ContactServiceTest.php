<?php

declare(strict_types=1);

namespace Tests\Unit\Services;

use App\Services\ContactService;
use PHPUnit\Framework\TestCase;

final class ContactServiceTest extends TestCase
{
    private ContactService $contactService;

    protected function setUp(): void
    {
        parent::setUp();
        $this->contactService = new ContactService();
    }

    public function test_create_contact_returns_correct_structure(): void
    {
        $data = [
            'email' => 'test@example.com',
            'message' => 'Test message',
        ];

        $result = $this->contactService->createContact($data);

        $this->assertIsArray($result);
        $this->assertArrayHasKey('success', $result);
        $this->assertArrayHasKey('email', $result);
        $this->assertArrayHasKey('message', $result);
        $this->assertArrayHasKey('service', $result);
        $this->assertTrue($result['success']);
        $this->assertEquals('test@example.com', $result['email']);
        $this->assertEquals('Test message', $result['message']);
        $this->assertEquals('php', $result['service']);
    }

    public function test_create_contact_handles_missing_fields(): void
    {
        $data = [];

        $result = $this->contactService->createContact($data);

        $this->assertIsArray($result);
        $this->assertTrue($result['success']);
        $this->assertEquals('', $result['email']);
        $this->assertEquals('', $result['message']);
    }
}
