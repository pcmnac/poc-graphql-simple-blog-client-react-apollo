# 0002: Replace Create React App with Vite and hooks-based Apollo Client 4

- Status: Accepted
- Date: 2026-12-09

## Context

The client used Create React App 1 (`react-scripts` 1.1.4), `apollo-boost`/`react-apollo`, React 16 and react-router 4, with render-prop
`Query`/`Mutation` components.

## Decision

Move to Vite 8, React 19, `@apollo/client` 4 and React Router 8, staying in plain JavaScript (JSX). Apollo Client 4 requires
`useQuery`/`useMutation`, so the render-prop components were rewritten. The dev server stays on port 3000 with `strictPort`,
because the API allows that origin by default. The API URL comes from `VITE_GRAPHQL_URL` (default `http://localhost:8080/graphql`).
Tests use Vitest, Testing Library and Apollo `MockLink`.

## Consequences

- `npm start` runs Vite, build output moved from `build/` to `dist/`, `npm run eject` is gone, Node >= 22 is required.
- Tests run without the API. The dev server was not run in a browser during the migration; only the build and the mock-based tests were run (PR #1).
