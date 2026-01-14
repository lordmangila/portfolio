#!/bin/bash

# Script to install git hooks from hooks/ directory to .git/hooks/
# This makes hooks version-controlled and shareable

set -e

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

echo -e "${GREEN}Installing git hooks...${NC}"

# Check if hooks directory exists
if [ ! -d "hooks" ]; then
    echo -e "${YELLOW}hooks directory not found. Nothing to install.${NC}"
    exit 0
fi

# Check if .git/hooks directory exists
if [ ! -d ".git/hooks" ]; then
    echo -e "${RED}Error: .git/hooks directory not found. Are you in a git repository?${NC}"
    exit 1
fi

# Copy hooks from hooks/ to .git/hooks/
for hook in hooks/*; do
    if [ -f "$hook" ]; then
        hook_name=$(basename "$hook")
        target=".git/hooks/$hook_name"
        cp "$hook" "$target"
        chmod +x "$target"
        echo -e "${GREEN}✓ Installed $hook_name${NC}"
    fi
done

echo -e "${GREEN}Git hooks installed successfully!${NC}"
