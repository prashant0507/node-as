# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- Install dependencies: `npm install`
- Dev server (auto-restart): `npm start` runs `nodemon src/app.js`. `nodemon` is not in `package.json`; it must be installed globally (`npm i -g nodemon`).
- Run without nodemon: `node src/app.js`
- Tests: none. The `test` script is a placeholder that exits with an error.
- Lint/build: none configured.
- The server needs a reachable MongoDB Atlas cluster. It only starts listening after the DB connects.

## Architecture

- `src/app.js` is the entry point. It creates the Express 5 app, defines all routes inline with `app.post/get/patch/delete`, and calls `app.listen(3000)` only after `connectDB()` resolves. The port is hardcoded; the README mentions 7777, which is stale.
- `src/config/database.js` exports `connectDB()`, which calls `mongoose.connect` with a hardcoded Atlas URI.
- `src/models/user.js` defines the `User` model (collection `users`). Field validation uses the `validator` package (email, strong password, gender enum, URL, age minimum 18). `timestamps: true` is on. `emailId` is `unique`, but that only holds once the unique index exists in MongoDB. `User.syncIndexes()` in `app.js` creates it.
- `src/middleware/auth.js` exists but is not applied to any route in `app.js` yet.
- `express.json()` is registered before the routes, so `req.body` is available. Several routes take their identifiers from the body (`GET /user` uses `emailId`, `DELETE /user` uses `userId`), not from the URL.
- `PATCH /user/:userId` only accepts fields listed in `ALLOWED_UPDATES` inside the handler.
- Every handler wraps its work in try/catch and responds with status 400 and the error message.

## Swagger

- Read `swagger.md` before adding or changing an API, and update `src/docs/*.yaml` in the same change.
- API docs are hand-written YAML in `src/docs/`, one file per router. `src/config/swagger.js` builds the spec. `@openapi` comments in `src/routes/` are not read.

## Project context from README

- The README describes the project as "node api, swagger, redis, mongo". Redis is not wired up in the code yet and is not in `package.json`. MongoDB and Swagger are wired up (see below).
- The version-range notes in the README (caret vs tilde) are general npm background, not project conventions.


