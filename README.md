# alexandrugatea.github.io

## Local development

Use Node.js 24 LTS (also recorded in `.nvmrc`). The Odin development servers
require Node.js 22.15 or newer; the previous Node.js 20.12 installation is too old.

From the repository root, run `npm ci` and `npm start` for the portfolio's Gulp
build and BrowserSync server. SCSS is compiled by `gulp-sass` using Dart Sass
(`sass`), not `node-sass`.

For the shared Odin projects, run `npm ci` inside `odin`, then use commands such
as `npm run start:odintodo:dev` or `npm run build:odintodo:prod`. Source lives in
`odin/src/<project>` and production output goes to `odin/<project>`.

`odin/odin-restaurant` is a separate project with its own dependencies. Run
`npm ci`, `npm start`, or `npm run build` from that directory.

## Dependency maintenance

Commit each changed `package.json` together with its `package-lock.json`.
Run `npm audit` separately in the root, `odin`, and `odin/odin-restaurant`.

The Odin manifests override `css-select`'s `css-what` dependency to version 8.1
or newer to fix selector parsing advisories in HTML Webpack Plugin's error
formatter. This crosses the upstream dependency range and requires Node's
support for loading ES modules from CommonJS. Keep the override until upstream
adopts the patched parser; validate error formatting as well as normal builds
when changing it.
