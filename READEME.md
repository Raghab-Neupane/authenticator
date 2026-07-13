# Auth Route Guardian

A lightweight authentication manager that automatically handles access token validation, refresh token rotation, session expiration, and route protection.

## Features

* Automatic access token refresh
* Global request and response interception
* Session invalidation handling
* Automatic logout on expired or revoked sessions
* Route protection
* Retry failed requests after token refresh
* Framework agnostic
* Zero boilerplate setup

## Why?

Most applications repeatedly implement the same authentication logic:

* Check if the access token is expired
* Refresh the token
* Retry the failed requestso let
* Handle invalid refresh tokens
* Redirect users to login
* Protect private routes

Auth Route Guardian centralizes all authentication behavior into a single configuration.

## Installation

```bash
npm install auth-route-guardian
```

## Quick Start

```javascript
import { createAuthManager } from "auth-route-guardian";

createAuthManager({
  axios,
  router,
  getAccessToken: () => localStorage.getItem("access_token"),
  getRefreshToken: () => localStorage.getItem("refresh_token"),
  setAccessToken: (token) =>
    localStorage.setItem("access_token", token),
  logout: () => {
    localStorage.clear();
  },
});
```

## How It Works

```text
Request
   │
   ▼
Access Token Valid?
   │
 ┌─┴─┐
 │Yes│
 └─┬─┘
   │
 Proceed
   │
   ▼
 Success

If Invalid:

Request
   │
   ▼
401 Unauthorized
   │
   ▼
Refresh Token
   │
 ┌─┴─┐
 │Yes│
 └─┬─┘
   │
Generate New Access Token
   │
Retry Original Request

If Refresh Fails:

Clear Session
   │
   ▼
Logout User
   │
   ▼
Redirect To Login
```

## Password Reset Support

When a user's password is changed, existing sessions are commonly invalidated on the backend.

Auth Route Guardian automatically detects invalidated tokens and performs:

* Session cleanup
* Token removal
* Logout
* Redirect to login

No additional frontend code is required.

## Example Backend Flow

```text
Password Reset
      │
      ▼
Token Version Incremented
      │
      ▼
All Existing Tokens Invalid
      │
      ▼
Next Request Returns 401
      │
      ▼
Auth Route Guardian Handles Logout
```

## Configuration

```javascript
createAuthManager({
  axios,
  router,
  loginRoute: "/login",
  autoRefresh: true,
  retryRequests: true,
  logoutOnRefreshFailure: true,
});
```

## Roadmap

* React support
* Vue support
* Nuxt module
* Next.js integration
* Token rotation support
* Refresh queue management
* WebSocket session recovery
* Multi-tab synchronization

## License

MIT
