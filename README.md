# poc-graphql-simple-blog-client-react-apollo

A small **React + Apollo Client** blog client: a post list, a post page with its comments, adding and removing comments.
It is one of two sample clients of the [poc-graphql-simple-blog](https://github.com/pcmnac/poc-graphql-simple-blog) GraphQL API
(the other is [poc-graphql-simple-blog-client-angular-apollo](https://github.com/pcmnac/poc-graphql-simple-blog-client-angular-apollo)).

## How the three repos fit together

| Repo                                                   | What                                        | Dev port |
| ------------------------------------------------------ | ------------------------------------------- | -------- |
| poc-graphql-simple-blog                                | GraphQL API (Node/Express), `POST /graphql` | 8080     |
| poc-graphql-simple-blog-client-react-apollo (this one) | React + Apollo Client                       | 3000     |
| poc-graphql-simple-blog-client-angular-apollo          | Angular + Apollo Angular                    | 4200     |

This client calls `http://localhost:8080/graphql` (override with `VITE_GRAPHQL_URL`, see `.env.example`). The API only
accepts browser requests from the origins in its `CORS_ORIGINS` setting, whose default includes this client's dev port 3000
(`strictPort` is on, so the dev server fails instead of silently moving to another port).

## Running

Requirements: Node.js >= 22 and npm.

```sh
# terminal 1: the API (see its README)
git clone https://github.com/pcmnac/poc-graphql-simple-blog.git && cd poc-graphql-simple-blog && npm ci && npm start

# terminal 2: this client
npm ci
npm start        # Vite dev server, http://localhost:3000
```

Open <http://localhost:3000>: `/` redirects to `/posts`; `/post/:id` shows a post. Production build: `npm run build`
(output in `dist/`, static files; `npm run preview` serves it on port 3000). Set `VITE_GRAPHQL_URL` at build time for another API;
it is public in the bundle, never put secrets in `VITE_*` variables.

## Scripts

`npm start`, `npm run build`, `npm run preview`, `npm run lint`, `npm run format` / `format:check`,
`npm test` (Vitest + Testing Library, Apollo `MockLink`, no network), `npm run check` (lint, format check, tests and build; what CI runs).

## Layout and decisions

- `src/main.jsx` creates the Apollo client (`src/apolloClient.js`: `HttpLink` + `InMemoryCache`) and renders `App`, which holds the routes.
- `src/components/`: `PostList`, `PostDetails`, `Comment`, `CommentForm`, each with its GraphQL document, written with
  `useQuery`/`useMutation`. After a mutation the post query is refetched.
- Migrated from Create React App 1 / react-apollo 2 to Vite, React 19, Apollo Client 4 and React Router 8, in plain JavaScript
  (JSX), as the original was.

## Supply-chain protections

- **No dependency install scripts.** `ignore-scripts=true` in `.npmrc`; Vite and Vitest ship prebuilt binaries as platform packages.
- **Exact versions, no ranges.** `save-exact=true`; every `dependencies`/`devDependencies` entry is exact. The lockfile is committed and CI installs with `npm ci`.
- **3-day quarantine.** `min-release-age=3` (days) in `.npmrc`: npm refuses versions published less than 3 days ago.
- **Engines enforced.** `engine-strict=true` with `"engines": {"node": ">=22.0.0"}`; `packageManager` pins the npm version.
- **GitHub Actions pinned by SHA** (`uses: owner/repo@<sha> # vX.Y.Z`), `contents: read` permissions, CodeQL and dependency review on pull requests.
- **Dependabot** (`.github/dependabot.yml`) bumps everything weekly with a 3-day cooldown.
- `npm audit` runs in CI and fails on high or critical advisories (`audit-level=high`).

## Documentation

[AGENTS.md](./AGENTS.md) (for coding agents), [docs/adr](./docs/adr/README.md) (decisions), [CONTRIBUTING.md](./CONTRIBUTING.md).

## Security

See [SECURITY.md](./SECURITY.md).

## License

MIT, see [LICENSE](./LICENSE).
