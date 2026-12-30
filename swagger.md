# Swagger API docs

Interactive documentation for this project's APIs.
Start the app (`npm start`), wait for `server is up`, then open http://localhost:3000/api-docs

## How it works

| File | Job |
|---|---|
| `src/docs/*.yaml` | Describes the APIs. One file per router |
| `src/config/swagger.js` | General info, shared definitions, and which files to read |
| `src/app.js` | Serves the page at `/api-docs` |

`swagger-jsdoc` turns the YAML files and `swagger.js` into one OpenAPI 3.0 spec when the app starts. `swagger-ui-express` shows it as a web page.

The YAML files are written by hand. Swagger does not read your routes or Mongoose models, so the docs change only when you change them.
`@openapi` comments in `src/routes/` are not read.

## APIs

| Method | Path | Login needed | Docs file |
|---|---|---|---|
| POST | /signup | No | auth.yaml |
| POST | /login | No | auth.yaml |
| POST | /logout | No | auth.yaml |
| GET | /profile/view | Yes | profile.yaml |
| PATCH | /profile/edit | Yes | profile.yaml |
| POST | /request/send/{status}/{toUserId} | Yes | request.yaml |
| POST | /request/review/{status}/{requestId} | Yes | request.yaml |
| GET | /user/requests/received | Yes | user.yaml |
| GET | /user/connections | Yes | user.yaml |

## Try an API
1. Run `POST /signup`, then `POST /login`, using **Try it out**.
2. The browser stores the `token` cookie and sends it automatically. The **Authorize** button is not needed.
3. Call any API marked "Login needed".

To test connection requests you need two users. Log in as A and send `interested` to B. Log in as B, call `GET /user/requests/received`, and use the returned `_id` as `requestId` in the review API.

## Add or change an API
1. Write or change the route in `src/routes/`.
2. Edit the matching file in `src/docs/`. For a new router, create a new `.yaml` file and mount the router in `src/app.js`.
3. Restart the app. Nodemon ignores YAML changes by default, so type `rs` in its terminal.
4. Check the API in Swagger UI with **Try it out**.

Template:

```yaml
paths:
  /example/{id}:            # Express ":id" is written "{id}"
    get:
      tags: [Example]       # group heading in Swagger UI
      summary: What it does
      security:             # only for APIs that use userAuth
        - cookieAuth: []
      parameters:
        - in: path
          name: id
          required: true
          schema: { type: string }
      responses:
        200:
          description: Success
        400:
          description: What can go wrong
```

Rules:
- Indent with spaces, not tabs.
- `paths:` appears once, at the top of each file.
- Path and method must match the route. Nothing checks this for you.
- Request bodies go under `requestBody` (see `auth.yaml`).

## Shared definitions
These are in `components` in `src/config/swagger.js`.

| Name | Use in YAML |
|---|---|
| Cookie login | `security: [{ cookieAuth: [] }]` |
| User | `$ref: "#/components/schemas/User"` |
| ConnectionRequest | `$ref: "#/components/schemas/ConnectionRequest"` |

They only describe data. Real checks are in the Mongoose models and `src/utils/validation.js`, and login is enforced by `userAuth`. When a model changes, update its schema here.

## Check the docs without a database

```bash
node -e "console.log(Object.keys(require('./src/config/swagger').paths))"
```

It lists the documented paths, or throws if a YAML file cannot be parsed.

## Known issues
- `GET /profile/view` and `PATCH /profile/edit` return the password hash.
- `GET /user/connections` returns your own details instead of the other user's for requests you sent. It compares a populated document using `toString()`.
- `POST /request/review` is missing `return` after its error responses.
