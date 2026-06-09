# PROJECT_CHANGELOG.md — Sherin Jumkas
**Session Date:** June 9, 2026  
**Status:** COMPLETE

---

## ROOT CAUSE — Authentication Bug

**Problem:** Users were logged out when navigating to `collections.html` or `design-studio.html`.

**Root Cause:** Both pages had completely isolated auth systems:
- `let currentUser = null` declared as a local JS variable
- Neither page loaded `auth.js`
- Duplicate `loginAs()`, `logoutUser()`, `updateUIForUser()` functions that wrote to local memory only
- On page load, `currentUser` was always `null` regardless of localStorage state

**Fix Applied:**
- Added `<script src="auth.js"></script>` to both pages
- Removed all duplicate `loginAs`, `logoutUser`, `updateUIForUser` functions
- Replaced with calls to shared `buildNavbar()` from `auth.js`
- Auth state now persists via `localStorage` key `sj_user` across all pages and browser restarts

---

## Modified Files

| File | Changes |
|------|---------|
| `auth.js` | Added async SHA-256 admin account seeding (`seedAdminAccounts`), `verifyAdminLogin()`, `addAuditLog()`, `getAuditLogs()`, removed emojis from toast messages |
| `collections.html` | **AUTH FIX** — Added `auth.js` include, removed duplicate auth block, uses `buildNavbar('collections')`, user-specific cart/fav persistence, password toggles on auth modal |
| `design-studio.html` | **AUTH FIX** — Added `auth.js` include, removed `let currentUser = null` and all duplicate auth functions, proper `doLogin`/`doRegister` using `getUsers()`/`saveUsers()`, password toggle, `loadSavedDesigns()` |
| `admin.html` | New async `tryLogin()` using `verifyAdminLogin()`, Admin Accounts panel (`panel-admins`), Audit Logs panel (`panel-audit`), `renderAdmins()`, `renderAuditLogs()`, `toggleAdminStatus()`, password eye toggle on login gate, emoji removal |
| `index.html` | Password eye toggles on login / buyer register / seller register / admin modal, `togglePw()` function, async `doAdminCredLogin()` using `verifyAdminLogin()`, emoji removal |
| `seller.html` | Password eye toggle on login input, `togglePw()` function, emoji removal |

## Created Files

| File | Purpose |
|------|---------|
| `PROJECT_CHANGELOG.md` | This file — tracks all changes |

---

## Authentication Changes

- **Admin accounts** stored as SHA-256 hashed passwords in `localStorage` key `sj_admins`
- Seeded automatically on first load via `seedAdminAccounts()` (async, runs once)
- Login validated via `verifyAdminLogin(username, password)` — returns admin object or `null`
- Last-login timestamp updated on each successful admin login
- `addAuditLog()` called on admin login and logout

### Admin Credentials (SHA-256 hashed in storage)

| Username | Password | Role |
|----------|----------|------|
| ZyvOne | 2026 | SUPER_ADMIN |
| Kamaleshwaran P | RCB2026 | ADMIN |
| Nirupathunga M | Nirupa15 | ADMIN |
| Krishnakanth J | KK29 | ADMIN |
| Sibi | GF1 | ADMIN |

---

## Admin Dashboard Changes

- Added **Admin Accounts** panel (`panel-admins`) with full table, search, enable/disable
- Added **Audit Logs** panel (`panel-audit`) with table, search by text and module filter
- Added sidebar items for both panels
- `panelTitles` updated with `admins` and `audit` entries
- `renderAll()` now calls `renderAdmins()` and `renderAuditLogs()`
- `initAdmin()` now accepts `role` param and updates `sb-urole` element
- `checkAutoLogin()` passes `adminRole` to `initAdmin()`

---

## UI Changes

### Password Visibility Toggles Added To:
- `index.html` — Login, Buyer Register, Seller Register, Admin Credential Modal
- `collections.html` — Auth modal login password
- `design-studio.html` — Auth modal login password
- `seller.html` — Seller login input
- `admin.html` — Admin login gate password

### Emojis Removed:
- All files: 0 emojis remaining (verified)
- Replaced with text or Lucide/Font Awesome icons where applicable

---

## Validation Results

| Check | Result |
|-------|--------|
| auth.js loaded on all pages | PASS |
| No isolated `currentUser` variables | PASS |
| No duplicate `loginAs` functions | PASS |
| No emojis in any file | PASS |
| Password toggles on all forms | PASS |
| Admin accounts seeded with hashed passwords | PASS |
| Admin Management panel | PASS |
| Audit Logs panel | PASS |
| Cart/Wishlist user-specific persistence | PASS |
| Design save/load per user | PASS |

---

## Session Auth Flow (After Fix)

1. User registers on `index.html` → saved to `sj_users` in localStorage
2. `loginAs(name, role)` called → saves to `sj_user` in localStorage
3. User navigates to `collections.html` → page loads `auth.js` → `buildNavbar()` calls `getUser()` → reads `sj_user` → user is still logged in
4. User navigates to `design-studio.html` → same process → user still logged in
5. Browser refresh on any page → `DOMContentLoaded` fires → `buildNavbar()` → `getUser()` → restored
6. Browser restart → localStorage persists → user still logged in on next visit
