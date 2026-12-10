# AGENTS.md

React + Apollo Client client for the simple blog GraphQL API (post list, post page, add/remove comments). A PoC; one of two
sample clients of `pcmnac/poc-graphql-simple-blog`. Plain JavaScript (JSX). Not published to npm.

## Layout

- `src/main.jsx` renders `App` (routes in `src/App.jsx`); `src/apolloClient.js` builds the Apollo client.
- `src/components/` `PostList`, `PostDetails`, `Comment`, `CommentForm`, each with its GraphQL document (`useQuery`/`useMutation`).
- `src/App.test.jsx`, `src/test/setup.js` Vitest + Testing Library tests with Apollo `MockLink`; no network.
- `vite.config.js` dev/preview server on port 3000 (`strictPort`). `.env.example` has `VITE_GRAPHQL_URL`.
- `.github/workflows/` CI (`ci.yml`) and CodeQL (`codeql.yml`). `docs/adr/` decisions.

## Commands

- `npm ci` install (Node >= 22; npm version pinned in `packageManager`)
- `npm run check` lint + prettier check + tests + build (what CI runs); also `npm run lint`, `npm run format`, `npm test`, `npm run build`
- `npm start` runs Vite on http://localhost:3000 (needs the API on port 8080); `npm run preview` serves the build

## Conventions

- Every dependency in `package.json` is an exact version. Do not add `^`, `~` or `*`. `.npmrc` sets `save-exact`.
- `.npmrc` has `ignore-scripts=true`: no dependency lifecycle scripts run. Also `min-release-age=3`, `engine-strict=true`, `audit-level=high`.
- GitHub Actions are pinned by full commit SHA with a `# vX.Y.Z` comment.
- Dependabot commits start with the `⬆️` prefix; it ignores major bumps of `eslint` and `@eslint/js` (kept on 9).
- `VITE_*` variables end up in the public bundle.

## Do not

- Loosen pins, change the package manager (npm stays), or commit secrets or `.env` files.
- Put secrets in `VITE_*` variables or move the dev port away from 3000 (the API's default CORS allows it).
- Add deploy jobs or secrets to the workflows.
