# Coding Standards

This document outlines coding standards and formatting rules for all services. Standards are enforced via pre-commit hooks that automatically format and lint code on commit.

---

## PHP (api-php)

**Standard**: PSR-12  
**Tool**: Laravel Pint  
**Config**: `services/api-php/pint.json`

**Key Rules**:
- 4 spaces indentation
- Opening braces on same line
- Visibility declarations required
- Type declarations for properties and methods
- Strict types (`declare(strict_types=1);`)
- Strict comparisons (`===`, `!==`)

**Format**:
```bash
cd services/api-php
./vendor/bin/pint
```

---

## Node.js/TypeScript (api-node)

**Standard**: ESLint (TypeScript) + Prettier  
**Tools**: ESLint, Prettier, TypeScript  
**Config**: `.eslintrc.json`, `.prettierrc.json`, `tsconfig.json`

**Key Rules**:
- 2 spaces indentation
- Double quotes, semicolons required
- 100 character line width
- TypeScript strict mode

**Best Practices**: Security (no eval), proper async/await patterns, error handling, type safety, modern JavaScript/TypeScript patterns

**Format**:
```bash
cd services/api-node
npm run lint:fix  # Fix ESLint issues
npm run format    # Format with Prettier
```

---

## Go (api-go)

**Standard**: Go Standard Format + golangci-lint  
**Tools**: `gofmt`, `golangci-lint`  
**Config**: `services/api-go/.golangci.yml`

**Key Rules**:
- Tabs for indentation (8 spaces equivalent)
- Standard Go formatting conventions

**Linting Categories**:
- **Correctness**: errcheck, gosimple, govet, staticcheck, typecheck, unused
- **Quality**: gocyclo (complexity: 15), gocognit (complexity: 15), gocritic
- **Security**: gosec
- **Best Practices**: exportloopref, noctx, sqlclosecheck, rowserrcheck

**Format**:
```bash
cd services/api-go
gofmt -w .
golangci-lint run
```

**Install** (if needed):
```bash
curl -sSfL https://raw.githubusercontent.com/golangci/golangci-lint/master/install.sh | sh -s -- -b $(go env GOPATH)/bin v1.55.2
```

---

## Rust (api-rust)

**Standard**: rustfmt + clippy (Pedantic Mode)  
**Tools**: `rustfmt`, `clippy`  
**Config**: `rustfmt.toml`

**Key Rules**:
- 4 spaces indentation
- 100 character line width
- Reordered imports
- Pedantic warnings enabled (`clippy::pedantic`)

**Best Practices**: Correctness, performance, style, complexity (threshold: 25), documentation, error handling, memory safety, idiomatic Rust

**Format**:
```bash
cd services/api-rust
cargo fmt
cargo clippy -- -W clippy::pedantic
```

---

## Next.js/TypeScript (apps/web)

**Standard**: ESLint (Next.js) + Prettier  
**Tools**: ESLint (`eslint-config-next`), Prettier  
**Config**: `eslint.config.mjs`, `.prettierrc.json`

**Key Rules**:
- 2 spaces indentation
- Double quotes, semicolons required
- 100 character line width
- TypeScript strict mode

**Best Practices**: React Hooks rules, TypeScript strict mode, Next.js optimizations, Core Web Vitals

**Format**:
```bash
cd apps/web
npm run lint:fix  # Fix ESLint issues
npm run format    # Format with Prettier
```

---

## Utilities

Use utility scripts for cross-service operations:

| Script | Description |
|--------|-------------|
| `./utils/format-all.sh` | Formats and fixes all code across services |
| `./utils/check-all.sh` | Checks formatting and linting (read-only) |
| `./utils/test-all.sh` | Runs test suites for all backend services |
| `./utils/install-hooks.sh` | Installs git hooks from `hooks/` to `.git/hooks/` |

---

## Pre-commit Hook

Pre-commit hooks automatically format, lint, and test staged files:
- Formats code automatically
- Runs linting checks
- Runs test suites for all services
- Prevents commits if formatting, linting, or tests fail
- Only processes changed files

**Install hooks** (run after cloning the repository):
```bash
./utils/install-hooks.sh
```

**Note:** If you previously used `git config core.hooksPath`, unset it first:
```bash
git config --local --unset core.hooksPath
```

Hooks are version-controlled in `hooks/` directory and copied to `.git/hooks/` during installation.

**Bypass** (not recommended):
```bash
git commit --no-verify -m "message"
```

**Manual execution**:
```bash
.git/hooks/pre-commit
```

---

## Setup

### Dependencies

1. **PHP**: Laravel Pint included with Laravel
   ```bash
   cd services/api-php && composer install
   ```

2. **Node.js**: npm packages
   ```bash
   cd services/api-node && npm install  # or apps/web
   ```

3. **Go**: Install golangci-lint (see Go section)

4. **Rust**: rustfmt and clippy included with Rust
   ```bash
   curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh
   ```

### IDE Integration (VS Code)

Recommended extensions:
- PHP: PHP Intelephense, Laravel Pint
- JavaScript/TypeScript: ESLint, Prettier
- Go: Go (official)
- Rust: rust-analyzer

Format on save:
```json
{
  "editor.formatOnSave": true,
  "[php]": { "editor.defaultFormatter": "open-southeners.laravel-pint" },
  "[javascript]": { "editor.defaultFormatter": "esbenp.prettier-vscode" },
  "[typescript]": { "editor.defaultFormatter": "esbenp.prettier-vscode" },
  "[go]": { "editor.defaultFormatter": "golang.go" },
  "[rust]": { "editor.defaultFormatter": "rust-lang.rust-analyzer" }
}
```

---

## Summary

| Service | Language | Standard | Tools |
|---------|----------|----------|-------|
| api-php | PHP | PSR-12 | Laravel Pint |
| api-node | TypeScript | ESLint + Prettier | ESLint, Prettier, TypeScript |
| api-go | Go | Go Standard | gofmt, golangci-lint |
| api-rust | Rust | Rust Standard | rustfmt, clippy (pedantic) |
| apps/web | TypeScript/JSX | ESLint (Next.js) + Prettier | ESLint, Prettier |

All standards are enforced automatically via pre-commit hooks.
