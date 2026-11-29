# vite-gdg

Test project that consumes `@glideapps/glide-data-grid` from a plain Vite + React 17 app.

It replaces the former `cra5-gdg` project: Create React App (`react-scripts`) is no longer maintained and
pins vulnerable versions of `webpack-dev-server` 4 and `svgo` 1 that cannot be upgraded without breaking it.
Webpack 5 consumption is still covered by `../next-gdg`.

`../bootstrap-projects.sh` runs `npm ci` here and then symlinks `node_modules/@glideapps/glide-data-grid`
to `packages/core`, so build the core package first.

## Scripts

- `npm start` – Vite dev server
- `npm run build` – type check and production build into `build/`
- `npm test` – Vitest smoke test of `App`
