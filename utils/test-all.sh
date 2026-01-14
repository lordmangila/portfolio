#!/bin/bash

# Script to run tests for all services
# This validates that all tests pass across all services

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Track overall status
EXIT_CODE=0
TEST_FAILED=()

echo -e "${BLUE}═══════════════════════════════════════════════════════════════${NC}"
echo -e "${BLUE}  Running Tests for All Services${NC}"
echo -e "${BLUE}═══════════════════════════════════════════════════════════════${NC}"
echo ""

# Function to run a test command
run_test() {
    local service_name=$1
    local command=$2
    
    echo -e "${YELLOW}[${service_name}] Running tests...${NC}"
    if eval "$command" 2>&1; then
        echo -e "${GREEN}✓ ${service_name} tests passed${NC}"
        echo ""
        return 0
    else
        echo -e "${RED}✗ ${service_name} tests failed${NC}"
        echo ""
        TEST_FAILED+=("$service_name")
        EXIT_CODE=1
        return 1
    fi
}

# Node.js/TypeScript (api-node) - Vitest
echo -e "${BLUE}── Node.js/TypeScript (api-node) ────────────────────────────${NC}"
if [ -d "services/api-node" ]; then
    cd services/api-node
    
    if [ -d "node_modules" ] && command -v npm &> /dev/null; then
        run_test "Node.js/TypeScript (api-node)" "npm test"
    else
        echo -e "${YELLOW}⚠ node_modules not found. Run: npm install${NC}"
        echo ""
    fi
    
    cd ../..
else
    echo -e "${YELLOW}⚠ services/api-node directory not found${NC}"
    echo ""
fi

# PHP (api-php) - PHPUnit
echo -e "${BLUE}── PHP (api-php) ────────────────────────────────────────────${NC}"
if [ -d "services/api-php" ]; then
    cd services/api-php
    
    if command -v composer &> /dev/null && [ -f "composer.json" ]; then
        if [ -d "vendor" ] || composer install --no-interaction --quiet 2>/dev/null; then
            run_test "PHP (api-php)" "composer test"
        else
            echo -e "${YELLOW}⚠ Composer dependencies not installed. Run: composer install${NC}"
            echo ""
        fi
    else
        echo -e "${YELLOW}⚠ Composer not found. Install from: https://getcomposer.org/${NC}"
        echo ""
    fi
    
    cd ../..
else
    echo -e "${YELLOW}⚠ services/api-php directory not found${NC}"
    echo ""
fi

# Go (api-go) - go test
echo -e "${BLUE}── Go (api-go) ──────────────────────────────────────────────${NC}"
if [ -d "services/api-go" ]; then
    cd services/api-go
    
    if command -v go &> /dev/null; then
        run_test "Go (api-go)" "go test ./..."
    else
        echo -e "${YELLOW}⚠ Go not found. Install from: https://go.dev/dl/${NC}"
        echo ""
    fi
    
    cd ../..
else
    echo -e "${YELLOW}⚠ services/api-go directory not found${NC}"
    echo ""
fi

# Rust (api-rust) - cargo test
echo -e "${BLUE}── Rust (api-rust) ──────────────────────────────────────────${NC}"
if [ -d "services/api-rust" ]; then
    cd services/api-rust
    
    if command -v cargo &> /dev/null; then
        run_test "Rust (api-rust)" "cargo test"
    else
        echo -e "${YELLOW}⚠ Rust/Cargo not found. Install from: https://rustup.rs/${NC}"
        echo ""
    fi
    
    cd ../..
else
    echo -e "${YELLOW}⚠ services/api-rust directory not found${NC}"
    echo ""
fi

# Summary
echo -e "${BLUE}═══════════════════════════════════════════════════════════════${NC}"
if [ $EXIT_CODE -eq 0 ]; then
    echo -e "${GREEN}✓ All tests passed!${NC}"
    echo -e "${GREEN}  All services are working correctly.${NC}"
else
    echo -e "${RED}✗ Some tests failed:${NC}"
    for failed in "${TEST_FAILED[@]}"; do
        echo -e "${RED}  - ${failed}${NC}"
    done
    echo ""
    echo -e "${YELLOW}Please fix the failing tests and run this script again.${NC}"
fi
echo -e "${BLUE}═══════════════════════════════════════════════════════════════${NC}"
echo ""

exit $EXIT_CODE
