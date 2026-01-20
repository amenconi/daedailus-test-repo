# DAEDaiLUS Test Repository

A dedicated test repository for functional testing of DAEDaiLUS AI orchestration platform.

## Purpose

This repository serves as a controlled environment for testing:
- Agent workflow execution
- Memory system detection and learning
- Code validation and review processes
- Orchestration and task scheduling

## Project Structure

```
src/
├── components/     # React-style components (for UI tasks)
├── services/       # Business logic and API services
├── types/          # TypeScript type definitions
└── utils/          # Utility functions and helpers
tests/              # Test files
```

## Conventions

This project follows specific conventions that DAEDaiLUS should detect:

### Naming Conventions
- **Components**: PascalCase (e.g., `Button`, `UserCard`)
- **Services**: camelCase with `Service` suffix (e.g., `apiService`)
- **Types/Interfaces**: PascalCase with `I` prefix for interfaces (e.g., `IUser`)
- **Utilities**: camelCase (e.g., `formatDate`, `parseJson`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `MAX_RETRIES`)

### File Organization
- Types exported from `types/index.ts`
- One component per file
- Services in dedicated files under `services/`
- Shared utilities in `utils/helpers.ts`

### Code Style
- Explicit return types on functions
- Prefer `const` over `let`
- Use optional chaining (`?.`) and nullish coalescing (`??`)
- No `any` types - use proper typing

## Development

```bash
# Install dependencies
npm install

# Type check
npm run typecheck

# Lint
npm run lint

# Run tests
npm test

# Build
npm run build
```

## Testing with DAEDaiLUS

1. Connect this repository to DAEDaiLUS
2. Create work requests for test scenarios
3. Monitor agent execution and results
4. Verify memory generation and learning

## Known Patterns for Testing

The codebase includes intentional patterns for memory system verification:
- Component structure in `Button.tsx`
- API service pattern in `api.ts`
- Type organization in `types/index.ts`
- Utility function patterns in `helpers.ts`
