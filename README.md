# Effect Remote IP Reproduction

Minimal reproduction for an issue where `HttpServerRequest.remoteAddress` does not return the real client IP when the server runs behind a reverse proxy, load balancer, or any network layer that forwards requests.

## The Issue

When running the Effect HTTP server in production environments (cloud platforms, Kubernetes, behind Nginx/Caddy, etc.):

- `HttpServerRequest.remoteAddress` returns the proxy/load balancer IP, not the real client IP
- The `x-forwarded-for` header contains the actual client IP (set by the proxy)

This is a common scenario in any deployed environment where traffic passes through infrastructure before reaching your server. The `remoteAddress` method does not account for forwarded headers.

## Running the Server

```sh
pnpm tsx src/Program.ts
```

The server starts on port 3000.

## Testing Locally

```sh
curl http://localhost:3000/ip
```

## Reproducing Locally with a Tunnel

To easily reproduce this issue locally without deploying to a remote server, use a local tunnel:

1. Expose the server publicly using a tunnel (e.g., ngrok):

```sh
ngrok http 3000
```

2. Hit the public URL from your browser or another device:

```sh
curl https://your-tunnel-url.ngrok.io/ip
```

3. Check the server logs. You'll see:
   - `remoteAddress`: Shows tunnel IP (e.g., `127.0.0.1 or ::1`)
   - `x-forwarded-for` header: Shows actual client IP

## Expected vs Actual

| Field             | Expected                                    | Actual          |
| ----------------- | ------------------------------------------- | --------------- |
| `remoteAddress`   | Real client IP or respect `x-forwarded-for` | Tunnel/proxy IP |
| `x-forwarded-for` | Client IP                                   | Client IP       |

## Files

- `src/Api.ts` - HTTP API definition with `/ip` endpoint
- `src/ApiLive.ts` - Handler that logs `remoteAddress` and headers
- `src/Program.ts` - Server bootstrap
