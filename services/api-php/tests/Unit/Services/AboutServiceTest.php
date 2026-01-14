<?php

declare(strict_types=1);

namespace Tests\Unit\Services;

use App\Services\AboutService;
use PHPUnit\Framework\TestCase;

final class AboutServiceTest extends TestCase
{
    private AboutService $aboutService;

    protected function setUp(): void
    {
        parent::setUp();
        $this->aboutService = new AboutService();
    }

    public function test_get_about_returns_correct_structure(): void
    {
        $result = $this->aboutService->getAbout();

        $this->assertIsArray($result);
        $this->assertArrayHasKey('name', $result);
        $this->assertArrayHasKey('backend', $result);
        $this->assertEquals('Your Name', $result['name']);
        $this->assertEquals('PHP (Laravel)', $result['backend']);
    }
}
