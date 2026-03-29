## Architecture
- React Native 0.76+ with New Architecture enabled
- Navigation: React Navigation v7 (stack + bottom tabs)
- State: Zustand for client state, TanStack Query for server state
- Styling: StyleSheet.create() — no inline styles, no Tailwind

## Code Standards
- Functional components only. No class components.
- Custom hooks for ALL business logic (useAuth, useCart, etc.)
- Barrel exports via index.ts in every feature folder
- Error boundaries at route level minimum

## File Structure
src/
  features/     # Feature-based modules
  shared/       # Shared components, hooks, utils
  navigation/   # Navigation config
  services/     # API layer (Axios + interceptors)
  types/        # Global TypeScript types

## Testing
- Jest + React Native Testing Library
- Test files colocated: Component.test.tsx
- E2E: Detox for critical user flows

## Commands
- Dev: npx react-native start
- Test: jest --watchAll
- Lint: eslint . --fix
- Type check: tsc --noEmit