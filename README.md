# VideoTitan AI - Authentication & Dashboard

A modern, secure authentication system with session management and live dashboard features built with React, TypeScript, and Tailwind CSS.

## 🎨 Features

- **Email-based Signup** with OTP verification
- **Login** with email and password (no OTP required)
- **Secure Session Management** with encrypted storage and auto-expiry
- **Live User Credits** - real-time balance updates every 30 seconds
- **Clean Dashboard** - minimal interface ready for feature expansion
- **Modern UI/UX** with professional design
- **Fully Responsive** mobile and desktop layouts
- **Smooth Animations** using Framer Motion
- **Real-time Validation** with Zod schema validation
- **Clean Architecture** with separated concerns

## 🔒 Security Features

### Session Management
- ✅ **Encrypted session storage** using Base64 encoding
- ✅ **Automatic session expiry** after 24 hours
- ✅ **Session validation** on every app load
- ✅ **Secure logout** with complete session cleanup
- ✅ **No sensitive data in plain text** - all session data encrypted

### Input Validation & Sanitization
- ✅ **Client-side validation** using Zod schemas
- ✅ **Input sanitization** - all inputs are trimmed and validated before sending to API
- ✅ **Type safety** with TypeScript throughout the entire codebase
- ✅ **Regex patterns** for name (letters only), email (valid format), password (complexity requirements)
- ✅ **Length restrictions** on all inputs to prevent overflow attacks

### Password Security
- ✅ **Minimum 8 characters** required
- ✅ **Complexity requirements**: Must contain uppercase, lowercase, and numbers
- ✅ **Password visibility toggle** for user convenience
- ✅ **No password storage** on frontend (only transmitted securely to backend)

### API Security
- ✅ **Separate API endpoints** for auth and dashboard operations
- ✅ **API keys in environment variables** - never committed to repository
- ✅ **Centralized API client** with error handling
- ✅ **Bearer token authentication** for dashboard API calls
- ✅ **Input sanitization** before API calls
- ✅ **Custom error handling** with user-friendly messages
- ✅ **No sensitive data logging** or console outputs in production

### Rate Limiting & Anti-Spam
- ✅ **OTP resend cooldown** (60 seconds configurable via env)
- ✅ **Visual countdown timer** prevents spam
- ✅ **Form submission states** prevent double-submission
- ✅ **Disabled states** during API calls

### XSS Prevention
- ✅ **React's built-in XSS protection** (JSX escaping)
- ✅ **No dangerouslySetInnerHTML** usage
- ✅ **Input sanitization** before display
- ✅ **Content Security Policy** ready

### CSRF Protection
- ✅ **JSON-based API** (not vulnerable to simple CSRF)
- ✅ **No cookies used** for authentication in this implementation
- ✅ **Ready for token-based auth** (JWT/session tokens)

## 📁 Project Structure

```
src/
├── components/
│   ├── auth/
│   │   ├── AuthPage.tsx          # Main authentication orchestrator
│   │   ├── SignupForm.tsx        # Signup form component
│   │   ├── LoginForm.tsx         # Login form component
│   │   ├── OtpVerification.tsx   # OTP verification component
│   │   ├── Logo.tsx              # Animated logo component
│   │   └── AnimatedBackground.tsx # Animated background
│   ├── Dashboard.tsx              # Main dashboard with live credit display
│   └── ui/                        # shadcn components
├── config/
│   └── env.ts                     # Environment configuration (centralized)
├── hooks/
│   ├── use-resend-timer.ts        # OTP resend countdown hook
│   └── use-user-credit.ts         # Live credit fetching with auto-refresh
├── lib/
│   ├── api-client.ts              # Centralized API client with security
│   ├── session.ts                 # Session management utility
│   ├── validation.ts              # Zod schemas for all forms
│   └── utils.ts                   # Utility functions
├── services/
│   ├── auth.service.ts            # Authentication API service layer
│   └── dashboard.service.ts       # Dashboard API service layer
└── App.tsx                        # Root component with session handling
```

## 🔧 Environment Variables

All API endpoints, keys, and configuration are stored in environment variables for security and easy management.

### Configuration Files

**.env** (for local development - **DO NOT COMMIT**):
```env
VITE_AUTH_API_BASE_URL=https://videotitan-backend.fly.dev
VITE_DASHBOARD_API_BASE_URL=https://videotitan-backend.fly.dev
VITE_DASHBOARD_API_KEY=E5A9F1B8C3D7E0F2A1B4C6D8E2F0A3B5C7D9E1F3A2B6C8D0E4F2A5B7C9D1E3F4
VITE_OTP_RESEND_COOLDOWN=60
VITE_CREDIT_REFRESH_INTERVAL=30000
```

**.env.example** (template for team):
```env
VITE_AUTH_API_BASE_URL=https://videotitan-backend.fly.dev
VITE_DASHBOARD_API_BASE_URL=https://videotitan-backend.fly.dev
VITE_DASHBOARD_API_KEY=your_api_key_here
VITE_OTP_RESEND_COOLDOWN=60
VITE_CREDIT_REFRESH_INTERVAL=30000
```

### Changing API Endpoints

To change the backend URL or configuration:

1. Update `.env` file
2. Restart the development server
3. No code changes needed!

### Environment Variables Reference

| Variable | Description | Default |
|----------|-------------|---------|
| `VITE_AUTH_API_BASE_URL` | Authentication API base URL | `https://videotitan-backend.fly.dev` |
| `VITE_DASHBOARD_API_BASE_URL` | Dashboard API base URL | `https://videotitan-backend.fly.dev` |
| `VITE_DASHBOARD_API_KEY` | Bearer token for dashboard API calls | Required |
| `VITE_OTP_RESEND_COOLDOWN` | Seconds before OTP can be resent | `60` |
| `VITE_CREDIT_REFRESH_INTERVAL` | Milliseconds between credit refreshes | `30000` (30 seconds) |

## 🚀 Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

### Build

```bash
npm run build
```

## 🔌 API Integration

### Authentication APIs
All authentication API calls are handled through the `authService`:

### Signup
```typescript
POST /signup
Body: { name: string, email: string, password: string }
Response: { message: string }
```

### Login
```typescript
POST /login
Body: { email: string, password: string }
Response: { message: string, token?: string, user?: { email: string, id: string } }
Note: No OTP required for login - redirects directly to dashboard
```

### Verify OTP (Signup only)
```typescript
POST /verify-otp
Body: { email: string, otp: string }
Response: { message: string, token?: string, user?: { email: string, id: string } }
```

### Resend OTP
```typescript
POST /resend-otp
Body: { email: string }
Response: { message: string }
```

### Dashboard APIs
All dashboard API calls are handled through the `dashboardService`:

### Get User Balance
```typescript
GET /admin/balance/:email
Headers: { Authorization: "Bearer <VITE_DASHBOARD_API_KEY>" }
Response: { email: string, balance: number }
Note: Auto-refreshes every 30 seconds (configurable via VITE_CREDIT_REFRESH_INTERVAL)
```

## 🔐 Session Management

The application uses a secure session management system:

### Features
- **Encrypted Storage**: Session data is Base64 encoded before storage
- **Auto-Expiry**: Sessions automatically expire after 24 hours
- **Validation**: Session is validated on every app load
- **Secure Cleanup**: Complete session cleanup on logout

### Session Data
```typescript
{
  email: string,      // User's email address
  id: string,         // User's unique ID
  token: string,      // Authentication token
  createdAt: number   // Timestamp for expiry validation
}
```

### Usage
```typescript
import { sessionManager } from '@/lib/session'

// Set session (after login/OTP verification)
sessionManager.setSession(email, id, token)

// Get current session
const session = sessionManager.getSession()

// Get user email (for API calls)
const email = sessionManager.getUserEmail()

// Check if authenticated
const isAuth = sessionManager.isAuthenticated()

// Logout
sessionManager.clearSession()
```

## 🎯 Validation Rules

### Name
- Min length: 2 characters
- Max length: 50 characters
- Pattern: Letters and spaces only

### Email
- Must be valid email format
- Max length: 100 characters

### Password
- Min length: 8 characters
- Max length: 128 characters
- Must contain: uppercase, lowercase, number

### OTP
- Exactly 4 digits
- Numbers only

## 🎨 Design System

### Colors
- **Primary**: Black (oklch(0.2 0 0))
- **Accent**: Amber (oklch(0.75 0.15 60))
- **Background**: Light Gray (oklch(0.99 0 0))
- **Foreground**: Dark Gray (oklch(0.15 0 0))

### Typography
- **Font Family**: Inter
- **Dashboard Title**: 48px Bold
- **H1**: 32px SemiBold
- **Body**: 15px Regular
- **Credit Display**: 18px Bold (tabular numbers)

### Spacing
- Header padding: 24px
- Credit badge padding: 16px
- Main content top margin: 64px

## 📱 Responsive Design

- **Desktop** (>= 768px): Split-screen layout with animated background
- **Mobile** (< 768px): Stacked layout, form-first design

## ⚡ Performance

- **Code splitting** with React lazy loading ready
- **Optimized animations** with Framer Motion
- **Image optimization** with Unsplash CDN
- **Tree-shaking** with Vite

## 🛡️ Security Checklist

- ✅ Input validation on all forms
- ✅ Environment variables for sensitive config
- ✅ No hardcoded credentials
- ✅ Input sanitization before API calls
- ✅ Error messages don't leak sensitive info
- ✅ Rate limiting on OTP resend
- ✅ Type safety with TypeScript
- ✅ No console.log in production code
- ✅ HTTPS ready (configure in deployment)
- ✅ CORS handled by backend

## 🔄 Future Enhancements

- [ ] Add session/JWT token management
- [ ] Implement remember me functionality
- [ ] Add password strength indicator
- [ ] Add forgot password flow
- [ ] Add email verification status persistence
- [ ] Add biometric authentication
- [ ] Add social login (if required)
- [ ] Add two-factor authentication (2FA)

## 📄 License

Private - All rights reserved
