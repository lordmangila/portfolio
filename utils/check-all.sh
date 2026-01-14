#!/bin/bash

# Script to check (without modifying) all code across all services
# This validates that all files follow coding standards

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Track overall status
EXIT_CODE=0
CHECK_FAILED=()

echo -e "${BLUE}═══════════════════════════════════════════════════════════════${NC}"
echo -e "${BLUE}  Checking All Services (Read-Only)${NC}"
echo -e "${BLUE}═══════════════════════════════════════════════════════════════${NC}"
echo ""

# Function to run a check command
run_check() {
    local service_name=$1
    local check_type=$2
    local command=$3
    
    echo -e "${YELLOW}[${service_name}] Checking ${check_type}...${NC}"
    if eval "$command" 2>&1; then
        echo -e "${GREEN}✓ ${service_name} ${check_type} passed${NC}"
        echo ""
        return 0
    else
        echo -e "${RED}✗ ${service_name} ${check_type} failed${NC}"
        echo ""
        CHECK_FAILED+=("$service_name (${check_type})")
        EXIT_CODE=1
        return 1
    fi
}

# PHP (api-php) - Laravel Pint
echo -e "${BLUE}── PHP (api-php) ────────────────────────────────────────────${NC}"
if [ -d "services/api-php" ]; then
    cd services/api-php
    
    if [ -f "vendor/bin/pint" ] || command -v ./vendor/bin/pint &> /dev/null; then
        PINT_CMD=""
        if [ -f "vendor/bin/pint" ]; then
            PINT_CMD="php vendor/bin/pint --test"
        elif command -v ./vendor/bin/pint &> /dev/null; then
            PINT_CMD="./vendor/bin/pint --test"
        fi
        
        if [ -n "$PINT_CMD" ]; then
            run_check "PHP (api-php)" "formatting" "$PINT_CMD"
        else
            echo -e "${YELLOW}⚠ Laravel Pint not found. Run: composer install${NC}"
            echo ""
        fi
    else
        echo -e "${YELLOW}⚠ Laravel Pint not found. Run: composer install${NC}"
        echo ""
    fi
    
    cd ../..
else
    echo -e "${YELLOW}⚠ services/api-php directory not found${NC}"
    echo ""
fi

# Node.js/TypeScript (api-node) - ESLint + Prettier
echo -e "${BLUE}── Node.js/TypeScript (api-node) ────────────────────────────${NC}"
if [ -d "services/api-node" ]; then
    cd services/api-node
    
    if [ -d "node_modules" ] && command -v npx &> /dev/null; then
        run_check "Node.js/TypeScript (api-node)" "formatting" "npx prettier --check ."
        run_check "Node.js/TypeScript (api-node)" "linting" "npx eslint . --ext .js,.mjs,.cjs,.ts"
    else
        echo -e "${YELLOW}⚠ node_modules not found. Run: npm install${NC}"
        echo ""
    fi
    
    cd ../..
else
    echo -e "${YELLOW}⚠ services/api-node directory not found${NC}"
    echo ""
fi

# Go (api-go) - gofmt + golangci-lint
echo -e "${BLUE}── Go (api-go) ──────────────────────────────────────────────${NC}"
if [ -d "services/api-go" ]; then
    cd services/api-go
    
    if command -v gofmt &> /dev/null; then
        UNFORMATTED=$(gofmt -l . 2>/dev/null || true)
        if [ -z "$UNFORMATTED" ]; then
            echo -e "${GREEN}✓ Go (api-go) formatting passed${NC}"
            echo ""
        else
            echo -e "${RED}✗ Go (api-go) formatting failed${NC}"
            echo -e "${RED}  Unformatted files:${NC}"
            echo "$UNFORMATTED" | sed 's/^/  /'
            echo ""
            CHECK_FAILED+=("Go (api-go) (formatting)")
            EXIT_CODE=1
        fi
        
        if command -v golangci-lint &> /dev/null; then
            run_check "Go (api-go)" "linting" "golangci-lint run"
        else
            echo -e "${YELLOW}⚠ golangci-lint not installed. Install from: https://golangci-lint.run/usage/install/${NC}"
            echo ""
        fi
    else
        echo -e "${YELLOW}⚠ gofmt not found. Install Go from: https://go.dev/dl/${NC}"
        echo ""
    fi
    
    cd ../..
else
    echo -e "${YELLOW}⚠ services/api-go directory not found${NC}"
    echo ""
fi

# Rust (api-rust) - rustfmt + clippy
echo -e "${BLUE}── Rust (api-rust) ──────────────────────────────────────────${NC}"
if [ -d "services/api-rust" ]; then
    cd services/api-rust
    
    if command -v cargo &> /dev/null; then
        run_check "Rust (api-rust)" "formatting" "cargo fmt -- --check"
        run_check "Rust (api-rust)" "linting" "cargo clippy -- -D warnings -W clippy::pedantic"
    else
        echo -e "${YELLOW}⚠ Rust/Cargo not found. Install from: https://rustup.rs/${NC}"
        echo ""
    fi
    
    cd ../..
else
    echo -e "${YELLOW}⚠ services/api-rust directory not found${NC}"
    echo ""
fi

# Next.js (apps/web) - ESLint + Prettier
echo -e "${BLUE}── Next.js (apps/web) ───────────────────────────────────────${NC}"
if [ -d "apps/web" ]; then
    cd apps/web
    
    if [ -d "node_modules" ] && command -v npx &> /dev/null; then
        run_check "Next.js (apps/web)" "formatting" "npx prettier --check ."
        run_check "Next.js (apps/web)" "linting" "npx eslint . --ext .js,.jsx,.ts,.tsx"
    else
        echo -e "${YELLOW}⚠ node_modules not found. Run: npm install${NC}"
        echo ""
    fi
    
    cd ../..
else
    echo -e "${YELLOW}⚠ apps/web directory not found${NC}"
    echo ""
fi

# Summary
echo -e "${BLUE}═══════════════════════════════════════════════════════════════${NC}"
if [ $EXIT_CODE -eq 0 ]; then
    echo -e "${GREEN}✓ All checks passed!${NC}"
    echo -e "${GREEN}  All files follow coding standards.${NC}"
else
    echo -e "${RED}✗ Some checks failed:${NC}"
    for failed in "${CHECK_FAILED[@]}"; do
        echo -e "${RED}  - ${failed}${NC}"
    done
    echo ""
    echo -e "${YELLOW}Run ./utils/format-all.sh to automatically fix formatting issues.${NC}"
    echo -e "${YELLOW}Fix linting issues manually.${NC}"
fi
echo -e "${BLUE}═══════════════════════════════════════════════════════════════${NC}"
echo ""

exit $EXIT_CODE
