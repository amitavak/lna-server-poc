# LNA Server

A tiny Node.js HTTP server that the LNA client page tries to reach. It can run in two modes:

- **OFF** — does not send the LNA response header. The browser will block the request.
- **ON** — sends `Access-Control-Allow-Private-Network: true`. The browser allows the request.

Toggling between these two modes is the whole point of the demo.

## Files

- `lna-server.js` — the server (uses only Node's built-in `http` module)
- `package.json` — convenience scripts

## Requirements

- Node.js 18 or newer (any recent version works)
- No `npm install` needed — zero dependencies

## How to run

Open a terminal in this folder.

**Mode 1 — LNA header OFF (request will be blocked):**

```bash
npm start
```

**Mode 2 — LNA header ON (request will succeed):**

```bash
npm run start:allow
```

You'll see:

```
LNA test server listening on http://localhost:8080
LNA header: ON  (Access-Control-Allow-Private-Network: true)
```

Stop the server with **Ctrl+C**.

## How to verify

1. Server is running on `http://localhost:8080`.
2. Open the GitHub Pages URL of the client page (see `../lna_client/readme.md`).
3. Click **GET** on the page.
4. Watch this terminal — every request from the browser is logged, including whether it was an LNA preflight.

## Switching modes

1. Stop the current server (Ctrl+C).
2. Start it again with the other command.
3. In the browser, do a hard reload (**Ctrl+Shift+R**) or use a fresh Incognito window so Chrome's preflight cache doesn't hide the change.
