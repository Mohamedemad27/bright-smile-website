I now have a thorough understanding of both the Flutter blueprint and the current React scaffold. Here is the comprehensive implementation plan.

---

# BRIGHT SMILE (SMILIX) -- React Web Migration: Complete Implementation Plan

## Overview

This plan migrates the Flutter "Smilix" dental care app to a React web application. The target is pixel-level feature parity: identical design system, identical API calls, identical business logic, with web-appropriate adaptations (responsive layouts, localStorage-based storage, browser Notifications API).

The existing scaffold at `/Users/mohamedali/Projects/University/Graduation Project/Bright-Smile-Website/` is a blank Vite + React 19 + TypeScript project. The Vite proxy is already configured to forward `/api` to `http://localhost:8000`. Dockerfile and nginx.conf are in place.

---

## TECH STACK DECISIONS

| Concern | Choice | Why |
|---|---|---|
| **Build tool** | Vite 7 (already scaffolded) | Already configured; fast HMR, proxy in place |
| **UI framework** | React 19 + TypeScript | Already scaffolded |
| **Styling** | Tailwind CSS 4 + CSS Modules for component isolation | Tailwind gives utility-first speed for the design system; CSS Modules for glassmorphism and complex animations that need `backdrop-filter` |
| **State management** | Zustand 5 | Lightweight, supports slices (maps to BLoC singletons), no boilerplate, perfect for the global Auth store + Favorites store + per-feature stores pattern |
| **Server/async state** | TanStack Query 5 (React Query) | Handles caching, retries, stale-while-revalidate for all GET endpoints; replaces the manual loading/loaded/error pattern in every BLoC |
| **Routing** | React Router 7 (latest) | Nested layouts, loaders, auth guards via `createBrowserRouter` |
| **HTTP client** | Axios 1.x | Interceptors for token injection + 401 refresh (mirrors Dio + TokenInterceptor) |
| **Forms** | React Hook Form 7 + Zod | RHF for performant forms, Zod for schema validation (replaces formz) |
| **i18n** | react-i18next + i18next | Industry standard; supports JSON resource files, RTL detection, lazy-loaded namespaces |
| **Google OAuth** | `@react-oauth/google` | Official wrapper for Google Identity Services (web SDK) |
| **QR Code** | `qrcode.react` | Renders QR codes for 2FA setup (replaces qr_flutter) |
| **Date/time** | `date-fns` | Lightweight date formatting and manipulation |
| **Icons** | Lucide React | Clean icon set; matches the Flutter icon style |
| **Toasts/snackbars** | Sonner | Minimal toast library for success/error feedback |
| **Dark mode** | Tailwind `dark:` variant + Zustand settings store | CSS-class-based dark mode, persisted to localStorage |

---

## PROJECT FOLDER STRUCTURE

```
src/
├── main.tsx                              # Entry point, providers setup
├── App.tsx                               # Router outlet
├── index.css                             # Tailwind directives, CSS custom properties
│
├── config/
│   ├── routes/
│   │   ├── router.tsx                    # createBrowserRouter with all routes
│   │   ├── auth-guard.tsx                # ProtectedRoute wrapper
│   │   └── guest-guard.tsx               # GuestRoute (redirect authed users)
│   ├── theme/
│   │   ├── colors.ts                     # All color tokens (light + dark)
│   │   ├── typography.ts                 # Font size/weight tokens
│   │   ├── shadows.ts                    # Box shadow tokens
│   │   └── tailwind-preset.ts            # Tailwind theme extension config
│   └── i18n/
│       ├── i18n.ts                       # i18next init
│       ├── en.json                       # English translations
│       └── ar.json                       # Arabic translations
│
├── core/
│   ├── api/
│   │   ├── api-client.ts                 # Axios instance with base config
│   │   ├── token-interceptor.ts          # Request interceptor (attach token)
│   │   ├── refresh-interceptor.ts        # Response interceptor (401 → refresh)
│   │   └── endpoints.ts                  # All API endpoint constants
│   ├── storage/
│   │   └── storage-service.ts            # localStorage wrapper (tokens, settings)
│   ├── errors/
│   │   ├── api-error.ts                  # Typed error classes (ServerError, NetworkError, etc.)
│   │   └── error-handler.ts              # Global error parser
│   ├── types/
│   │   └── index.ts                      # Shared TS types (Result<T>, ApiResponse, etc.)
│   └── hooks/
│       ├── use-auth.ts                   # Convenience hook for auth store
│       ├── use-settings.ts               # Convenience hook for settings store
│       └── use-direction.ts              # RTL/LTR helper
│
├── stores/
│   ├── auth-store.ts                     # Zustand: user, tokens, login/logout/check
│   ├── favorites-store.ts                # Zustand: favoriteIds, toggle, optimistic update
│   └── settings-store.ts                 # Zustand: darkMode, locale, persist to localStorage
│
├── features/
│   ├── auth/
│   │   ├── types/                        # User, AuthTokens, LoginResult interfaces
│   │   │   └── index.ts
│   │   ├── api/                          # Auth API functions (login, register, etc.)
│   │   │   └── auth-api.ts
│   │   ├── hooks/                        # useLogin, useRegister, useVerifyOtp mutations
│   │   │   └── index.ts
│   │   └── pages/
│   │       ├── LoginPage.tsx
│   │       ├── RegisterPage.tsx
│   │       ├── OtpVerificationPage.tsx
│   │       └── TwoFactorPage.tsx
│   │
│   ├── home/
│   │   ├── pages/
│   │   │   └── HomePage.tsx
│   │   └── components/
│   │       ├── HomeHeader.tsx
│   │       ├── HeroCard.tsx
│   │       ├── DailyTipCard.tsx
│   │       ├── ChatbotCard.tsx
│   │       ├── UpcomingAppointment.tsx
│   │       └── TopDoctors.tsx
│   │
│   ├── doctors/
│   │   ├── types/
│   │   │   └── index.ts                  # Doctor, DoctorDetail, DoctorReview, etc.
│   │   ├── api/
│   │   │   └── doctors-api.ts
│   │   ├── hooks/
│   │   │   └── index.ts                  # useTopDoctors, useDoctorDetail queries
│   │   └── pages/
│   │       └── DoctorDetailPage.tsx
│   │
│   ├── services/
│   │   ├── types/
│   │   │   └── index.ts                  # ServiceCategory, ServiceDoctor
│   │   ├── api/
│   │   │   └── services-api.ts
│   │   ├── hooks/
│   │   │   └── index.ts                  # useCategories, useDoctors queries
│   │   └── pages/
│   │       └── ServicesPage.tsx
│   │
│   ├── appointments/
│   │   ├── types/
│   │   │   └── index.ts                  # Appointment, AppointmentService
│   │   ├── api/
│   │   │   └── appointments-api.ts
│   │   ├── hooks/
│   │   │   └── index.ts                  # useAppointments, useBookAppointment, etc.
│   │   └── pages/
│   │       ├── AppointmentsListPage.tsx
│   │       ├── HistoryPage.tsx
│   │       └── BookingPage.tsx
│   │
│   ├── favorites/
│   │   ├── api/
│   │   │   └── favorites-api.ts
│   │   ├── hooks/
│   │   │   └── index.ts
│   │   └── pages/
│   │       └── FavoritesPage.tsx
│   │
│   ├── medical-history/
│   │   ├── types/
│   │   │   └── index.ts
│   │   ├── api/
│   │   │   └── medical-history-api.ts
│   │   ├── hooks/
│   │   │   └── index.ts
│   │   └── pages/
│   │       └── RecordsPage.tsx
│   │
│   ├── security/
│   │   ├── api/
│   │   │   └── security-api.ts
│   │   ├── hooks/
│   │   │   └── index.ts
│   │   └── pages/
│   │       ├── SecurityPage.tsx
│   │       ├── ChangePasswordPage.tsx
│   │       ├── ResetPasswordPage.tsx
│   │       ├── TwoFactorSettingsPage.tsx
│   │       └── TwoFactorSetupPage.tsx
│   │
│   ├── profile/
│   │   ├── api/
│   │   │   └── profile-api.ts
│   │   ├── hooks/
│   │   │   └── index.ts
│   │   ├── pages/
│   │   │   ├── ProfilePage.tsx
│   │   │   └── PersonalInfoPage.tsx
│   │   └── components/
│   │       ├── ProfileCard.tsx
│   │       ├── MenuGroup.tsx
│   │       └── QuickActionButtons.tsx
│   │
│   ├── ai-scan/
│   │   └── pages/
│   │       └── AiScanPage.tsx
│   │   └── components/
│   │       ├── ScanCard.tsx
│   │       └── HowItWorks.tsx
│   │
│   ├── tips/
│   │   ├── types/
│   │   │   └── index.ts
│   │   ├── api/
│   │   │   └── tips-api.ts
│   │   └── hooks/
│   │       └── index.ts
│   │
│   ├── chatbot/
│   │   ├── api/
│   │   │   └── chatbot-api.ts
│   │   └── pages/
│   │       └── ChatbotPage.tsx
│   │
│   └── notifications/
│       ├── types/
│       │   └── index.ts
│       ├── api/
│       │   └── notifications-api.ts
│       ├── hooks/
│       │   └── index.ts
│       └── pages/
│           └── NotificationsPage.tsx
│
├── shared/
│   ├── components/
│   │   ├── GlassCard.tsx                 # Glassmorphism card (backdrop-blur)
│   │   ├── GradientIconCircle.tsx
│   │   ├── SectionTitle.tsx
│   │   ├── SmilixLogo.tsx                # SVG/CSS logo with bezier smile
│   │   ├── PulseDot.tsx                  # CSS keyframe animation
│   │   ├── LoadingSpinner.tsx
│   │   ├── ErrorDisplay.tsx
│   │   └── EmptyState.tsx
│   ├── layouts/
│   │   ├── MainLayout.tsx                # Sidebar nav (desktop) / bottom nav (mobile)
│   │   ├── AuthLayout.tsx                # Layout for login/register pages
│   │   ├── Sidebar.tsx
│   │   └── BottomNav.tsx
│   └── ui/                              # Primitive UI components
│       ├── Button.tsx
│       ├── Input.tsx
│       ├── Checkbox.tsx
│       ├── Select.tsx
│       ├── Modal.tsx
│       ├── DatePicker.tsx
│       ├── Badge.tsx
│       ├── Card.tsx
│       ├── Tabs.tsx
│       └── StarRating.tsx
│
└── assets/
    ├── images/
    └── icons/
```

---

## PHASED IMPLEMENTATION PLAN

### PHASE 0: Project Foundation (Days 1-2)

**Deliverables:** Build tooling, Tailwind, design tokens, base providers, path aliases.

**Step 0.1 -- Install dependencies**

```
npm install zustand @tanstack/react-query axios react-router react-hook-form
npm install zod @hookform/resolvers react-i18next i18next
npm install @react-oauth/google qrcode.react date-fns lucide-react sonner
npm install -D tailwindcss @tailwindcss/vite postcss
```

**Step 0.2 -- Configure Tailwind CSS 4**

- Add `@tailwindcss/vite` plugin to `vite.config.ts`
- Replace `index.css` with Tailwind directives (`@import "tailwindcss"`)
- Add a `@theme` block in `index.css` defining all CSS custom properties for colors, fonts, shadows from the design system (see Phase 1)
- Enable dark mode via `class` strategy (controlled by Zustand settings store which toggles `.dark` on `<html>`)

**Step 0.3 -- Configure path aliases**

Update `tsconfig.app.json`:
```json
"paths": {
  "@/*": ["./src/*"]
}
```
Update `vite.config.ts` with `resolve.alias`.

**Step 0.4 -- Set up i18next**

Create `src/config/i18n/i18n.ts` initializing i18next with:
- `en.json` and `ar.json` resource files
- Language detection from localStorage
- `dir` attribute set on `<html>` element (`ltr` or `rtl`)

**Step 0.5 -- Set up providers in `main.tsx`**

Wire up: `<QueryClientProvider>`, `<GoogleOAuthProvider>`, `<RouterProvider>`, `<Toaster>`, and initialize i18n. Call `useSettingsStore.getState().hydrate()` before render to load persisted dark mode + locale from localStorage.

---

### PHASE 1: Design System (Days 2-3)

**Deliverables:** All color tokens, typography, shadows, dark mode, shared UI primitives.

**Step 1.1 -- Color tokens (`src/config/theme/colors.ts` + CSS custom properties)**

Define all colors from the blueprint as CSS custom properties inside the `@theme` block in `index.css`. This includes:

```
--color-primary: #2768B3
--color-primary-50: #EEF5FB
--color-primary-100: #D6E7F7
... (all primary scale)
--color-accent: #1E6EF1
--color-success: #10B981
--color-warning: #F59E0B
--color-danger: #EF4444
--color-rose: #F43F5E
--color-background: #F7F9FC
--color-surface: #FFFFFF
--color-border: #E2E8F0
--color-muted: #F1F5F9
--color-muted-foreground: #6B7B8D
--color-gray-50 through --color-gray-500
```

Dark mode overrides inside `.dark` class:
```
--color-background: #12121F
--color-surface: #1C1C2E
--color-border: #2E2E45
--color-text-primary: #FFFFFF
--color-text-secondary: #9EA3B5
```

**Step 1.2 -- Typography**

Import Google Fonts (Space Grotesk + Inter) via `index.html` `<link>` tags or `@font-face` in CSS.

Define Tailwind extensions for:
- `font-heading` = Space Grotesk
- `font-body` = Inter
- Typography utility classes: `text-h1` (28px/700), `text-h2` (24px/600), `text-h3` (20px/700), `text-h4` (18px/600), `text-body-lg` (16px/400), `text-body-md` (14px/400), `text-body-sm` (12px/400), `text-label-lg` (16px/600), `text-label-md` (14px/500), `text-label-sm` (12px/500), `text-micro` (11px/500)

**Step 1.3 -- Shadows**

Define as Tailwind theme extensions:
- `shadow-xs`: `0 1px 2px rgba(0,0,0,0.05)`
- `shadow-card`: `0 8px 32px rgba(39,104,179,0.08)`
- `shadow-glass`: `0 18px 50px rgba(11,15,23,0.10)`
- `shadow-hover`: `0 12px 40px rgba(39,104,179,0.15)`
- `shadow-button`: `0 8px 24px rgba(39,104,179,0.35)`

**Step 1.4 -- Gradients**

Define CSS utility classes:
- `.bg-gradient-primary`: linear-gradient(top-left to bottom-right, primary, accent)
- `.bg-gradient-hero-overlay`: linear-gradient(bottom-left to top-right, rgba(39,104,179,0.90), rgba(39,104,179,0.40))
- `.bg-gradient-dark-overlay`: linear-gradient(bottom to top, rgba(11,15,23,0.80), rgba(11,15,23,0.40))

**Step 1.5 -- Shared UI primitives**

Build the following reusable components:

- **Button**: Primary (gradient bg + shadow-button), Secondary (outline), Danger. Height 52px, border-radius 12px. Loading spinner state.
- **Input**: Border-radius 16px, dark mode fill `#1C1C2E`. Support for `type="password"` toggle (eye icon), error message display, RTL support.
- **Checkbox**: Styled checkbox with primary color when checked.
- **Select**: Styled dropdown.
- **Modal/Dialog**: Centered overlay with `backdrop-blur` and `CardColor` background.
- **Badge**: Status badges (pending=yellow, confirmed=blue, completed=green, cancelled=red).
- **Card**: Border-radius 16px, `shadow-card`, dark mode surface color.
- **Tabs**: Horizontal tab bar with active indicator.
- **StarRating**: Clickable 1-5 star component for reviews.
- **DatePicker**: Native `<input type="date">` styled to match, or a lightweight calendar component.
- **GlassCard**: `backdrop-filter: blur(12px)`, semi-transparent background (`rgba(255,255,255,0.85)` light / `rgba(28,28,46,0.85)` dark), subtle border.
- **GradientIconCircle**: Circular element with gradient background and centered icon.
- **SectionTitle**: Uppercase, letter-spaced, `text-label-sm` or `text-micro`, primary color.
- **PulseDot**: CSS `@keyframes` scale animation, primary color dot.
- **SmilixLogo**: SVG-based "smilix" text in Comfortaa font with a quadratic bezier smile curve underneath. Configurable size and color.
- **LoadingSpinner, ErrorDisplay, EmptyState**: Common state display components.

---

### PHASE 2: Core Infrastructure (Days 3-5)

**Deliverables:** API client with interceptors, storage service, Zustand stores, routing skeleton with auth guards.

**Step 2.1 -- Storage service (`core/storage/storage-service.ts`)**

A thin wrapper around `localStorage`:

```typescript
const StorageKeys = {
  ACCESS_TOKEN: 'access_token',
  REFRESH_TOKEN: 'refresh_token',
  USER_TYPE: 'user_type',
  USER_ID: 'user_id',
  DARK_MODE: 'dark_mode',
  LOCALE: 'locale',
} as const;

export const storageService = {
  getAccessToken: () => localStorage.getItem(StorageKeys.ACCESS_TOKEN),
  saveAccessToken: (token: string) => localStorage.setItem(StorageKeys.ACCESS_TOKEN, token),
  getRefreshToken: () => localStorage.getItem(StorageKeys.REFRESH_TOKEN),
  saveRefreshToken: (token: string) => localStorage.setItem(StorageKeys.REFRESH_TOKEN, token),
  saveTokens: (access: string, refresh: string) => { ... },
  hasTokens: () => !!localStorage.getItem(StorageKeys.ACCESS_TOKEN),
  clearTokens: () => { ... },
  clearAll: () => localStorage.clear(),
  // Dark mode + locale helpers
};
```

Web-specific note: `localStorage` is not "secure" like Keychain/Keystore. For a production app with high security requirements, consider httpOnly cookies set by the backend. For this migration, `localStorage` matches the functional behavior.

**Step 2.2 -- API client (`core/api/api-client.ts`)**

```typescript
const apiClient = axios.create({
  baseURL: '/api',  // Vite proxy handles forwarding to localhost:8000
  timeout: 30000,
  headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
});
```

**Step 2.3 -- Token interceptor (`core/api/token-interceptor.ts`)**

Request interceptor:
- Read access token from `storageService.getAccessToken()`
- If present, set `Authorization: Bearer {token}` header

**Step 2.4 -- Refresh interceptor (`core/api/refresh-interceptor.ts`)**

Response error interceptor:
- On 401 response:
  1. Read refresh token from storage
  2. Call `POST /users/token/refresh/` with `{ refresh }` (using a plain axios instance without interceptors to avoid infinite loop)
  3. On success: save new access token, retry original request
  4. On failure: clear all tokens, redirect to `/login` via `window.location` or router

Include a mutex/queue to prevent multiple simultaneous refresh attempts.

**Step 2.5 -- API endpoints constants (`core/api/endpoints.ts`)**

Define all endpoint paths as string constants matching the blueprint's complete API reference. Group by domain: AUTH, DOCTORS, CATEGORIES, TIPS, APPOINTMENTS, FAVORITES, MEDICAL_HISTORY, NOTIFICATIONS, CHATBOT, PROFILE.

**Step 2.6 -- Error types (`core/errors/api-error.ts`)**

```typescript
class ApiError extends Error {
  statusCode?: number;
  fieldErrors?: Record<string, string[]>;
  constructor(message: string, statusCode?: number, fieldErrors?: Record<string, string[]>) { ... }
}

class NetworkError extends Error { ... }
class UnauthorizedError extends ApiError { ... }
class TwoFactorRequiredError extends ApiError {
  tempToken: string;
}
```

Error parser function: extracts `detail`, `message`, `error`, or field-level errors from response body, matching the backend's error format.

**Step 2.7 -- Auth store (`stores/auth-store.ts`)**

Zustand store mirroring AuthBloc:

```typescript
interface AuthStore {
  status: 'initial' | 'loading' | 'authenticated' | 'unauthenticated' | 'requires2fa' | 'registered' | 'otpSent' | 'error';
  user: User | null;
  tempToken: string | null;
  errorMessage: string | null;
  fieldErrors: Record<string, string[]> | null;
  registeredEmail: string | null;

  checkAuth: () => Promise<void>;          // Check tokens, fetch profile
  login: (email: string, password: string) => Promise<void>;
  login2fa: (tempToken: string, code: string) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  verifyOtp: (email: string, otp: string) => Promise<void>;
  requestOtp: (email: string) => Promise<void>;
  loginWithGoogle: (idToken: string) => Promise<void>;
  logout: () => Promise<void>;
  clearError: () => void;
}
```

**Step 2.8 -- Favorites store (`stores/favorites-store.ts`)**

```typescript
interface FavoritesStore {
  favoriteIds: Set<string>;
  favoriteDoctors: Doctor[];
  status: 'initial' | 'loading' | 'loaded' | 'error';

  fetchIds: () => Promise<void>;
  fetchFavorites: () => Promise<void>;
  toggle: (doctorId: string) => Promise<void>;  // Optimistic update
  isFavorite: (doctorId: string) => boolean;
}
```

Toggle implements optimistic UI: immediately flip the Set membership, call the API, revert on failure.

**Step 2.9 -- Settings store (`stores/settings-store.ts`)**

```typescript
interface SettingsStore {
  darkMode: boolean;
  locale: 'en' | 'ar';
  toggleDarkMode: (value: boolean) => void;
  setLocale: (locale: 'en' | 'ar') => void;
  hydrate: () => void;  // Read from localStorage on app start
}
```

When `darkMode` changes: toggle `.dark` class on `document.documentElement`.
When `locale` changes: call `i18next.changeLanguage()`, set `dir` attribute on `<html>`.

**Step 2.10 -- Router setup (`config/routes/router.tsx`)**

```typescript
const router = createBrowserRouter([
  // Guest routes (redirect to /home if authenticated)
  {
    element: <GuestGuard />,
    children: [
      { path: '/login', element: <LoginPage /> },
      { path: '/register', element: <RegisterPage /> },
      { path: '/otp-verification', element: <OtpVerificationPage /> },
      { path: '/2fa', element: <TwoFactorPage /> },
    ],
  },
  // Protected routes (redirect to /login if unauthenticated)
  {
    element: <AuthGuard />,
    children: [
      {
        element: <MainLayout />,  // Sidebar + bottom nav shell
        children: [
          { path: '/home', element: <HomePage /> },           // Tab 1
          { path: '/ai-scan', element: <AiScanPage /> },      // Tab 2
          { path: '/services', element: <ServicesPage /> },    // Tab 3
          { path: '/profile', element: <ProfilePage /> },      // Tab 4
        ],
      },
      { path: '/doctor/:id', element: <DoctorDetailPage /> },
      { path: '/appointments', element: <AppointmentsListPage /> },
      { path: '/history', element: <HistoryPage /> },
      { path: '/booking', element: <BookingPage /> },
      { path: '/chatbot', element: <ChatbotPage /> },
      { path: '/notifications', element: <NotificationsPage /> },
      { path: '/personal-info', element: <PersonalInfoPage /> },
      { path: '/records', element: <RecordsPage /> },
      { path: '/favorites', element: <FavoritesPage /> },
      { path: '/security', element: <SecurityPage /> },
      { path: '/change-password', element: <ChangePasswordPage /> },
      { path: '/reset-password', element: <ResetPasswordPage /> },
      { path: '/two-factor-settings', element: <TwoFactorSettingsPage /> },
      { path: '/two-factor-setup', element: <TwoFactorSetupPage /> },
    ],
  },
  // Root redirect
  { path: '/', element: <Navigate to="/home" replace /> },
  { path: '*', element: <Navigate to="/home" replace /> },
]);
```

**AuthGuard component:** Checks `useAuthStore().status`. If `unauthenticated`, redirect to `/login`. If `initial`, call `checkAuth()` and show a loading spinner while resolving.

**GuestGuard component:** If `authenticated`, redirect to `/home`.

---

### PHASE 3: Authentication Feature (Days 5-8)

**Deliverables:** Login, Register, OTP Verification, 2FA, Google OAuth pages -- fully functional.

**Step 3.1 -- Auth types (`features/auth/types/index.ts`)**

```typescript
interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  userType: 'patient' | 'doctor';
  isActive: boolean;
  isVerified: boolean;
  is2faEnabled: boolean;
  authProvider: 'email' | 'google';
}

interface AuthTokens { access: string; refresh: string; }

interface LoginResult {
  user?: User;
  tokens?: AuthTokens;
  requires2fa: boolean;
  tempToken?: string;
}

interface RegisterData {
  email: string;
  password: string;
  password_confirm: string;
  first_name: string;
  last_name: string;
  date_of_birth: string;
  phone_number: string;
  medical_history: MedicalHistoryFlags;
}
```

**Step 3.2 -- Auth API functions (`features/auth/api/auth-api.ts`)**

Implement all auth endpoint calls using `apiClient`:
- `login(email, password)` -- POST `/users/login/`
- `login2fa(tempToken, code)` -- POST `/users/login/2fa/`
- `registerPatient(data)` -- POST `/users/register/patient/`
- `verifyOtp(email, otp)` -- POST `/users/verify/verify-otp/`
- `requestOtp(email)` -- POST `/users/verify/request-otp/`
- `logout(refreshToken)` -- POST `/users/logout/`
- `getProfile()` -- GET `/profile/`
- `googleLogin(idToken)` -- POST `/users/auth/google/patient/`

Each function parses the response and converts to typed results. Errors throw typed `ApiError` instances.

**Step 3.3 -- LoginPage**

- Two-column layout on desktop, single column on mobile
- Left panel: Smilix logo/branding graphic (web adaptation of splash)
- Right panel:
  - Email input (React Hook Form + Zod: `z.string().email()`)
  - Password input (with show/hide toggle)
  - "Remember me" checkbox (UI only; could persist to localStorage later)
  - Login button (disabled while loading, shows spinner)
  - "Forgot password?" link to `/reset-password`
  - "Don't have an account? Register" link to `/register`
  - Google Sign-In button (using `@react-oauth/google` `GoogleLogin` component)
  - Error display: toast on failure using Sonner, field errors inline

- On submit: call `useAuthStore().login(email, password)`
- Listen for status changes:
  - `requires2fa` -> navigate to `/2fa` passing `tempToken` via location state
  - `authenticated` -> navigate to `/home`
  - `error` -> show error toast

**Step 3.4 -- RegisterPage**

- Form fields (React Hook Form + Zod schema):
  - First name, Last name (side by side)
  - Email
  - Password, Confirm password (with show/hide)
  - Phone number
  - Date of birth (date picker, format YYYY-MM-DD)
  - Medical history checkboxes (9 items): diabetes, heart_disease, blood_pressure, allergies, bleeding_disorders, asthma, pregnancy, smoking, previous_dental_surgery
  - Medical notes textarea
- Submit calls `useAuthStore().register(data)`
- On `registered` status: navigate to `/otp-verification` with `email` in location state
- Show field-level validation errors from backend alongside Zod client validation

**Step 3.5 -- OtpVerificationPage**

- Receives `email` from location state (redirect to `/register` if missing)
- 6-digit OTP input (individual character boxes or a single input)
- "Resend OTP" button with 60-second countdown timer
- On submit: `verifyOtp(email, otp)`
- On success (`authenticated`): navigate to `/home`

**Step 3.6 -- TwoFactorPage**

- Receives `tempToken` from location state (redirect to `/login` if missing)
- 6-digit TOTP code input
- Submit calls `login2fa(tempToken, code)`
- On success: navigate to `/home`

**Step 3.7 -- Google OAuth integration**

- Use `@react-oauth/google` `GoogleOAuthProvider` wrapping the app
- On `LoginPage` and `RegisterPage`: render `GoogleLogin` button
- On success callback: extract `credential` (ID token), call `useAuthStore().loginWithGoogle(idToken)`
- Backend handles create-or-login logic

---

### PHASE 4: Main Shell & Home Feature (Days 8-10)

**Deliverables:** MainLayout with responsive navigation, HomePage with all sections.

**Step 4.1 -- MainLayout**

Web adaptation of the Flutter `MainShell` bottom tab bar:

- **Desktop (>= 1024px)**: Left sidebar navigation with:
  - Smilix logo at top
  - Nav items: Home, AI Scan, Services, Profile (with icons, active highlight)
  - User avatar + name at bottom
  - Collapse/expand option

- **Tablet (768-1023px)**: Condensed sidebar (icons only, expandable on hover)

- **Mobile (< 768px)**: Bottom navigation bar with 4 tabs matching Flutter:
  1. Home (house icon)
  2. AI Scan (scan icon)
  3. Services (grid icon)
  4. Profile (user icon)

Use `<Outlet />` for content area. Active tab state from current route path.

**Step 4.2 -- HomePage**

On mount, trigger:
- Fetch daily tip (TanStack Query: `useQuery({ queryKey: ['dailyTip'], queryFn: () => tipsApi.getDailyTip() })`)
- Fetch top doctors (`useQuery({ queryKey: ['topDoctors'], ... })`)
- Fetch upcoming appointment (`useQuery({ queryKey: ['upcomingAppointment'], ... })`)
- Fetch favorite IDs if not already loaded

Layout (scrollable, responsive grid on desktop):

1. **HomeHeader**: "Hi {firstName}!" greeting + current date (formatted via date-fns with i18n locale)
2. **HeroCard**: Gradient card with "Get Your Smile Checked" text + CTA button, tooth/smile illustration
3. **DailyTipCard**: Card showing daily health tip title + content. Loading skeleton while fetching. Fallback text on error.
4. **ChatbotCard**: Gradient card with bot icon, "Ask our AI Assistant" text, click navigates to `/chatbot`
5. **UpcomingAppointment**: If no upcoming appointment, show empty state "Book your first appointment" with CTA. If present, show card with doctor info, date, time, status badge, action buttons (View, Cancel)
6. **TopDoctors**: Horizontal scrollable card row. Each card: doctor image (or placeholder avatar), name, rating (stars). Click navigates to `/doctor/{id}`

**Step 4.3 -- Tips API + hook**

```typescript
// features/tips/api/tips-api.ts
export const tipsApi = {
  getDailyTip: async (): Promise<HealthTip> => {
    const { data } = await apiClient.get('/tips/daily/');
    return data;
  },
};

// features/tips/hooks/index.ts
export const useDailyTip = () =>
  useQuery({ queryKey: ['dailyTip'], queryFn: tipsApi.getDailyTip });
```

---

### PHASE 5: Doctors Feature (Days 10-12)

**Deliverables:** Top doctors section (already partially done in Phase 4), DoctorDetailPage with booking.

**Step 5.1 -- Doctors API + hooks**

```typescript
export const doctorsApi = {
  getTopDoctors: () => apiClient.get('/doctors/top/').then(r => r.data),
  getDoctorDetail: (id: string) => apiClient.get(`/doctors/${id}/`).then(r => r.data),
  getDoctors: (params?: { category?: string }) => apiClient.get('/doctors/', { params }).then(r => r.data),
};

export const useTopDoctors = () => useQuery({ queryKey: ['topDoctors'], queryFn: doctorsApi.getTopDoctors });
export const useDoctorDetail = (id: string) => useQuery({ queryKey: ['doctor', id], queryFn: () => doctorsApi.getDoctorDetail(id) });
```

**Step 5.2 -- DoctorDetailPage**

Route: `/doctor/:id` -- extract `id` from `useParams()`.

Layout:
- **Hero section**: Full-width image with gradient overlay, back button (top-left), doctor name + rating overlay
- **Info section**: Location, working hours, phone, email
- **Bio section**: Expandable/collapsible text
- **Categories**: Horizontal pills/chips
- **Services list**: Table/list with service name + price
- **Reviews section**: List of review cards (patient name, star rating, comment, date)
- **Social links**: Facebook, Instagram, Twitter, LinkedIn icons (open in new tab via `window.open`)
- **Floating action**: "Book Appointment" button (fixed bottom on mobile, or prominent CTA) navigates to `/booking` with doctor detail in location state
- **Favorite toggle**: Heart icon in header, uses `useFavoritesStore().toggle(id)`

---

### PHASE 6: Services & Categories Feature (Days 12-14)

**Deliverables:** ServicesPage with filtering, search, category selection.

**Step 6.1 -- Services API + hooks**

```typescript
export const servicesApi = {
  getCategories: () => apiClient.get('/categories/').then(r => r.data),
  getDoctors: (params?: { category?: string }) => apiClient.get('/doctors/', { params }).then(r => r.data),
};
```

**Step 6.2 -- ServicesPage**

Layout:
- **Category pills**: Horizontal scrollable row at top. "All" + each category. Active state highlighted.
- **Search bar**: Text input with search icon. Debounced (300ms) local filter on doctor name + category names.
- **Filter button**: Opens a side panel or modal with:
  - Minimum rating slider (0-5)
  - Category dropdown
  - "Favorites only" toggle
  - Apply / Clear buttons
- **Doctor grid/list**: Responsive grid (3 cols desktop, 2 tablet, 1 mobile). Each card shows:
  - Doctor image
  - Name
  - Rating (stars)
  - Category pills
  - Services count
  - Favorite heart icon (toggle)
  - Click navigates to `/doctor/{id}`

**Step 6.3 -- Local filter logic (in component state or a custom hook)**

Replicate the Flutter filter logic exactly:
1. Start with all doctors
2. If search query non-empty: filter by name or category name match (case-insensitive)
3. If minRating set: filter `rating >= minRating`
4. If filterCategoryId set: filter doctors who have that category
5. If filterFavorites enabled: filter by `favoritesStore.favoriteIds`

Category selection via the top pill bar triggers a fresh API call: `GET /doctors/?category={id}` (server-side filter), then further client-side filters apply on top.

---

### PHASE 7: Appointments Feature (Days 14-17)

**Deliverables:** Appointments list (upcoming/past tabs), Booking page, History with reviews.

**Step 7.1 -- Appointments API + hooks**

```typescript
export const appointmentsApi = {
  getAll: () => apiClient.get('/appointments/').then(r => r.data),
  getUpcoming: () => apiClient.get('/appointments/upcoming/').then(r => r.data),
  create: (data: CreateAppointmentData) => apiClient.post('/appointments/', data).then(r => r.data),
  updateStatus: (id: string, status: string) => apiClient.patch(`/appointments/${id}/status/`, { status }).then(r => r.data),
  submitReview: (id: string, data: { rating: number; comment: string }) => apiClient.post(`/appointments/${id}/review/`, data).then(r => r.data),
};

export const useAppointments = () => useQuery({ queryKey: ['appointments'], queryFn: appointmentsApi.getAll });
export const useCreateAppointment = () => useMutation({ mutationFn: appointmentsApi.create, onSuccess: () => queryClient.invalidateQueries({ queryKey: ['appointments'] }) });
// etc.
```

**Step 7.2 -- AppointmentsListPage**

- **Tabs**: "Upcoming" | "Past" (using the `Tabs` component)
- Upcoming: Filter appointments where status in `['pending', 'confirmed']`
- Past: Filter where status in `['completed', 'cancelled']`
- Each appointment card:
  - Doctor image + name
  - Date + time slot
  - Status badge (color-coded)
  - Services list
  - Total price
  - Actions: Cancel button (for pending/confirmed), View details
- Cancel triggers `updateStatus(id, 'cancelled')` with confirmation modal

**Step 7.3 -- BookingPage**

Receives `doctorDetail` via location state (redirect to `/services` if missing).

Form:
- Doctor info header (image, name, rating)
- **Service selection**: Multi-select checkboxes from `doctorDetail.services`
- **Date picker**: Min = tomorrow, Max = 90 days out
- **Time slot picker**: Predefined slots (9:00 AM through 5:00 PM, hourly). Could be a grid of clickable time chips.
- **Notes**: Optional textarea
- **Price summary**: Sum of selected services' prices, displayed in real-time
- **Submit**: calls `createAppointment({ doctor_id, service_ids, date, time_slot, notes })`
- On success: toast "Appointment booked!", navigate to `/appointments`

**Step 7.4 -- HistoryPage**

- List of completed appointments
- Each card: doctor info, date, status
- "Leave Review" button if `!hasReview`
- Review modal:
  - StarRating component (1-5, clickable)
  - Comment textarea
  - Submit calls `submitReview(id, { rating, comment })`
  - On success: invalidate appointments query, close modal, toast

---

### PHASE 8: Favorites Feature (Days 17-18)

**Deliverables:** FavoritesPage, favorite toggle integration across all doctor-displaying components.

**Step 8.1 -- Favorites API**

```typescript
export const favoritesApi = {
  getIds: () => apiClient.get('/favorites/ids/').then(r => r.data),
  getAll: () => apiClient.get('/favorites/').then(r => r.data),
  toggle: (doctorId: string) => apiClient.post(`/favorites/${doctorId}/toggle/`).then(r => r.data),
};
```

**Step 8.2 -- FavoritesPage**

- Grid of favorite doctor cards (reuse the same doctor card component from ServicesPage)
- If empty: show empty state "No favorites yet. Browse doctors to add favorites."
- Heart icon filled on all cards
- Toggle removes from favorites (with optimistic UI)

**Step 8.3 -- Integration points**

Ensure the favorite heart icon appears and functions correctly on:
- ServicesPage doctor cards
- DoctorDetailPage header
- TopDoctors horizontal scroll cards on HomePage
- FavoritesPage cards

All read from `useFavoritesStore().isFavorite(id)` and call `toggle(id)`.

---

### PHASE 9: Medical History Feature (Days 18-19)

**Deliverables:** RecordsPage with create/edit medical history.

**Step 9.1 -- Medical History API + hooks**

```typescript
export const medicalHistoryApi = {
  get: () => apiClient.get('/medical-history/').then(r => r.data),
  create: (data: MedicalHistoryData) => apiClient.post('/medical-history/', data).then(r => r.data),
  update: (data: Partial<MedicalHistoryData>) => apiClient.patch('/medical-history/', data).then(r => r.data),
};
```

The GET endpoint returns 404 if no history exists. The hook should handle this:
```typescript
export const useMedicalHistory = () =>
  useQuery({
    queryKey: ['medicalHistory'],
    queryFn: medicalHistoryApi.get,
    retry: (failureCount, error) => {
      if (error instanceof ApiError && error.statusCode === 404) return false;
      return failureCount < 3;
    },
  });
```

**Step 9.2 -- RecordsPage**

- If query returns 404 (empty): Show "No medical records yet" + "Create Record" button
- If loaded: Form with:
  - 9 condition checkboxes (diabetes, heart_disease, blood_pressure, allergies, bleeding_disorders, asthma, pregnancy, smoking, previous_dental_surgery)
  - Notes textarea
  - Save button
  - Last updated timestamp display
- Submit: If record exists, PATCH. If creating new, POST. Use `useMutation` with query invalidation.

---

### PHASE 10: Security & 2FA Feature (Days 19-22)

**Deliverables:** SecurityPage dashboard, ChangePasswordPage, ResetPasswordPage (multi-step), TwoFactorSetupPage, TwoFactorSettingsPage.

**Step 10.1 -- Security API**

```typescript
export const securityApi = {
  changePassword: (data: { old_password: string; new_password: string; new_password_confirm: string }) => apiClient.post('/users/password/change/', data),
  requestPasswordReset: (email: string) => apiClient.post('/users/password/reset/request/', { email }),
  verifyPasswordResetOtp: (email: string, otp: string) => apiClient.post('/users/password/reset/verify/', { email, otp }),
  confirmPasswordReset: (resetToken: string, data: { new_password: string; new_password_confirm: string }) =>
    apiClient.post('/users/password/reset/confirm/', data, { headers: { Authorization: `Bearer ${resetToken}` } }),
  get2faStatus: () => apiClient.get('/users/2fa/status/').then(r => r.data),
  setup2fa: () => apiClient.post('/users/2fa/setup/').then(r => r.data),
  verifySetup2fa: (code: string) => apiClient.post('/users/2fa/verify-setup/', { code }).then(r => r.data),
  disable2fa: (password: string, code: string) => apiClient.post('/users/2fa/disable/', { password, code }),
  getBackupCodesCount: () => apiClient.get('/users/2fa/backup-codes/').then(r => r.data),
  regenerateBackupCodes: (password: string) => apiClient.post('/users/2fa/backup-codes/', { password }).then(r => r.data),
};
```

**Step 10.2 -- SecurityPage (Dashboard)**

Menu-style page with sections:
- **Password Management**:
  - "Change Password" button -> `/change-password`
  - "Reset Password" button -> `/reset-password`
- **Two-Factor Authentication**:
  - Status indicator (Enabled/Disabled badge)
  - If disabled: "Enable 2FA" button -> `/two-factor-setup`
  - If enabled: "Manage 2FA" button -> `/two-factor-settings`
  - Backup codes remaining count

**Step 10.3 -- ChangePasswordPage**

React Hook Form with Zod schema:
- `old_password` (required)
- `new_password` (required, min 8 chars)
- `new_password_confirm` (must match)
- All with show/hide toggle
- On submit: `securityApi.changePassword(data)`
- Success: toast "Password changed successfully", navigate back

**Step 10.4 -- ResetPasswordPage (Multi-step)**

Three-step wizard using component state:

1. **Step 1 -- Enter email**: Email input + "Send OTP" button. Calls `requestPasswordReset(email)`. On success, move to step 2.
2. **Step 2 -- Enter OTP**: 6-digit input + "Verify" button. Calls `verifyPasswordResetOtp(email, otp)`. On success, receive `resetToken`, move to step 3.
3. **Step 3 -- New password**: New password + confirm + "Reset Password" button. Calls `confirmPasswordReset(resetToken, data)`. On success, toast + navigate to `/login`.

**Step 10.5 -- TwoFactorSetupPage**

1. On mount: call `setup2fa()` to get `qr_code` (base64), `secret`, `provisioning_uri`
2. Display QR code using `qrcode.react` (generate from `provisioning_uri`) or render the base64 image
3. Show `secret` as copyable text for manual entry
4. 6-digit verification code input
5. Submit calls `verifySetup2fa(code)`
6. On success: display backup codes list, each with copy button
7. "Done" button navigates back to security page

**Step 10.6 -- TwoFactorSettingsPage**

- 2FA status display
- "Disable 2FA" section: password input + TOTP code input + disable button. Calls `disable2fa(password, code)`.
- Backup codes section: shows remaining count, "Regenerate" button (requires password input) calls `regenerateBackupCodes(password)`, displays new codes

---

### PHASE 11: Profile & Settings Feature (Days 22-24)

**Deliverables:** ProfilePage, PersonalInfoPage, settings (dark mode, language, notifications).

**Step 11.1 -- Profile API**

```typescript
export const profileApi = {
  getProfile: () => apiClient.get('/profile/').then(r => r.data),
  updateProfile: (data: Partial<ProfileData>) => apiClient.patch('/profile/', data).then(r => r.data),
};
```

**Step 11.2 -- ProfilePage**

Layout:
- **ProfileCard**: User avatar (placeholder with initials if no image), name, email, user type badge. Reads from `useAuthStore().user`.
- **QuickActionButtons**: 4 button grid:
  - Appointments -> `/appointments`
  - Records -> `/records`
  - Favorites -> `/favorites`
  - Notifications -> `/notifications`
- **Preferences section** (MenuGroup):
  - Push notifications toggle (fetched from profile API, updates via PATCH)
  - Email notifications toggle (same)
  - Dark mode toggle (from settings store)
  - Language selector: "English" / "العربية" (from settings store)
- **Account section** (MenuGroup):
  - Personal info -> `/personal-info`
  - Payment methods (disabled/stub)
  - Security & Privacy -> `/security`
  - Notification settings -> `/notifications`
- **App section** (MenuGroup):
  - About (modal or separate page)
  - Terms & Conditions (external link or modal)
  - Privacy Policy (external link or modal)
- **Logout button**: Calls `useAuthStore().logout()`, navigates to `/login`

**Step 11.3 -- PersonalInfoPage**

- Form pre-filled with user data from profile API
- Fields: First name, Last name, Email (read-only), Phone number, Date of birth
- Save button calls `profileApi.updateProfile(data)`
- On success: toast + invalidate profile query + update auth store user

---

### PHASE 12: AI Scan Feature (Days 24-25)

**Deliverables:** AiScanPage with mock scan animation and results.

This is a mock/demo feature with no real API calls.

**Step 12.1 -- AiScanPage**

State machine: `idle` -> `scanning` -> `complete`

- **Idle state**:
  - ScanCard: Large circular "Start Scan" button with gradient border
  - HowItWorks: 3-step explanation cards (Capture, AI Analysis, Results) with icons

- **Scanning state** (3-second timer):
  - Animated scanning ring (CSS keyframes: rotating border, pulsing opacity)
  - "Analyzing..." text
  - Progress indication

- **Complete state**:
  - Results grid (GlassCard per item):
    1. Cavities -- "No cavities detected" -- Good (green check)
    2. Gum Health -- "Healthy tissue" -- Good (green check)
    3. Enamel -- "Strong enamel" -- Good (green check)
    4. Plaque -- "Minor buildup" -- Attention (yellow warning)
  - Each card: icon + colored background, label, description, status badge
  - "Scan Again" button resets to idle

---

### PHASE 13: Chatbot Feature (Days 25-26)

**Deliverables:** ChatbotPage with streaming-style chat interface.

**Step 13.1 -- Chatbot API**

```typescript
export const chatbotApi = {
  sendMessage: (message: string) => apiClient.post('/chatbot/', { message }).then(r => r.data),
};
```

**Step 13.2 -- ChatbotPage**

- Chat interface layout:
  - Scrollable message list (auto-scroll to bottom)
  - User messages: right-aligned, primary gradient background
  - Bot messages: left-aligned, surface/card background
  - Message input bar at bottom with send button
- On send: add user message to local state, call API, add bot response to local state
- Loading indicator (typing dots animation) while waiting for response
- Error handling: show error toast if API fails

---

### PHASE 14: Notifications Feature (Days 26-27)

**Deliverables:** NotificationsPage with read/unread management.

**Step 14.1 -- Notifications API + hooks**

```typescript
export const notificationsApi = {
  getAll: () => apiClient.get('/notifications/').then(r => r.data),
  markRead: (id: string) => apiClient.patch(`/notifications/${id}/read/`),
  markAllRead: () => apiClient.patch('/notifications/read-all/'),
};
```

**Step 14.2 -- NotificationsPage**

- List of notification items
- Each item: icon (based on type), title, message, timestamp, read/unread indicator (blue dot)
- Click marks as read
- "Mark all as read" button in header
- Pull-to-refresh equivalent: explicit refresh button or React Query background refetch
- Empty state if no notifications

---

### PHASE 15: Internationalization (Days 27-28)

**Deliverables:** Complete English + Arabic translations, RTL layout support.

**Step 15.1 -- Translation files**

Create comprehensive `en.json` and `ar.json` files covering every user-facing string:
- Navigation labels
- Page titles
- Form labels and placeholders
- Button text
- Error messages
- Empty states
- Status labels
- Medical history condition names
- Greeting templates

**Step 15.2 -- RTL support**

- When locale is `ar`: set `dir="rtl"` on `<html>` element
- Tailwind CSS 4 supports logical properties (`ms-*`, `me-*`, `ps-*`, `pe-*` for margin/padding-start/end)
- Replace all `ml-*`/`mr-*` with `ms-*`/`me-*` and `pl-*`/`pr-*` with `ps-*`/`pe-*`
- Flex direction and text alignment automatically adjust with `dir="rtl"`
- Icon positions (back arrows, etc.) should flip
- Explicitly test: sidebar navigation, form layouts, card layouts, horizontal scroll direction

**Step 15.3 -- Usage pattern**

```typescript
import { useTranslation } from 'react-i18next';

function MyComponent() {
  const { t } = useTranslation();
  return <h1>{t('home.greeting', { name: user.firstName })}</h1>;
}
```

---

### PHASE 16: Responsive Design & Web Adaptations (Days 28-30)

**Deliverables:** Full responsive design across breakpoints, web-specific UX improvements.

**Step 16.1 -- Breakpoints**

- Mobile: `< 768px` (single column, bottom nav)
- Tablet: `768-1023px` (two columns where applicable, collapsed sidebar)
- Desktop: `>= 1024px` (full sidebar, multi-column layouts, wider cards)

**Step 16.2 -- Page-specific responsive adaptations**

- **HomePage**: On desktop, hero card and tip card could be side by side. Top doctors row becomes a grid.
- **ServicesPage**: 3-column doctor grid on desktop, 2 on tablet, 1 on mobile.
- **DoctorDetailPage**: Two-column layout on desktop (info left, reviews right). Single column on mobile.
- **BookingPage**: Two-column on desktop (doctor info + form side by side).
- **ProfilePage**: Two-column on desktop (profile card left, menu sections right).
- **Auth pages**: Split layout on desktop (branding left, form right). Full-width form on mobile.

**Step 16.3 -- Web-specific UX**

- Keyboard navigation support (tab order, Enter to submit forms)
- `<title>` tag updates per page (using React Helmet or `document.title` in effects)
- Loading states use skeleton loaders (shimmer effect) instead of spinners where appropriate
- 404 page for unknown routes
- Breadcrumb navigation on detail pages (Doctor Detail, Booking)

---

### PHASE 17: Testing & Polish (Days 30-33)

**Deliverables:** E2E smoke tests, visual polish, performance optimization.

**Step 17.1 -- Core functionality smoke tests**

Manually test (or write Playwright E2E tests for) the critical paths:
1. Register -> OTP -> Login -> Home
2. Login with 2FA
3. Browse services -> Filter -> View doctor -> Book appointment
4. View appointments -> Cancel -> Review
5. Toggle favorites
6. Edit medical history
7. Change password, Reset password
8. Enable 2FA, Disable 2FA
9. Dark mode toggle
10. Language switch (EN/AR with RTL)
11. Chatbot conversation
12. Token refresh on 401

**Step 17.2 -- Performance optimization**

- React.lazy + Suspense for route-level code splitting
- Image lazy loading (`loading="lazy"` on `<img>`)
- TanStack Query stale times tuned per endpoint (tip: 5 min, doctors: 2 min, appointments: 30 sec)
- Debounced search input (already planned)
- Memoization of expensive filter operations

**Step 17.3 -- Visual polish**

- Hover states on all interactive elements (matching `shadow-hover`)
- Transition animations (sidebar open/close, modal enter/exit, page transitions)
- Focus visible styles for accessibility
- Consistent loading skeletons across all pages
- Favicon and app title update

---

## DEPENDENCY INSTALLATION SUMMARY

**Production dependencies:**
```
react react-dom
zustand
@tanstack/react-query
axios
react-router
react-hook-form @hookform/resolvers zod
react-i18next i18next i18next-browser-languagedetector
@react-oauth/google
qrcode.react
date-fns
lucide-react
sonner
```

**Dev dependencies (additions to existing):**
```
tailwindcss @tailwindcss/vite
```

---

## WEB-SPECIFIC ADAPTATIONS SUMMARY

| Flutter | React Web |
|---|---|
| `flutter_secure_storage` | `localStorage` (or `httpOnly cookies` for production) |
| `google_sign_in` (native) | `@react-oauth/google` (web SDK) |
| Bottom navigation bar | Responsive: bottom nav (mobile) + sidebar (desktop) |
| `qr_flutter` | `qrcode.react` |
| `showDatePicker` (native) | `<input type="date">` or custom calendar |
| `BackdropFilter` blur | CSS `backdrop-filter: blur()` |
| `BlocProvider` / `BlocBuilder` | Zustand hooks + TanStack Query |
| `go_router` guards | React Router layout routes with guard components |
| `flutter_localizations` | `react-i18next` |
| `ChangeNotifier` (AppSettings) | Zustand settings store |
| `Dio` interceptors | Axios interceptors |
| `formz` validation | Zod schemas + React Hook Form |
| Platform-specific push notifications | Not applicable (could add browser Notification API later) |
| `connectivity_plus` | `navigator.onLine` + `online`/`offline` events |
| `url_launcher` | `window.open()` / `<a href>` |

---

## RISK & CONSIDERATION NOTES

1. **Token security**: `localStorage` is vulnerable to XSS. For a production deployment, consider having the backend set `httpOnly` cookies instead. This would require modifying the backend auth flow and removing the token interceptor in favor of cookie-based auth.

2. **Google OAuth client ID**: You will need a Google Cloud Platform OAuth 2.0 Web Client ID (different from the mobile client ID used in Flutter). Configure it in `GoogleOAuthProvider`.

3. **Image URLs**: The Flutter app references `profile_image_url` from the API. Ensure these URLs are accessible from the web domain (CORS on the media server, or proxy through nginx).

4. **2FA QR Code**: The backend returns `qr_code` as base64 and `provisioning_uri`. Prefer generating the QR code from `provisioning_uri` using `qrcode.react` for a crisp rendering, rather than displaying the base64 image.

5. **Splash page**: The Flutter app has an animated splash screen. For the web app, replace this with an initial loading state in the `AuthGuard` component that shows the Smilix logo + spinner while `checkAuth()` resolves. No need for a dedicated splash route.

6. **File upload for AI Scan**: The Flutter app's AI scan is a mock. If you later want to add real image upload, use `<input type="file" accept="image/*">` with FormData POST.

---

### Critical Files for Implementation

- `/Users/mohamedali/Projects/University/Graduation Project/Bright-Smile-Website/FLUTTER_APP_BLUEPRINT.md` - The complete source of truth for every feature, API endpoint, entity model, and UI component to replicate
- `/Users/mohamedali/Projects/University/Graduation Project/Bright-Smile-Website/vite.config.ts` - Vite configuration that already has the API proxy; needs path alias and Tailwind plugin additions
- `/Users/mohamedali/Projects/University/Graduation Project/Bright-Smile-Website/src/main.tsx` - Entry point that must be restructured to wrap all providers (QueryClient, GoogleOAuth, Router, i18n init)
- `/Users/mohamedali/Projects/University/Graduation Project/Bright-Smile-Website/package.json` - Must be updated with all new dependencies; currently only has bare React + Vite
- `/Users/mohamedali/Projects/University/Graduation Project/Bright-Smile-Website/index.html` - Needs Google Fonts links, updated title, favicon, and Google OAuth meta tag