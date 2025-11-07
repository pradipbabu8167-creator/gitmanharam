# Planning Guide

A secure, modern authentication system with email-based OTP verification that connects to VideoTitan AI backend API, featuring session management, live credit tracking, and a clean dashboard interface for video creation.

**Experience Qualities**:
1. **Trustworthy** - Secure session management with encrypted storage and timeout protection
2. **Effortless** - Smooth authentication flow with automatic credit updates and clear feedback
3. **Professional** - Clean, minimal dashboard design focused on content and functionality

**Complexity Level**: Light Application (multiple features with basic state)
  - Authentication with session management, live API integration for user data, and expandable dashboard architecture

## Essential Features

### Secure Session Management
- **Functionality**: Encrypted session storage with automatic timeout and validation
- **Purpose**: Protect user data and maintain secure authentication state
- **Trigger**: User login or OTP verification
- **Progression**: Authentication → Encrypt session data → Store locally → Validate on load → Clear on logout/timeout
- **Success criteria**: Sessions persist across page refreshes, expire after 24 hours, clear completely on logout

### Email Signup with OTP Verification
- **Functionality**: Collects name, email, and password, sends OTP to email for verification
- **Purpose**: Secure user registration with email confirmation
- **Trigger**: User clicks "Create account" or "Sign up" button
- **Progression**: Enter credentials → Submit → Receive OTP email → Enter verification code → Session created → Redirect to dashboard
- **Success criteria**: User receives OTP email, successfully verifies code, session established, redirected to dashboard

### Login with Email/Password
- **Functionality**: Authenticates existing users with email and password, no OTP required
- **Purpose**: Quick access for returning users
- **Trigger**: User clicks "Log in" button
- **Progression**: Enter email/password → Submit → Authentication → Session created → Dashboard
- **Success criteria**: Valid credentials authenticate directly to dashboard, invalid credentials show clear error messages

### Live User Credit Display
- **Functionality**: Real-time credit balance fetched from backend API and auto-refreshed every 30 seconds
- **Purpose**: Keep users informed of their available credits for video generation
- **Trigger**: Dashboard load and periodic refresh
- **Progression**: Dashboard loads → Fetch credit from API → Display → Auto-refresh every 30s → Update display on change
- **Success criteria**: Credits display accurately, update automatically without user action, show loading/error states gracefully

### Clean Dashboard Interface
- **Functionality**: Minimal, focused dashboard with tabbed navigation (Home, Models Inference, Inference Output)
- **Purpose**: Provide a clean starting point for video creation features with organized sections
- **Trigger**: Successful authentication
- **Progression**: Login → Dashboard loads → Display user email → Show credits → Navigate between tabs
- **Success criteria**: Dashboard loads quickly, displays user context, credit info visible, smooth tab transitions, logout available

### Inference Output Gallery with Filters
- **Functionality**: Display all AI-generated outputs with filtering by media type (All, Images, Videos, Audio, Other), featuring intelligent caching for instant load times
- **Purpose**: Organized view of all user-created content with easy filtering and navigation, providing near-instant access on subsequent visits
- **Trigger**: User clicks "Inference Output" tab
- **Progression**: Check cache → Load cached data instantly if available → Display in grid → Refresh in background → Filter by type → Click for details → View/download
- **Success criteria**: All completed outputs shown, filters work instantly, counts accurate, smooth grid animations, cached data loads immediately (< 100ms), background refresh happens transparently

### Secure Output Detail View
- **Functionality**: Full-page detailed view with protected media display and secure download
- **Purpose**: Allow users to view outputs clearly while protecting content from unauthorized copying
- **Trigger**: User clicks any output card
- **Progression**: Click output → Full page loads → View details → Navigate files → Download securely → Return to grid
- **Success criteria**: Media displays correctly, details visible, right-click disabled, URLs hidden, download works, back navigation smooth

### Protected Content Security
- **Functionality**: Multi-layer protection preventing URL copying, right-click, drag, and keyboard shortcuts
- **Purpose**: Protect user-generated content from easy extraction or unauthorized distribution
- **Trigger**: Any media display (grid or detail view)
- **Progression**: Media loads → Apply protections → Monitor interactions → Block unauthorized access
- **Success criteria**: Right-click disabled, drag prevented, keyboard shortcuts blocked, URLs never exposed, download only through button

### Integrated Download System
- **Functionality**: Secure blob-based download with proper file naming and progress feedback
- **Purpose**: Provide authorized way to download outputs without exposing URLs
- **Trigger**: User clicks download button in detail view
- **Progression**: Click download → Fetch file → Create blob → Generate filename → Save locally → Notify success
- **Success criteria**: Downloads work reliably, files named properly, loading state shown, success/error feedback clear

### Intelligent Caching System
- **Functionality**: Client-side persistence of inference outputs using Spark KV storage with background refresh
- **Purpose**: Instant page loads for returning users while keeping data fresh
- **Trigger**: First load saves outputs to cache; subsequent loads read from cache
- **Progression**: Load page → Check cache → Display cached data instantly → Refresh in background → Update with fresh data → Cache expires after 10 minutes
- **Success criteria**: First visit loads from API, subsequent visits load instantly from cache, background refresh updates silently, cache indicator shows when data is from cache, no loading spinner for cached data

### Organized Environment Configuration
- **Functionality**: All API endpoints and keys stored in .env file with separate auth and dashboard configurations
- **Purpose**: Security, maintainability, and easy deployment configuration
- **Trigger**: Application initialization
- **Progression**: Load env vars → Validate required values → Use throughout application
- **Success criteria**: All sensitive data in .env, separate endpoints for auth vs dashboard APIs, documented in .env.example

## Edge Case Handling
- **Session Expiry**: Automatic logout after 24 hours with clear message
- **Network Failures**: Toast notifications for connection errors with retry options for credit fetching
- **Invalid Credentials**: Clear error messages with actionable guidance
- **Credit Fetch Errors**: Retry button displayed, auto-retry on interval
- **API Key Issues**: Graceful error handling with console logging for debugging
- **Missing Session**: Automatic redirect to login page
- **Empty Inference Results**: Helpful empty state with guidance
- **Failed Downloads**: Toast notifications with error details
- **Media Load Failures**: Graceful fallback with status indicators
- **Filter Empty States**: Clear messaging when no results match filter
- **Multi-file Navigation**: Smooth pagination between multiple outputs
- **Protected Content Bypass Attempts**: Multiple layers of prevention
- **Cache Staleness**: Cache expires after 10 minutes, background refresh keeps data fresh
- **First-time Load Without Cache**: Normal API loading state shown
- **Background Refresh Failures**: Silent failure with cached data still shown, console logging for debugging

## Design Direction
The design should feel professional, clean, and minimal—focused on functionality rather than decoration. Dashboard provides a calm, spacious canvas for future features with live data updates that feel responsive and instant.

## Color Selection
Custom palette - Minimal, professional grayscale scheme with warm amber accents for credit display.

- **Primary Color**: Black (#000000 / oklch(0.2 0 0)) - Professional, authoritative, clear CTAs
- **Secondary Colors**: Light grays for backgrounds and subtle UI elements
- **Accent Color**: Amber (#F59E0B / oklch(0.75 0.15 60)) - Credit display, positive highlights
- **Foreground/Background Pairings**:
  - Background (Light Gray #FAFAFA): Dark text (#0F172A) - Ratio 15.2:1 ✓
  - Card (White #FFFFFF): Dark text (#0F172A) - Ratio 15.8:1 ✓
  - Primary (Black #000000): White text (#FFFFFF) - Ratio 21:1 ✓
  - Accent (Amber #F59E0B): White text (#FFFFFF) - Ratio 4.7:1 ✓
  - Credit Badge (Amber-50 #FFFBEB): Amber-600 text (#D97706) - Ratio 8.2:1 ✓

## Font Selection
Clean, professional sans-serif with excellent screen legibility - using Inter for consistency across all UI elements.

- **Typographic Hierarchy**:
  - H1 (Dashboard Title): Inter Bold/48px/tight letter spacing
  - H2 (Section Headers): Inter SemiBold/32px/tight spacing
  - Body (Form labels, text): Inter Regular/15px/relaxed line height (1.5)
  - Credit Display: Inter Bold/18px/tabular numbers
  - Small (Helper text): Inter Regular/14px/relaxed spacing
  - Button Text: Inter Medium/15px/normal spacing

## Animations
Minimal, purposeful animations that enhance clarity—smooth number transitions for credit updates, subtle fade-ins for dashboard content, and clean transitions between authentication states.

- **Purposeful Meaning**: Motion communicates successful authentication, credit updates, and state changes
- **Hierarchy of Movement**: Credit numbers animate on update, dashboard fades in smoothly, buttons have subtle hover states

## Component Selection

- **Components**:
  - `Button` - Logout, actions, filters, downloads (shadcn)
  - `Skeleton` - Loading state for credit display and outputs (shadcn)
  - `Card` - Output grid items and detail containers (shadcn)
  - `Badge` - Status indicators, filter counts, media types (shadcn)
  - `Tabs` - Dashboard navigation (custom implementation)
  - Custom credit badge component with live data hook
  - Clean header with logo and user context
  - Session manager utility for secure storage
  - Custom hooks for credit fetching with auto-refresh
  - Output grid with animations and filters
  - Full-page detail view with protected media
  - Secure download system with blob handling
  - Spark KV storage for client-side caching

- **Customizations**:
  - `useUserCredit` - Custom hook for fetching and auto-refreshing credit data
  - `sessionManager` - Utility for encrypted session storage and validation
  - `InferenceDetailView` - Full-page component for output details
  - `InferenceOutput` - Grid view with filters, security, and intelligent caching
  - Protected media components with context menu prevention
  - Blob-based download with proper file naming
  - Organized service layer separating auth and dashboard API calls
  - Environment configuration with validation
  - KV-based caching with background refresh mechanism

- **States**:
  - Credit Display: Loading (skeleton), Success (animated number), Error (retry button)
  - Dashboard: Loading, Authenticated, Error
  - Session: Valid, Expired, Invalid
  - Inference Grid: Loading (skeletons), Loaded (grid), Empty (helpful message), Error (retry), Cached (instant display), Refreshing (background update)
  - Detail View: Viewing, Downloading, Navigating
  - Filters: All selected states with counts
  - Media: Loading, Loaded, Protected, Error

- **Icon Selection**:
  - `VideoCamera` - Branding, video features, video outputs
  - `Coins` - Credit display
  - `SignOut` - Logout action
  - `ArrowClockwise` - Retry/refresh
  - `Envelope`, `Lock`, `Eye` - Auth forms (existing)
  - `House` - Home tab
  - `Cube` - Models Inference tab
  - `StackSimple` - Inference Output tab
  - `ImageIcon` - Image outputs and filter
  - `MusicNote` - Audio outputs and filter
  - `File` - Other file types and filter
  - `FunnelSimple` - All filter option
  - `ArrowLeft` - Back navigation
  - `DownloadSimple` - Secure download
  - `Warning`, `CheckCircle`, `SpinnerGap` - Status indicators

- **Spacing**: Generous spacing for clarity - header padding 24px, credit badge 16px padding, main content 64px top margin

- **Mobile**: Header stays sticky, credit badge scales responsively, dashboard content maintains readability, all interactions remain accessible, filters scroll horizontally, grid adjusts to single column, detail view optimized for mobile, download button accessible, tabs scroll smoothly
