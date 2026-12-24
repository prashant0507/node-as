# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- Install dependencies: `npm install`
- Start dev server (auto-restart on change): `npm start` (runs `nodemon src/app.js`)
- Run without nodemon: `node src/app.js`
- Tests: none. The `test` script is a placeholder that exits with an error, so there is no way to run a single test yet.
- Lint/build: none configured.

`nodemon` is referenced by `npm start` but is not in `package.json`. The README installs it globally (`npm i -g nodemon`), so it must be on PATH for `npm start` to work.

## Architecture

This is a small, early-stage Express 5 app (CommonJS, `"type": "commonjs"`). The whole server lives in `src/app.js`.

- Request handling uses `app.use(path, handler)` rather than `app.get`/`app.post`, so every route matches any HTTP method. Handlers are registered in order: `/test` first, then `/` as a catch-all. Because `app.use("/")` matches every path, any route added after it will never be reached. Add new routes before the catch-all.
- The module creates the app and calls `app.listen(3000)` directly. It does not export `app`, so it cannot be imported by tests or other modules without refactoring. Split out an exported app if tests are added.
- The port is hardcoded to 3000. The README's setup notes mention port 7777, which does not match the code.

## Project context from README

- The README describes the project as "node api, swagger, redis, mongo". None of Swagger, Redis or MongoDB is wired up in the code yet, and they are not in `package.json`.
- The version-range notes in the README (caret vs tilde) are general npm background, not project conventions.
