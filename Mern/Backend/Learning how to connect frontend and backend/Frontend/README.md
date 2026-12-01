# Frontend and Backend Proxy Notes

## What is a proxy?

In development, the frontend and backend often run on different ports. A frontend dev-server proxy forwards API requests to the backend, letting the frontend call a relative path such as `/api/notes`. This helps avoid browser cross-origin issues during local development without hard-coding the backend URL throughout the frontend.

## Request flow

```text
Browser → frontend dev server (/api/...) → backend server
```

## Example: Vite

Add a proxy to `vite.config.js` (or `vite.config.ts`). Replace port `5000` with the port used by the backend:

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
	plugins: [react()],
	server: {
		proxy: {
			'/api': {
				target: 'http://localhost:5000',
				changeOrigin: true,
			},
		},
	},
})
```

Requests beginning with `/api` are forwarded to the backend with the path unchanged. For example, `/api/notes` is sent to `http://localhost:5000/api/notes`. The prefix must match the routes exposed by the backend. Restart the frontend dev server after changing its configuration.

## Use the proxied path

Call the API with a relative URL from frontend code:

```js
const response = await fetch('/api/notes')

if (!response.ok) {
	throw new Error(`Request failed: ${response.status}`)
}

const notes = await response.json()
```

Using `http://localhost:5000/api/notes` directly bypasses the frontend proxy.

## Debugging checklist

- Make sure the backend is running on the configured target port.
- Check that the backend route uses the expected prefix, such as `/api`.
- Check the browser Network tab and backend logs for the request and response.
- A proxy cannot correct an invalid route or a backend that is not running.

## Development and production

The Vite `server.proxy` setting is for local development; it is not included in the production frontend build. In production, configure the hosting server or a reverse proxy to route API requests, or provide an appropriate API base URL.

## Project details to record

- Frontend dev-server URL: `http://localhost:<frontend-port>`
- Backend URL: `http://localhost:<backend-port>`
- API proxy prefix: `/api`
- Example API endpoint: `/api/notes`
