Perfect! Now I have a comprehensive understanding of the Flutter app. Let me compile the complete documentation for the React web migration. I'll create a detailed markdown document covering all aspects:

---

# BRIGHT SMILE (SMILIX) - FLUTTER APP COMPREHENSIVE DOCUMENTATION
## Complete Blueprint for React Web Migration

Last Updated: March 2026

---

## TABLE OF CONTENTS

1. [Project Overview](#project-overview)
2. [Technology Stack & Dependencies](#technology-stack--dependencies)
3. [Project Structure](#project-structure)
4. [Theme & Design System](#theme--design-system)
5. [Routing & Navigation](#routing--navigation)
6. [Core Architecture & Patterns](#core-architecture--patterns)
7. [Dependency Injection & Service Layer](#dependency-injection--service-layer)
8. [API Client & Network Layer](#api-client--network-layer)
9. [Authentication Feature](#authentication-feature)
10. [Appointments Feature](#appointments-feature)
11. [Doctors Feature](#doctors-feature)
12. [Services & Categories Feature](#services--categories-feature)
13. [Favorites Feature](#favorites-feature)
14. [Medical History Feature](#medical-history-feature)
15. [Security & 2FA Feature](#security--2fa-feature)
16. [Profile & Settings Feature](#profile--settings-feature)
17. [Home Feature](#home-feature)
18. [AI Scan Feature](#ai-scan-feature)
19. [Tips Feature](#tips-feature)
20. [Shared Components & Utilities](#shared-components--utilities)
21. [Localization & i18n](#localization--i18n)
22. [State Management Patterns](#state-management-patterns)

---

## PROJECT OVERVIEW

**App Name:** Smilix / Bright Smile
**Type:** Dental care mobile & web application
**Purpose:** Patient-doctor booking platform with appointment management, medical history tracking, AI-powered tooth scanning, and security features
**Target Users:** Patients seeking dental services
**Primary Features:**
- User authentication (email/password, Google OAuth, 2FA)
- Doctor discovery and booking
- Service browsing and filtering
- Appointment management (create, cancel, review)
- Medical history tracking
- AI tooth scan analysis
- Favorites/wishlist
- Security settings (password reset, 2FA setup/disable)
- Dark mode support
- Multi-language support (English, Arabic)

---

## TECHNOLOGY STACK & DEPENDENCIES

### Core Framework
- **Flutter 3.11+** - UI framework
- **Dart 3.x** - Language

### State Management
- **flutter_bloc 9.1.0** - State management for all features
- **equatable 2.0.7** - Value equality for bloc states/events

### HTTP & Networking
- **dio 5.8.0** - HTTP client for API calls
- **Automatic token refresh with Bearer auth**

### Routing & Navigation
- **go_router 15.1.2** - Modern router with nested navigation & guards

### Dependency Injection
- **get_it 8.0.3** - Service locator (singleton pattern)
- **injectable 2.5.0** - Annotation-based DI (not code-generated in current setup)

### Secure Storage
- **flutter_secure_storage 9.2.4** - Secure token storage (platform-specific: Keychain/Keystore)

### Authentication
- **google_sign_in 6.2.2** - Google OAuth integration
- **qr_flutter 4.1.0** - QR code generation for 2FA setup

### Forms & Validation
- **formz 0.8.0** - Form validation utilities

### Functional Programming
- **dartz 0.10.1** - Either/Option types for error handling (FP approach)

### Connectivity
- **connectivity_plus 6.1.4** - Network status detection

### UI/UX
- **google_fonts 8.0.2** - Google Fonts integration
- **flutter_svg 2.2.3** - SVG rendering
- **url_launcher 6.3.2** - Open URLs, emails, phone numbers

### Localization
- **flutter_localizations** - Built-in localization
- **intl 0.20.2** - Internationalization
- **Custom l10n** - Supports English & Arabic

---

## PROJECT STRUCTURE

```
lib/
├── main.dart                          # App entry point
├── app/
│   ├── app.dart                       # Root MaterialApp with theme & routing
│   └── main_shell.dart                # Bottom nav shell with 4 tabs
├── config/
│   ├── routes/
│   │   └── app_router.dart            # go_router setup with auth guards
│   └── theme/
│       ├── app_colors.dart            # Color constants, dark mode helpers
│       ├── app_text_styles.dart       # Typography (h1-h4, body, labels)
│       ├── app_shadows.dart           # Box shadows for cards/buttons
│       └── app_theme.dart             # ThemeData for light & dark
├── core/
│   ├── di/
│   │   └── injection.dart             # GetIt service registration
│   ├── network/
│   │   ├── api_client.dart            # Dio wrapper with error handling
│   │   └── token_interceptor.dart     # Auth token injection & refresh
│   ├── storage/
│   │   └── secure_storage.dart        # Token & settings storage
│   ├── constants/
│   │   ├── api_constants.dart         # API endpoints
│   │   └── storage_keys.dart          # Storage key names
│   ├── settings/
│   │   └── app_settings.dart          # Dark mode & locale state
│   ├── errors/
│   │   ├── exceptions.dart            # Exception classes
│   │   └── failures.dart              # Failure classes for Either
│   └── utils/
│       └── typedefs.dart              # ResultFuture, ResultVoid types
├── features/
│   ├── auth/
│   │   ├── data/
│   │   │   ├── datasources/
│   │   │   │   └── auth_remote_datasource.dart
│   │   │   ├── models/
│   │   │   │   ├── user_model.dart
│   │   │   │   └── login_result_model.dart
│   │   │   └── repositories/
│   │   │       └── auth_repository_impl.dart
│   │   ├── domain/
│   │   │   ├── entities/
│   │   │   │   ├── user.dart
│   │   │   │   ├── auth_tokens.dart
│   │   │   │   └── login_result.dart
│   │   │   └── repositories/
│   │   │       └── auth_repository.dart
│   │   └── presentation/
│   │       ├── bloc/
│   │       │   ├── auth_bloc.dart
│   │       │   ├── auth_event.dart
│   │       │   └── auth_state.dart
│   │       └── pages/
│   │           ├── login_page.dart
│   │           ├── register_page.dart
│   │           ├── otp_verification_page.dart
│   │           └── two_factor_page.dart
│   ├── appointments/
│   │   ├── data/
│   │   ├── domain/
│   │   │   └── entities/
│   │   │       └── appointment.dart
│   │   └── presentation/
│   │       ├── bloc/
│   │       │   ├── appointments_bloc.dart
│   │       │   ├── appointments_event.dart
│   │       │   └── appointments_state.dart
│   │       └── pages/
│   │           ├── appointments_list_page.dart
│   │           ├── history_page.dart
│   │           └── booking_page.dart
│   ├── doctors/
│   │   ├── data/
│   │   ├── domain/
│   │   │   └── entities/
│   │   │       ├── doctor.dart
│   │   │       └── doctor_detail.dart
│   │   └── presentation/
│   │       ├── bloc/
│   │       │   ├── top_doctors_bloc.dart
│   │       │   └── doctor_detail_bloc.dart
│   │       └── pages/
│   │           └── doctor_detail_page.dart
│   ├── services/
│   │   ├── domain/
│   │   │   └── entities/
│   │   │       ├── service_category.dart
│   │   │       └── service_doctor.dart
│   │   └── presentation/
│   │       ├── bloc/
│   │       │   ├── services_bloc.dart
│   │       │   ├── services_event.dart
│   │       │   └── services_state.dart
│   │       └── pages/
│   │           └── services_page.dart
│   ├── favorites/
│   │   └── presentation/
│   │       └── bloc/
│   │           ├── favorites_bloc.dart
│   │           ├── favorites_event.dart
│   │           └── favorites_state.dart
│   ├── medical_history/
│   │   ├── domain/
│   │   │   └── entities/
│   │   │       └── medical_history.dart
│   │   └── presentation/
│   │       ├── bloc/
│   │       │   ├── medical_history_bloc.dart
│   │       │   ├── medical_history_event.dart
│   │       │   └── medical_history_state.dart
│   │       └── pages/
│   │           └── records_page.dart
│   ├── security/
│   │   └── presentation/
│   │       ├── bloc/
│   │       │   ├── security_bloc.dart
│   │       │   ├── security_event.dart
│   │       │   └── security_state.dart
│   │       └── pages/
│   │           ├── security_page.dart
│   │           ├── change_password_page.dart
│   │           ├── reset_password_page.dart
│   │           ├── two_factor_settings_page.dart
│   │           └── two_factor_setup_page.dart
│   ├── profile/
│   │   └── presentation/
│   │       ├── pages/
│   │       │   ├── profile_page.dart
│   │       │   └── personal_info_page.dart
│   │       └── widgets/
│   │           ├── profile_card.dart
│   │           ├── menu_group.dart
│   │           └── quick_action_buttons.dart
│   ├── home/
│   │   └── presentation/
│   │       ├── pages/
│   │       │   └── home_page.dart
│   │       └── widgets/
│   │           ├── hero_card.dart
│   │           ├── home_header.dart
│   │           ├── top_doctors.dart
│   │           ├── upcoming_appointment.dart
│   │           └── daily_tip_card.dart
│   ├── ai_scan/
│   │   └── presentation/
│   │       ├── pages/
│   │       │   └── ai_scan_page.dart
│   │       └── widgets/
│   │           ├── scan_card.dart
│   │           └── how_it_works.dart
│   ├── tips/
│   │   ├── domain/
│   │   │   ├── entities/
│   │   │   │   └── health_tip.dart
│   │   │   └── repositories/
│   │   │       └── tips_repository.dart
│   │   ├── data/
│   │   │   ├── datasources/
│   │   │   │   └── tips_remote_datasource.dart
│   │   │   └── repositories/
│   │   │       └── tips_repository_impl.dart
│   │   └── presentation/
│   │       └── bloc/
│   │           ├── daily_tip_bloc.dart
│   │           ├── daily_tip_event.dart
│   │           └── daily_tip_state.dart
│   ├── splash/
│   │   └── presentation/
│   │       └── pages/
│   │           └── splash_page.dart
│   ├── chatbot/
│   │   └── presentation/
│   │       └── pages/
│   │           └── chatbot_page.dart
│   └── notifications/
│       └── presentation/
│           └── pages/
│               └── notifications_page.dart
├── shared/
│   └── widgets/
│       ├── glass_card.dart            # Glassmorphism card with blur
│       ├── gradient_icon_circle.dart  # Icon in gradient circle
│       ├── section_title.dart         # Section header component
│       ├── smilix_logo.dart           # Custom "smilix" logo with smile
│       └── pulse_dot.dart             # Animated pulsing dot
└── l10n/
    ├── app_localizations.dart         # Generated i18n
    ├── app_localizations_en.dart      # English translations
    └── app_localizations_ar.dart      # Arabic translations
```

---

## THEME & DESIGN SYSTEM

### Color Palette (`app_colors.dart`)

#### Primary Colors
```dart
primary = #2768B3 (Dental Blue)
primary50 = #EEF5FB (very light)
primary100 = #D6E7F7
primary200 = #B0D3F0
primary300 = #8ABFE9
primary400 = #5A9FDD
primary500 = #2768B3
primary600 = #1E5A9E
primary700 = #164A85
primary800 = #0F3A6B
primary900 = #0B0F17 (dark)

accent = #1E6EF1 (brighter blue)
dentalBlue = primary
```

#### Semantic Colors
```dart
success = #10B981 (Green)
warning = #F59E0B (Amber)
danger = #EF4444 (Red)
rose = #F43F5E (Pink)
```

#### Neutral Colors
```dart
background = #F7F9FC (light gray)
surface = White
border = #E2E8F0
muted = #F1F5F9
mutedForeground = #6B7B8D

Gray scale:
gray50 = #F9FAFB
gray100 = #F3F4F6
gray200 = #E5E7EB
gray400 = #9CA3AF
gray500 = #6B7280
```

#### Dark Mode Colors
```dart
_darkSurface = #1C1C2E
_darkBorder = #2E2E45
_darkTextSecondary = #9EA3B5
scaffoldBg (dark) = #12121F
```

#### Context-Aware Helpers
```dart
cardColor(ctx) → isDark ? #1C1C2E : White
surfaceDim(ctx) → isDark ? #252540 : #F9FAFB
textPrimary(ctx) → isDark ? White : #0B0F17
textSecondary(ctx) → isDark ? #9EA3B5 : #5A6B7C
borderDefault(ctx) → isDark ? #2E2E45 : #F3F4F6
primary50Adaptive(ctx) → isDark ? primary.withAlpha(0.15) : #EEF5FB
successBgAdaptive(ctx), warningBgAdaptive(ctx), etc.
```

#### Gradients
```dart
primaryGradient: Linear(topLeft → bottomRight)
  colors: [primary, accent]

heroOverlay: Linear(bottomLeft → topRight)
  colors: [Color(0xE62768B3), Color(0x662768B3)]

darkOverlay: Linear(bottomCenter → topCenter)
  colors: [Color(0xCC0B0F17), Color(0x660B0F17)]
```

### Typography (`app_text_styles.dart`)

#### Headings (Space Grotesk font)
```dart
h1: fontSize 28, weight 700 (no color - inherits from theme)
h2: fontSize 24, weight 600
h3: fontSize 20, weight 700
h4: fontSize 18, weight 600
sectionTitle: fontSize 24, weight 600
```

#### Body Text (Inter font)
```dart
bodyLarge: fontSize 16, weight 400
bodyMedium: fontSize 14, weight 400
bodySmall: fontSize 12, weight 400
```

#### Labels (Inter font)
```dart
labelLarge: fontSize 16, weight 600
labelMedium: fontSize 14, weight 500
labelSmall: fontSize 12, weight 500
micro: fontSize 11, weight 500
```

#### Special
```dart
button: fontSize 14, weight 500, color White
```

### Shadows (`app_shadows.dart`)

```dart
xs: Offset(0,1), blur 2, alpha 0.05
card: Offset(0,8), blur 32, blue alpha 0.08
glass: Offset(0,18), blur 50, dark alpha 0.10
hover: Offset(0,12), blur 40, blue alpha 0.15
button: Offset(0,8), blur 24, blue alpha 0.35
```

### Theme Data (`app_theme.dart`)

**Light Theme:**
- Background: #F7F9FC
- Surface: White
- Card elevation: 0
- Border radius: 16 (standard)
- Input border radius: 16
- Button height: 52px
- Button border radius: 12

**Dark Theme:**
- Background: #12121F
- Surface: #1C1C2E
- Card color: #1C1C2E
- Input fill: #1C1C2E
- Border: #2E2E45
- Text: White (on surface), #9EA3B5 (secondary)

---

## ROUTING & NAVIGATION

### Router Setup (`app_router.dart`)

**Framework:** go_router 15.1.2

**Auth Guard Logic:**
```
- Initial route: /splash
- On splash, AuthBloc.add(AuthCheckRequested)
- If authenticated → /home
- If unauthenticated → /login
- Redirect: authenticated users on auth pages → /home
- Redirect: unauthenticated users on protected pages → /login
```

**Routes:**

| Path | Page | Type | Notes |
|------|------|------|-------|
| `/` | SplashPage | Auth Guard | Initial + splash animation |
| `/login` | LoginPage | Auth | Email/password + 2FA option |
| `/register` | RegisterPage | Auth | Patient registration with medical history |
| `/otp-verification` | OtpVerificationPage | Auth | Email verification post-signup |
| `/2fa` | TwoFactorPage | Auth | TOTP code entry for login |
| `/home` | MainShell | Protected | Bottom nav shell (4 tabs) |
| `/doctor/:id` | DoctorDetailPage | Protected | Doctor profile + booking |
| `/appointments` | AppointmentsListPage | Protected | List all appointments |
| `/history` | HistoryPage | Protected | Past/completed appointments |
| `/chatbot` | ChatbotPage | Protected | Chat assistant |
| `/notifications` | NotificationsPage | Protected | Notification list |
| `/personal-info` | PersonalInfoPage | Protected | Edit profile details |
| `/records` | RecordsPage | Protected | Medical history CRUD |
| `/favorites` | FavoritesPage | Protected | Favorite doctors |
| `/security` | SecurityPage | Protected | Security settings dashboard |
| `/change-password` | ChangePasswordPage | Protected | Old + new password form |
| `/reset-password` | ResetPasswordPage | Protected | Email → OTP → confirm flow |
| `/two-factor-settings` | TwoFactorSettingsPage | Protected | 2FA status + disable |
| `/two-factor-setup` | TwoFactorSetupPage | Protected | QR code + code entry |

**MainShell Bottom Tabs:**
1. Home (HomePage)
2. AI Scan (AiScanPage)
3. Services (ServicesPage)
4. Profile/More (ProfilePage)

---

## CORE ARCHITECTURE & PATTERNS

### Clean Architecture (Domain-Driven Design)

**Three-Layer Pattern:**

```
Feature/
├── presentation/          # UI layer (pages, widgets, bloc)
│   ├── pages/
│   ├── widgets/
│   └── bloc/              # Business logic
├── domain/                # Business entities & rules
│   ├── entities/
│   ├── repositories/      # Contracts/interfaces
│   └── usecases/          # Business use cases (optional, sometimes inline)
└── data/                  # Data access layer
    ├── datasources/       # Remote (API), local (DB)
    ├── models/            # JSON serialization
    └── repositories/      # Repository implementations
```

**Flow Example (Login):**
```
LoginPage
  ↓ (user enters email/password)
AuthBloc.add(AuthLoginRequested(email, password))
  ↓
AuthRepositoryImpl.login(email, password)
  ↓
AuthRemoteDataSourceImpl.login() → Dio API call
  ↓
Response → LoginResultModel.fromJson()
  ↓
Save tokens to SecureStorage
  ↓
AuthBloc emits AuthState(authenticated, user)
  ↓
Router navigates to /home
```

### Error Handling (Using dartz Either)

**Exceptions (thrown by datasource):**
- `ServerException` - HTTP errors, validation errors
- `NetworkException` - No internet, timeouts
- `UnauthorizedException` - 401 Unauthorized
- `TwoFactorRequiredException` - 2FA required during login

**Failures (returned by repository):**
```dart
sealed class Failure {
  final String message;
  final Map<String, dynamic>? errors;
}

class ServerFailure extends Failure {
  final int? statusCode;
}

class NetworkFailure extends Failure
class AuthFailure extends Failure
class TwoFactorRequiredFailure extends Failure {
  final String tempToken;
}
```

**ResultFuture Pattern:**
```dart
typedef ResultFuture<T> = Future<Either<Failure, T>>;
typedef ResultVoid = ResultFuture<void>;

// Usage
ResultFuture<User> login(...) async {
  try {
    final user = await _datasource.login(...);
    return Right(user);
  } on ServerException catch (e) {
    return Left(ServerFailure(message: e.message));
  }
}
```

---

## DEPENDENCY INJECTION & SERVICE LAYER

### GetIt Service Locator (`core/di/injection.dart`)

**Registration Pattern:**
```dart
final sl = GetIt.instance;

Future<void> initDependencies() async {
  // Singletons (shared instances)
  sl.registerLazySingleton<SecureStorageService>(...);
  sl.registerLazySingleton<ApiClient>(...);
  sl.registerLazySingleton<FavoritesBloc>(); // Global singleton
  
  // Factories (new instance per call)
  sl.registerFactory<AuthBloc>(...);
  sl.registerFactory<AppointmentsBloc>(...);
}
```

**Registration Order:**
1. Core services (storage, API client)
2. Data sources & repositories
3. Use cases (if any)
4. BLoCs
5. Custom settings

**Accessing Services:**
```dart
final authBloc = sl<AuthBloc>();
final apiClient = sl<ApiClient>();
```

---

## API CLIENT & NETWORK LAYER

### ApiClient (`core/network/api_client.dart`)

**Base Configuration:**
```dart
baseUrl: 'http://localhost:8000/api'
connectTimeout: 30 seconds
receiveTimeout: 30 seconds
headers: {
  'Content-Type': 'application/json',
  'Accept': 'application/json',
}
```

**Methods:**
```dart
Future<Response> get(path, {queryParameters, options})
Future<Response> post(path, {data, options})
Future<Response> put(path, {data, options})
Future<Response> patch(path, {data, options})
Future<Response> delete(path, {data, options})
```

**Error Handling:**
- Dio timeout → NetworkException
- Bad response (400-599) → ServerException with statusCode
- 401 → UnauthorizedException
- Response body parsed for message:
  ```json
  {
    "detail": "Error message",
    "message": "Error message",
    "error": "Error message",
    ... (field errors)
  }
  ```

### Token Interceptor (`core/network/token_interceptor.dart`)

**OnRequest:**
- Reads access token from SecureStorageService
- Injects as `Authorization: Bearer {token}` header

**OnError (401 Response):**
1. Attempt token refresh via POST `/users/token/refresh/` with refresh token
2. If successful:
   - Save new access token
   - Retry original request with new token
3. If refresh fails:
   - Clear all tokens
   - Let 401 error propagate (triggers auth guard redirect)

**Token Refresh Endpoint:**
```
POST /users/token/refresh/
{
  "refresh": "refresh_token_value"
}

Response:
{
  "access": "new_access_token",
  "refresh": "new_refresh_token" (optional)
}
```

### Secure Storage Service (`core/storage/secure_storage.dart`)

**Methods:**
```dart
saveAccessToken(token)
getAccessToken() → String?

saveRefreshToken(token)
getRefreshToken() → String?

saveTokens({accessToken, refreshToken})
hasTokens() → bool

clearTokens()
clearAll()

saveUserType(type)
getUserType() → String?
```

**Storage Keys:**
```dart
accessToken = 'access_token'
refreshToken = 'refresh_token'
userType = 'user_type'
userId = 'user_id'
```

**Implementation:** Flutter Secure Storage
- iOS: Keychain
- Android: Encrypted SharedPreferences
- Web: Needs custom implementation (localStorage or similar)

---

## AUTHENTICATION FEATURE

### Complete Flow Overview

**Three Auth Flows:**
1. **Email/Password Login** → Possibly 2FA
2. **Email/Password Registration** → OTP verification → Auto-login
3. **Google OAuth** → Direct login or post-signup form

### Auth Models & Entities

**User Entity:**
```dart
class User {
  final String id;
  final String email;
  final String firstName;
  final String lastName;
  final String userType; // 'patient' or 'doctor'
  final bool isActive;
  final bool isVerified;
  final bool is2faEnabled;
  final String authProvider; // 'email', 'google'
}
```

**UserModel (JSON Serialization):**
```dart
factory UserModel.fromJson(Map<String, dynamic> json) {
  return UserModel(
    id: json['id'].toString(),
    email: json['email'],
    firstName: json['first_name'] ?? '',
    lastName: json['last_name'] ?? '',
    userType: json['user_type'] ?? 'patient',
    isActive: json['is_active'] ?? true,
    isVerified: json['is_verified'] ?? false,
    is2faEnabled: json['is_2fa_enabled'] ?? false,
    authProvider: json['auth_provider'] ?? 'email',
  );
}
```

**AuthTokens:**
```dart
class AuthTokens {
  final String accessToken;
  final String refreshToken;
}
```

**LoginResult:**
```dart
class LoginResult {
  final User? user;
  final AuthTokens? tokens;
  final bool requires2fa;        // true if 2FA required
  final String? tempToken;       // For 2FA verification
}
```

**LoginResultModel.fromJson Logic:**
```
if response['requires_2fa'] == true:
  return LoginResult(requires2fa: true, tempToken)
else:
  Extract tokens from response['tokens'] or root level
  Extract user from response['user']
  return LoginResult(user, tokens)
```

### AuthBloc State Management

**AuthStatus Enum:**
```dart
enum AuthStatus {
  initial,           // App just started
  loading,           // Processing login/register/logout
  authenticated,     // User logged in, has tokens
  unauthenticated,   // User logged out or no tokens
  requires2fa,       // Login successful but 2FA needed
  registered,        // Registration successful, awaiting OTP
  otpSent,           // OTP sent for email verification
  error,             // Login/register failed
}
```

**AuthState:**
```dart
class AuthState {
  final AuthStatus status;
  final User? user;
  final String? tempToken;      // For 2FA flow
  final String? errorMessage;
  final Map<String, dynamic>? fieldErrors;  // Validation errors
  final String? registeredEmail;            // Post-signup email
}
```

**AuthEvents:**
```dart
AuthCheckRequested()              // On app start, check if logged in
AuthLoginRequested({email, password})
AuthLogin2faRequested({tempToken, code})
AuthRegisterPatientRequested({
  email, password, passwordConfirm,
  firstName, lastName, dateOfBirth, phoneNumber,
  medicalHistory  // {diabetes, heart_disease, ...}
})
AuthVerifyOtpRequested({email, otp})
AuthRequestOtpRequested({email})
AuthLogoutRequested()
```

**AuthBloc Logic:**

```dart
_onCheckRequested():
  1. Check if hasTokens()
  2. If no → emit unauthenticated
  3. If yes → GET /profile/ to fetch current user
  4. emit authenticated with user

_onLoginRequested():
  1. emit loading
  2. POST /users/login/ {email, password}
  3. If requires2fa → emit requires2fa(tempToken)
  4. Else → save tokens, emit authenticated(user)

_onLogin2faRequested():
  1. emit loading
  2. POST /users/login/2fa/ {temp_token, code}
  3. Save tokens, emit authenticated(user)

_onRegisterPatientRequested():
  1. emit loading
  2. POST /users/register/patient/ {email, password, ...}
  3. emit registered(user, registeredEmail)

_onVerifyOtpRequested():
  1. emit loading
  2. POST /users/verify/verify-otp/ {email, otp}
  3. Save tokens, emit authenticated(user)

_onRequestOtpRequested():
  1. emit loading
  2. POST /users/verify/request-otp/ {email}
  3. emit otpSent

_onLogoutRequested():
  1. GET refresh token from storage
  2. POST /users/logout/ {refresh}
  3. Clear all storage
  4. emit unauthenticated
```

### API Endpoints

**Auth Endpoints:**
```
POST /users/register/patient/
  {email, password, password_confirm, first_name, last_name, 
   date_of_birth, phone_number, medical_history}
  → {user: {...}}

POST /users/login/
  {email, password}
  → {user, tokens: {access, refresh}} or {requires_2fa, temp_token}

POST /users/login/2fa/
  {temp_token, code}
  → {user, tokens: {access, refresh}}

POST /users/logout/
  {refresh}
  → {}

GET /users/token/refresh/ (implicit, used by interceptor)

POST /users/verify/request-otp/
  {email}
  → {}

POST /users/verify/verify-otp/
  {email, otp}
  → {user, tokens: {access, refresh}}

POST /users/password/reset/request/
  {email}
  → {}

POST /users/password/reset/verify/
  {email, otp}
  → {reset_token: "..."}

POST /users/password/reset/confirm/
  {new_password, new_password_confirm}
  Header: Authorization: Bearer {reset_token}
  → {}

POST /users/password/change/
  {old_password, new_password, new_password_confirm}
  → {}

POST /users/auth/google/patient/
  {id_token, date_of_birth?, phone_number?}
  → {user, tokens}

POST /users/auth/google/doctor/
  {id_token, phone_number?}
  → {user, tokens}

POST /users/2fa/setup/
  → {qr_code, secret, provisioning_uri}

POST /users/2fa/verify-setup/
  {code}
  → {backup_codes: [...]}

POST /users/2fa/disable/
  {password, code}
  → {}

GET /users/2fa/status/
  → {is_enabled, is_setup_pending, backup_codes_remaining}

POST /users/2fa/backup-codes/
  {password}
  → {backup_codes: [...]}

GET /users/2fa/backup-codes/
  → {unused_count}
```

### UI Components

**LoginPage:**
- Email input (emailAddress keyboard)
- Password input (obscure toggle)
- "Remember me" checkbox (UI only)
- Login button (elevated)
- "Forgot password?" link
- "Register" link
- Error display (SnackBar with danger color)
- Loading indicator (CircularProgressIndicator)

**RegisterPage:**
- Two-column layout for first/last name
- Email input
- Password + confirm password (both with obscure toggle)
- Phone number input
- Date of birth picker (showDatePicker)
- Medical history checkboxes:
  - Diabetes
  - Heart disease
  - High blood pressure
  - Allergies
  - Bleeding disorders
  - Asthma
  - Pregnancy
  - Smoking
  - Previous dental surgery
- Medical notes text area
- Register button
- Validation errors per field
- On success → push to `/otp-verification` with email

**OtpVerificationPage:**
- Receives email as parameter
- 6-digit OTP input field
- Resend OTP button (timer)
- Error display
- On success → auto-login, navigate to `/home`

**TwoFactorPage:**
- Receives tempToken as parameter
- 6-digit TOTP code input
- Error display
- On success → navigate to `/home`

**ChangePasswordPage:**
- Old password input
- New password input
- Confirm password input
- All with obscure toggle
- Submit button

**ResetPasswordPage:**
- Multi-step flow:
  1. Email input → Request OTP
  2. OTP input → Verify OTP
  3. New password fields → Confirm reset

---

## APPOINTMENTS FEATURE

### Models & Entities

**Appointment Entity:**
```dart
class Appointment {
  final String id;
  final String doctorId;
  final String doctorName;
  final String doctorImage;
  final String patientName;
  final String date;        // YYYY-MM-DD
  final String timeSlot;    // e.g., "9:00 AM"
  final String status;      // 'pending', 'confirmed', 'completed', 'cancelled'
  final double totalPrice;
  final List<AppointmentService> services;
  final bool hasReview;
  final String notes;
  final String createdAt;
}

class AppointmentService {
  final String id;
  final String name;
  final double price;
}
```

### AppointmentsBloc

**Status Enum:**
```dart
enum AppointmentsStatus {
  initial,
  loading,
  loaded,
  reviewSubmitted,
  error,
}
```

**State:**
```dart
class AppointmentsState {
  final AppointmentsStatus status;
  final List<Appointment> appointments;
  final String? errorMessage;
  final String? successMessage;
}
```

**Events & Handlers:**
```dart
AppointmentsLoadRequested()
  → GET /appointments/
  → emit loaded(appointments)

AppointmentStatusChanged({appointmentId, status})
  → PATCH /appointments/{id}/status/ {status}
  → Re-fetch list

AppointmentReviewSubmitted({appointmentId, rating, comment})
  → POST /appointments/{id}/review/ {rating, comment}
  → emit reviewSubmitted, re-fetch
```

### API Endpoints

```
GET /appointments/
  → [{id, doctor_id, doctor_name, doctor_image, patient_name,
      date, time_slot, status, total_price, services, 
      has_review, notes, created_at}, ...]

GET /appointments/upcoming/
  → {id, ...} (single appointment or 404)

POST /appointments/
  {doctor_id, service_ids, date, time_slot, notes?}
  → {id, ...}

PATCH /appointments/{id}/status/
  {status}
  → {id, ...}

POST /appointments/{id}/review/
  {rating, comment}
  → {}
```

### UI Components

**AppointmentsListPage:**
- Tabs: Upcoming | Past
- List of appointment cards
- Card shows: doctor name/image, date, time, status badge, services
- Swipe or tap to see details
- Cancel/Review buttons

**HistoryPage:**
- List of completed appointments
- Card shows: doctor name/image, date, status
- Review button (if !hasReview)
- Review modal: star rating (1-5), comment text

**BookingPage:**
- Receives DoctorDetail object
- Doctor info at top
- Service selection (multi-select checkboxes)
- Date picker (min tomorrow, max 90 days)
- Time slot picker (predefined list: 9AM-5PM)
- Notes text area
- Total price calculation
- Submit button
- On success → pop with true, trigger reload

---

## DOCTORS FEATURE

### Models & Entities

**Doctor (simple list view):**
```dart
class Doctor {
  final String id;
  final String name;
  final double rating;
  final String profileImageUrl;
}
```

**DoctorDetail (profile view):**
```dart
class DoctorDetail {
  final String id;
  final String name;
  final String email;
  final String profileImageUrl;
  final double rating;
  final int totalReviews;
  final String bio;
  final String location;
  final String workingHours;
  final String phoneNumber;
  final String facebookUrl;
  final String instagramUrl;
  final String twitterUrl;
  final String linkedinUrl;
  final List<DoctorCategoryInfo> categories;
  final List<DoctorServiceInfo> services;
  final List<DoctorReviewInfo> reviews;
}

class DoctorCategoryInfo {
  final String id;
  final String name;
}

class DoctorServiceInfo {
  final String id;
  final String name;
  final double price;
}

class DoctorReviewInfo {
  final String id;
  final String patientName;
  final int rating;
  final String comment;
  final String createdAt;
}
```

### BLoCs

**TopDoctorsBloc:**
```dart
Status: initial, loading, loaded, error

Event: TopDoctorsFetchRequested()
  → GET /doctors/top/
  → emit loaded(doctors)
```

**DoctorDetailBloc:**
```dart
Status: initial, loading, loaded, error

Event: DoctorDetailFetchRequested(doctorId)
  → GET /doctors/{doctorId}/
  → emit loaded(doctorDetail)
```

### API Endpoints

```
GET /doctors/top/
  → [{id, name, rating, profile_image_url}, ...]

GET /doctors/{id}/
  → {
      id, name, email, profile_image_url, rating, total_reviews,
      bio, location, working_hours, phone_number,
      facebook_url, instagram_url, twitter_url, linkedin_url,
      categories: [{id, name}, ...],
      services: [{id, name, price}, ...],
      reviews: [{id, patient_name, rating, comment, created_at}, ...]
    }
```

### UI Components

**DoctorDetailPage:**
- Custom scroll with expandable header
- Hero image with gradient overlay
- Back button
- Doctor info section (name, rating, location)
- Bio section
- Categories pills
- Services list (with prices)
- Reviews section (paginated?)
- FAB: "Book Appointment" → BookingPage
- Contact buttons (call, email, socials)

---

## SERVICES & CATEGORIES FEATURE

### Models & Entities

**ServiceCategory:**
```dart
class ServiceCategory {
  final String id;
  final String name;
  final String? icon;
}
```

**ServiceDoctor:**
```dart
class ServiceDoctor {
  final String id;
  final String name;
  final double rating;
  final String profileImageUrl;
  final List<ServiceCategory> categories;
  final List<ServiceItem> services;
}

class ServiceItem {
  final String id;
  final String name;
  final double price;
}
```

### ServicesBloc

**Status:**
```dart
enum ServicesStatus { initial, loading, loaded, error }
```

**State:**
```dart
class ServicesState {
  final ServicesStatus status;
  final List<ServiceCategory> categories;
  final List<ServiceDoctor> allDoctors;
  final List<ServiceDoctor> filteredDoctors;
  
  // Filters
  final String? selectedCategoryId;
  final String searchQuery;
  final double? minRating;
  final String? filterCategoryId;
  final bool filterFavorites;
  final Set<String> favoriteIds;
  
  final String? errorMessage;
}
```

**Events:**
```dart
ServicesLoadRequested()
  → GET /categories/ and GET /doctors/
  → emit loaded

ServicesCategorySelected(categoryId)
  → GET /doctors/?category={categoryId}
  → emit loaded with filtered doctors

ServicesSearchChanged(query)
  → Local filter by name/categories
  → emit with filtered results

ServicesFilterApplied({minRating, categoryId})
  → Local filter
  → emit filtered results

ServicesFilterCleared()
  → Reset filters
  → emit with all doctors

ServicesFilterFavoritesToggled({favoriteIds})
  → Toggle favorites filter
  → emit filtered (only favorites if enabled)
```

**Filter Logic (Local):**
```dart
results = allDoctors

// Search
if (query.isNotEmpty) {
  results = results.where((doc) =>
    doc.name.contains(query) ||
    doc.categories.any((c) => c.name.contains(query))
  )
}

// Min rating
if (minRating != null) {
  results = results.where((d) => d.rating >= minRating)
}

// Category filter
if (filterCategoryId != null) {
  results = results.where((d) =>
    d.categories.any((c) => c.id == filterCategoryId)
  )
}

// Favorites
if (filterFavorites) {
  results = results.where((d) => favoriteIds.contains(d.id))
}
```

### API Endpoints

```
GET /categories/
  → [{id, name}, ...]

GET /doctors/
  → [{id, name, rating, profile_image_url, 
      categories: [{id, name}], 
      services: [{id, name, price}]}, ...]

GET /doctors/?category={categoryId}
  → (same filtered)
```

### UI Components

**ServicesPage:**
- Category horizontal scroll (pills)
- Search bar (text input + icon)
- Filter button → Bottom sheet with:
  - Min rating slider
  - Category filter dropdown
  - Favorites toggle
- Doctor list/grid
- Per doctor card: name, rating, categories, services count

---

## FAVORITES FEATURE

### FavoritesBloc

**State:**
```dart
class FavoritesState {
  final FavoritesStatus status;
  final Set<String> favoriteIds;           // IDs of favorited doctors
  final List<Doctor> favoriteDoctors;      // Full doctor objects
  final String? errorMessage;
}
```

**Events:**
```dart
FavoritesFetchIdsRequested()
  → GET /favorites/ids/
  → emit state with favoriteIds Set

FavoritesToggleRequested(doctorId)
  → Optimistic UI update (add/remove from set)
  → POST /favorites/{doctorId}/toggle/
  → Correct state based on response

FavoritesLoadRequested()
  → GET /favorites/
  → emit loaded with full doctor objects
```

**Optimistic Update Pattern:**
```dart
_onToggle(event):
  // Optimistic
  updated = Set.from(state.favoriteIds)
  if (updated.contains(id)) {
    updated.remove(id)
  } else {
    updated.add(id)
  }
  emit(state.copyWith(favoriteIds: updated))
  
  // API call
  result = await repository.toggleFavorite(id)
  result.fold(
    (failure) {
      // Revert on error
      emit(state.copyWith(favoriteIds: previousState.favoriteIds))
    },
    (isFavorited) {
      // Correct state
      corrected = Set.from(state.favoriteIds)
      isFavorited ? corrected.add(id) : corrected.remove(id)
      emit(state.copyWith(favoriteIds: corrected))
    }
  )
```

### Registration

**Important:** FavoritesBloc is registered as a **Singleton** (not Factory):
```dart
sl.registerLazySingleton(() => FavoritesBloc(repository: sl()));
```

This is because favorites state is shared across multiple pages (Services page, Doctor detail, etc.).

**Initialization:** In SplashPage, after auth:
```dart
context.read<FavoritesBloc>()
  .add(const FavoritesFetchIdsRequested());
```

### API Endpoints

```
GET /favorites/ids/
  → {ids: ["doctor_id1", "doctor_id2", ...]}

GET /favorites/
  → [{id, name, rating, profile_image_url}, ...]

POST /favorites/{doctorId}/toggle/
  → {is_favorited: true/false}
```

### UI Integration

**In ServicesBloc/ServicesPage:**
- Listen to FavoritesBloc changes
- Update favoriteIds in ServicesState
- Pass to filter logic
- Heart icon on doctor cards (filled if favorited)
- Tap heart to toggle via FavoritesBloc

---

## MEDICAL HISTORY FEATURE

### Models & Entities

**MedicalHistory:**
```dart
class MedicalHistory {
  final String id;
  final bool diabetes;
  final bool heartDisease;
  final bool bloodPressure;
  final bool allergies;
  final bool bleedingDisorders;
  final bool asthma;
  final bool pregnancy;
  final bool smoking;
  final bool previousDentalSurgery;
  final String notes;
}
```

### MedicalHistoryBloc

**Status:**
```dart
enum MedicalHistoryStatus {
  initial,
  loading,
  loaded,
  empty,         // 404 from API
  saved,
  error,
}
```

**Events:**
```dart
MedicalHistoryFetchRequested()
  → GET /medical-history/
  → If 404: emit empty
  → Else: emit loaded(history) or error

MedicalHistorySaveRequested(data)
  → If history exists: PATCH /medical-history/ {data}
  → Else: POST /medical-history/ {data}
  → emit saved(history)
```

### API Endpoints

```
GET /medical-history/
  → {
      id, diabetes, heart_disease, blood_pressure, allergies,
      bleeding_disorders, asthma, pregnancy, smoking,
      previous_dental_surgery, notes
    }
  Status 404 if not yet created

POST /medical-history/
  {diabetes, heart_disease, ..., notes}
  → {...}

PATCH /medical-history/
  {diabetes?, heart_disease?, ...}
  → {...}
```

### UI Components

**RecordsPage:**
- If empty: "No records yet" with "Create first record" button
- If loaded: Form with:
  - Condition checkboxes (9 items)
  - Notes text area
  - Save button
  - Last updated timestamp

---

## SECURITY & 2FA FEATURE

### SecurityBloc

**Status:**
```dart
enum SecurityStatus {
  initial,
  loading,
  success,
  error,
}
```

**State:**
```dart
class SecurityState {
  final SecurityStatus status;
  final String? errorMessage;
  final String? successMessage;
  
  // Password reset flow
  final String? resetToken;
  
  // 2FA
  final bool is2faEnabled;
  final bool isSetupPending;
  final int backupCodesRemaining;
  final List<String> backupCodes;
  final String? qrCodeBase64;
  final String? totpSecret;
  final String? provisioningUri;
}
```

**Events & Handlers:**

```
ChangePasswordRequested({oldPassword, newPassword, newPasswordConfirm})
  → POST /users/password/change/
  → emit success("Password changed")

ResetPasswordOtpRequested({email})
  → POST /users/password/reset/request/
  → emit success("OTP sent")

ResetPasswordOtpVerified({email, otp})
  → POST /users/password/reset/verify/
  → emit success(resetToken)

ResetPasswordConfirmed({resetToken, newPassword, newPasswordConfirm})
  → POST /users/password/reset/confirm/
  → emit success("Password reset")

TwoFactorStatusRequested()
  → GET /users/2fa/status/
  → emit success with is2faEnabled, backupCodesRemaining

TwoFactorSetupRequested()
  → POST /users/2fa/setup/
  → emit success with qrCode, secret, provisioningUri

TwoFactorVerifySetupRequested({code})
  → POST /users/2fa/verify-setup/ {code}
  → emit success with backupCodes

TwoFactorDisableRequested({password, code})
  → POST /users/2fa/disable/ {password, code}
  → emit success("2FA disabled")

BackupCodesRegenerateRequested({password})
  → POST /users/2fa/backup-codes/ {password}
  → emit success with new codes
```

### UI Components

**SecurityPage (Dashboard):**
- Change password section (button)
- Reset password section (button)
- 2FA section:
  - Status: Enabled/Disabled
  - Setup button (if disabled)
  - Disable button (if enabled)
  - Backup codes count
  - Regenerate button

**ChangePasswordPage:**
- Old password input (obscure)
- New password input (obscure)
- Confirm password input (obscure)
- Submit button
- Success message

**ResetPasswordPage (Multi-step):**
1. Email input + Request button
2. OTP input + Verify button
3. New passwords + Reset button

**TwoFactorSetupPage:**
- QR code display (via qr_flutter)
- Manual entry field (secret)
- Code input field (6 digits)
- Verify button
- Backup codes display (after success)
- Copy button per code

**TwoFactorSettingsPage:**
- 2FA status toggle/info
- Disable button (with password + code requirement)
- Backup codes count
- Regenerate button (with password)

---

## PROFILE & SETTINGS FEATURE

### AppSettings (`core/settings/app_settings.dart`)

**ChangeNotifier-based settings:**
```dart
class AppSettings extends ChangeNotifier {
  Locale _locale;
  bool _isDarkMode;
  
  Future<void> load()
    → Read from secure storage
  
  Future<void> setLocale(Locale locale)
    → Save to storage, notify listeners
  
  Future<void> toggleDarkMode(bool value)
    → Save to storage, notify listeners
}
```

**Usage in App:**
```dart
MaterialApp.router(
  theme: AppTheme.lightTheme,
  darkTheme: AppTheme.darkTheme,
  themeMode: settings.isDarkMode ? dark : light,
  locale: settings.locale,
)
```

### ProfilePage

**Structure:**
- Profile card (user info from AuthBloc)
- Quick action buttons (4 buttons: appointments, records, favorites, notifications)
- Preferences section:
  - Push notifications toggle (fetched from API, editable)
  - Email notifications toggle (fetched from API, editable)
  - Dark mode toggle (from AppSettings)
  - Language selector (English/العربية)
- Account section:
  - Personal info (navigate to PersonalInfoPage)
  - Payment methods (stub)
  - Security & privacy (navigate to SecurityPage)
  - Notification settings (navigate to NotificationsPage)
- App section:
  - About
  - Terms & conditions
  - Privacy policy
- Logout button

**Notification Preferences API:**
```
GET /profile/
  → {push_notifications, email_notifications, ...}

PATCH /profile/
  {push_notifications: bool}
  or
  {email_notifications: bool}
```

---

## HOME FEATURE

### HomePage

**Layout:**
```
SafeArea(
  ListView(
    HomeHeader()
      ↓ greeting "Hi {firstName}!", date
    HeroCard()
      ↓ gradient card with smile graphic + CTA
    DailyTipSection()
      ↓ fetches via DailyTipBloc
    ChatbotCard()
      ↓ gradient card with bot icon, tap → /chatbot
    UpcomingAppointment()
      ↓ shows next appointment or empty state
    TopDoctors()
      ↓ horizontal scroll of top doctors, tap → doctor detail
  )
)
```

### DailyTipBloc

**Fetches:**
```
GET /tips/daily/
  → {id, title, content}
```

**Cached:** No explicit caching, refetch on each page open.

### TopDoctorsBloc

**Used in:** Home page + elsewhere

**Fetches:**
```
GET /doctors/top/
  → List of doctors
```

### UI Components

**HomeHeader:**
- Greeting text (personalized with user first name)
- Current date

**HeroCard:**
- Gradient background (primary → accent)
- Text "Get Your Smile Checked"
- CTA button or text
- Optional: illustration or icon

**DailyTipCard:**
- Card with tip title + content
- Tap to expand or view full page
- Fallback text if API fails

**UpcomingAppointment:**
- If no upcoming: "Book your first appointment"
- If upcoming: Card showing:
  - Doctor name + image
  - Date + time
  - Status
  - Buttons: View details, Cancel, Complete

**TopDoctors:**
- Horizontal scroll list
- Doctor cards: image, name, rating
- Tap to navigate to `/doctor/{id}`

---

## AI SCAN FEATURE

### AiScanPage

**States:**
```
idle: Show "Start Scan" button
scanning: Show 3-second animation
complete: Show analysis results
```

**UI Components:**

**ScanCard:**
- Large circular button: "Start Scan" or "Scanning..."
- Scanning animation (spinning ring, maybe progress)
- Result display: ✓ or ✗ icon after 3 seconds

**Analysis Results (Post-Scan):**
- Result items displayed as GlassCards:
  - Icon (check or warning) + background color
  - Label (e.g., "Cavities")
  - Description ("No cavities detected")
  - Status badge (Good, Attention, etc.) + color coding

**Example Results:**
1. Cavities - No cavities detected - Good ✓
2. Gum Health - Healthy tissue - Good ✓
3. Enamel - Strong enamel - Good ✓
4. Plaque - Minor buildup - Attention ⚠

**HowItWorks:**
- 3-step explanation (images + text)
- Example: Capture → AI Analysis → Results

**Note:** This is a **mock/demo feature**. No actual API calls for scanning; just local state simulation.

---

## TIPS FEATURE

### HealthTip Entity & Model

**Entity:**
```dart
class HealthTip {
  final String id;
  final String title;
  final String content;
}
```

### DailyTipBloc

**Event:**
```dart
DailyTipFetchRequested()
```

**API:**
```
GET /tips/daily/
  → {id, title, content}
```

### Status Handling

- **Loading:** Show spinner
- **Loaded:** Display tip card
- **Error:** Show fallback tip
- **Initial:** Hide

---

## SHARED COMPONENTS & UTILITIES

### GlassCard

**Glassmorphism widget:**
- Background: Colored with alpha (0.80-0.90)
- Border: Semi-transparent white or dark border
- BackdropFilter: Blur (sigma 12)
- Dark mode aware: Different colors/alpha per theme

**Props:**
```dart
child: Widget
padding: EdgeInsets (default 16)
borderRadius: double (default 16)
onTap: VoidCallback?
```

### SmilixLogo

**Custom-painted "smilix" logo:**
- Text: "smilix" in Comfortaa font
- Below: Custom smile curve (quadratic bezier)
- Configurable: fontSize, color

**Used in:** SplashPage, login page header (sometimes)

### PulseDot

**Animated pulsing circle:**
- Pulsates in/out continuously
- Used as section header indicator
- Color: usually primary blue

### SectionTitle

**Text widget:**
- Uppercase text
- Letter spacing
- Font: labelSmall or micro
- Color: primary (usually)

### GradientIconCircle

**Circular background with icon:**
- Gradient fill
- Icon centered
- Configurable size, icon, gradient colors

---

## LOCALIZATION & I18N

### Supported Languages

- **English** (en) - Default
- **Arabic** (ar) - Right-to-left layout supported

### Implementation

**L10n Files:**
- `lib/l10n/app_localizations.dart` - Generated base
- `lib/l10n/app_localizations_en.dart` - English translations
- `lib/l10n/app_localizations_ar.dart` - Arabic translations

**Usage in Code:**
```dart
AppLocalizations.of(context).buttonLabel  // or via l10n generated getters
```

**App Initialization:**
```dart
MaterialApp.router(
  locale: settings.locale,
  localizationsDelegates: [
    GlobalMaterialLocalizations.delegate,
    GlobalWidgetsLocalizations.delegate,
    GlobalCupertinoLocalizations.delegate,
  ],
  supportedLocales: [Locale('en'), Locale('ar')],
)
```

**Changing Language:**
```dart
settings.setLocale(Locale('ar'));  // Triggers MaterialApp rebuild
```

---

## STATE MANAGEMENT PATTERNS

### BLoC Pattern (flutter_bloc)

**Three Tiers:**
1. **Event** - User action or trigger
2. **BLoC** - Business logic processor
3. **State** - Immutable state snapshot

**Listeners vs Builders:**

```dart
// Listener: For side effects (navigation, snackbars, dialogs)
BlocListener<AuthBloc, AuthState>(
  listener: (context, state) {
    if (state.status == AuthStatus.authenticated) {
      context.go('/home');
    }
  },
  child: /* UI */
)

// Builder: For UI updates
BlocBuilder<AuthBloc, AuthState>(
  builder: (context, state) {
    if (state.status == AuthStatus.loading) {
      return CircularProgressIndicator();
    }
    return Text(state.user?.email ?? '');
  },
)

// Consumer: Both listener + builder
BlocConsumer<AuthBloc, AuthState>(
  listener: (context, state) { /* side effects */ },
  builder: (context, state) { /* UI */ },
)
```

### Global BLoCs

**Global Singletons (initialized at app start):**
- `AuthBloc` - User session state
- `FavoritesBloc` - Favorite doctors (shared across pages)

**Access anywhere:**
```dart
context.read<AuthBloc>()  // Get bloc
context.read<AuthBloc>().add(event)  // Dispatch event
context.watch<AuthBloc>()  // Watch for rebuilds (Builder context only)
```

### Page/Local BLoCs

**Created per page (Factory):**
- `TopDoctorsBloc` - Fetches top doctors
- `AppointmentsBloc` - Appointment list
- `DoctorDetailBloc` - Single doctor detail
- etc.

**Pattern:**
```dart
class SomePage extends StatelessWidget {
  @override
  Widget build(context) {
    return BlocProvider(
      create: (_) => sl<SomeBloc>()
        ..add(SomeFetchRequested()),  // Trigger on creation
      child: BlocBuilder<SomeBloc, SomeState>(
        builder: (context, state) {
          // Rebuild on state change
        },
      ),
    );
  }
}
```

### Equatable for Value Equality

```dart
class User extends Equatable {
  final String id;
  final String email;
  
  @override
  List<Object?> get props => [id, email];
}

// Allows == comparison by value, not reference
User(id: '1', email: 'a@b.com') == User(id: '1', email: 'a@b.com')  // true
```

---

## COMPLETE API ENDPOINTS REFERENCE

### Summary of All Endpoints

```
Authentication:
  POST   /users/register/patient/
  POST   /users/login/
  POST   /users/login/2fa/
  POST   /users/logout/
  GET    /users/token/refresh/

Verification & Password:
  POST   /users/verify/request-otp/
  POST   /users/verify/verify-otp/
  POST   /users/password/reset/request/
  POST   /users/password/reset/verify/
  POST   /users/password/reset/confirm/
  POST   /users/password/change/

Google Auth:
  POST   /users/auth/google/patient/
  POST   /users/auth/google/doctor/

Two-Factor Authentication:
  POST   /users/2fa/setup/
  POST   /users/2fa/verify-setup/
  POST   /users/2fa/disable/
  GET    /users/2fa/status/
  POST   /users/2fa/backup-codes/
  GET    /users/2fa/backup-codes/

User Profile:
  GET    /profile/
  PATCH  /profile/

Doctors:
  GET    /doctors/top/
  GET    /doctors/
  GET    /doctors/{id}/

Categories:
  GET    /categories/

Tips:
  GET    /tips/daily/

Appointments:
  GET    /appointments/
  GET    /appointments/upcoming/
  POST   /appointments/
  PATCH  /appointments/{id}/status/
  POST   /appointments/{id}/review/

Favorites:
  GET    /favorites/
  GET    /favorites/ids/
  POST   /favorites/{id}/toggle/

Medical History:
  GET    /medical-history/
  POST   /medical-history/
  PATCH  /medical-history/

Notifications:
  GET    /notifications/
  PATCH  /notifications/{id}/read/
  PATCH  /notifications/read-all/

Chatbot:
  POST   /chatbot/

Health Check:
  GET    /health/
```

---

## SUMMARY OF KEY IMPLEMENTATION DETAILS FOR REACT WEB PORT

### Critical Points to Replicate

1. **Architecture:**
   - Three-layer clean architecture (Presentation, Domain, Data)
   - Use Either/Result pattern for error handling
   - Service/repository pattern for data access

2. **State Management:**
   - Global state for Auth and Favorites (can use Redux, Zustand, or Context)
   - Page-level state for feature-specific BLoCs
   - Optimistic UI updates (especially for favorites toggle)

3. **API Client:**
   - Auto-refresh tokens on 401 (interceptor pattern)
   - Error parsing & standardized failure objects
   - Timeout & network error handling

4. **Theme:**
   - Dark mode support with context-aware color helpers
   - Two font families: Space Grotesk (headings), Inter (body)
   - Glassmorphism cards with backdrop blur

5. **Routing:**
   - Route guards for auth status
   - Redirect unauthenticated to login
   - Dynamic routes for doctor/:id

6. **Multi-language:**
   - English & Arabic support
   - RTL layout support for Arabic
   - Settings persistence

7. **Forms & Validation:**
   - Robust email/password validation
   - Medical history checkboxes
   - Date/time pickers for appointments

8. **Features Not Directly Testable in Browser:**
   - Secure storage → use localStorage or IndexedDB with encryption
   - Google Sign-In → use web SDK
   - QR code generation → use library (qrcode.react or similar)
   - Notifications → use browser Notifications API

---

This concludes the comprehensive documentation of the Bright Smile Flutter app for React web migration.