# Trey Trizzy Onboarding & Auth System - Detailed Exploration

## 1. Current Signup/Auth Flow

### Entry Points
- **Signup Page**: [app/auth/sign-up/page.tsx](app/auth/sign-up/page.tsx)
- **Login Page**: [app/auth/login/page.tsx](app/auth/login/page.tsx)
- **Callback Handler**: [app/auth/callback/route.ts](app/auth/callback/route.ts)
- **Success Page**: [app/auth/sign-up-success/page.tsx](app/auth/sign-up-success/page.tsx)

### Signup Flow
1. User fills form at `/auth/sign-up` with name, email, password
2. Form submission calls Supabase `auth.signUp()` with:
   - Email & password
   - User metadata: `full_name`, `onboarding_completed: false`
   - Email redirect pointing to `/fan-hub/welcome` (set via `getOnboardingRedirectUrl()`)
3. After signup → redirects to `/auth/sign-up-success?name={firstName}`
4. User confirms email → Supabase redirects to `/auth/callback?code=...&next=/fan-hub/welcome`
5. Callback handler exchanges code for session, then redirects to `/fan-hub/welcome` (or fallback to `/fan-access`)

**Key Code** ([app/auth/sign-up/page.tsx](app/auth/sign-up/page.tsx#L20-L30)):
```typescript
function getOnboardingRedirectUrl(origin: string) {
  const baseRedirect =
    process.env.NEXT_PUBLIC_DEV_SUPABASE_REDIRECT_URL ??
    `${origin}/auth/callback`
  const redirectUrl = new URL(baseRedirect)
  redirectUrl.searchParams.set('next', '/fan-hub/welcome')
  return redirectUrl.toString()
}
```

### What Happens After Signup
- Supabase auth trigger automatically creates a profile row via `handle_new_user()` function
- User is sent to `/fan-hub/welcome` where the onboarding component appears
- If onboarding is not completed, middleware forces user back to `/fan-hub/welcome`
- Once completed, user can access full `/fan-hub` experience

### Google Sign-In
- Login page has Google OAuth button
- Uses same `getOnboardingRedirectUrl()` to ensure new Google users go through onboarding
- Authenticated via `auth.signInWithOAuth({ provider: 'google' })`

---

## 2. Existing Onboarding Logic

### Primary Onboarding Component
**File**: [components/fan-hub/first-time-onboarding.tsx](components/fan-hub/first-time-onboarding.tsx)

### Onboarding Flow (4 Steps)
1. **Welcome Step** (`welcome`) - Introduction & context
2. **Identity Step** (`identity`) - Name, handle, avatar upload
3. **Preferences Step** (`preferences`) - Vibe, priority, connection, interests
4. **Arrival Step** (`arrival`) - Celebration & summary

### Onboarding Route
- **Route**: [app/fan-hub/welcome/page.tsx](app/fan-hub/welcome/page.tsx)
- **Entry Guard**: Only shows if `user.user_metadata.onboarding_completed !== true`
- **Redirect After**: Redirects to `/fan-hub` once completed

### Onboarding Data Saved
**Endpoint**: [app/api/user/onboarding/route.ts](app/api/user/onboarding/route.ts)
- Saved to Supabase `auth.user.user_metadata` (not a separate table)
- Fields stored:
  - `onboarding_completed: true`
  - `onboarding_completed_at: ISO string`
  - `onboarding_vibe: string`
  - `onboarding_priority: string`
  - `onboarding_connection: string`
  - `onboarding_interests: string[]`

---

## 3. Fan Hub Structure

### Main Fan Hub Page
**File**: [app/fan-hub/page.tsx](app/fan-hub/page.tsx)

### What It Shows
After onboarding, `/fan-hub` displays:
- **Hero Section**: Personalized greeting based on user's `onboarding_priority`
- **Profile Manager Widget**: Shows user's current profile info with completion %
- **Quick Navigation Cards** (4 cards):
  - Vault - Exclusive tracks/downloads
  - Videos - Official music videos & behind-scenes
  - Listen - Stream all music
  - Stories - Notes & writing

### Rendering Details
- Fetches current user and their profile from Supabase
- Reads onboarding preferences from `user.user_metadata` to personalize content
- Uses `useRouter` for client navigation
- Shows `<ProfileManager />` component for account settings

### Personalized Content Based on Priority
```typescript
const personalizedHeroCopy = onboardingPriority === 'Hear new music first'
  ? 'This is your front-row lane for records before the public momentum hits.'
  : onboardingPriority === 'Get the private drops'
  ? '...' // Different copy for each priority
```

---

## 4. User Profile Storage

### Profiles Table Schema
**File**: [scripts/001_create_profiles.sql](scripts/001_create_profiles.sql)

```sql
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique,
  display_name text,
  full_name text,
  avatar_url text,
  bio text,
  is_admin boolean default false,
  is_day_one boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);
```

### Dual Storage Strategy
**Profile Data** (in `profiles` table):
- `id` - UUID matching auth.users
- `username` - Unique handle, normalized (lowercase, no special chars)
- `display_name` - Public display name
- `full_name` - User's full name
- `avatar_url` - Profile picture URL
- `bio` - User bio
- `is_admin`, `is_day_one` - Flags
- `created_at`, `updated_at` - Timestamps

**Onboarding Data** (in `auth.users.user_metadata`):
- `onboarding_completed` - Boolean flag
- `onboarding_completed_at` - Timestamp
- `onboarding_vibe` - Selected vibe
- `onboarding_priority` - Selected priority
- `onboarding_connection` - Selected connection
- `onboarding_interests` - String array
- `full_name` - From signup form

### Why This Structure?
- **Profiles table**: Queryable for public profile displays, comments, social features
- **Auth metadata**: User's private preferences & completion state (part of Supabase auth)

---

## 5. Existing Profile/Preferences Data Structure

### Onboarding Preferences Options

#### Vibe Options (3 choices)
```typescript
const vibeOptions = [
  {
    value: 'late-night-cinematic',
    label: 'Late-night cinematic',
    description: 'Moody, immersive, and close to the emotional center of the records.',
  },
  {
    value: 'first-listen-energy',
    label: 'First-listen energy',
    description: 'You want the feeling of hearing the move before the rest of the world does.',
  },
  {
    value: 'artist-world-access',
    label: 'Artist-world access',
    description: 'You care about getting closer to Trey, not just consuming the content.',
  },
]
```

#### Priority Options (4 choices)
```typescript
const priorityOptions = [
  'Hear new music first',
  'Get the private drops',
  'Stay close to the rollout story',
  'Watch visuals and artist moments',
]
```

#### Connection Options (4 choices)
```typescript
const connectionOptions = [
  'Music first',
  'Visual world',
  'Members-only access',
  'Artist connection',
]
```

#### Interest Tags (6 max, selected from)
```typescript
const interestOptions = [
  'Early releases',
  'Vault exclusives',
  'Behind-the-scenes notes',
  'Visual rollouts',
  'Member downloads',
  'Direct updates',
]
```

### Profile Fields Summary
| Field | Type | Storage | Editable | Example |
|-------|------|---------|----------|---------|
| `display_name` | string (60 char max) | profiles table | Yes | "John Smith" |
| `username` | string unique (30 char max) | profiles table | Yes | "john-smith-42" |
| `avatar_url` | text URL | profiles table | Yes | "https://blob.vercel.com/..." |
| `bio` | text | profiles table | Yes (not currently used in UI) | Empty |
| `onboarding_vibe` | string (40 char max) | auth.user_metadata | Yes (in onboarding) | "late-night-cinematic" |
| `onboarding_priority` | string (60 char max) | auth.user_metadata | Yes (in onboarding) | "Hear new music first" |
| `onboarding_connection` | string (60 char max) | auth.user_metadata | Yes (in onboarding) | "Music first" |
| `onboarding_interests` | string[] (max 6 items) | auth.user_metadata | Yes (in onboarding) | ["Early releases", "Direct updates"] |

---

## 6. Middleware & Redirects for Onboarding

### Main Middleware File
**File**: [lib/supabase/middleware.ts](lib/supabase/middleware.ts)

### Onboarding Gating Logic
```typescript
// If user tries to access /fan-hub/* but isn't on /fan-hub/welcome AND
// hasn't completed onboarding → redirect to /fan-hub/welcome
if (
  user &&
  request.nextUrl.pathname.startsWith('/fan-hub') &&
  !request.nextUrl.pathname.startsWith(onboardingRoute) &&
  !hasCompletedOnboarding(user.user_metadata?.onboarding_completed)
) {
  const url = request.nextUrl.clone()
  url.pathname = onboardingRoute
  url.search = ''
  return NextResponse.redirect(url)
}
```

### Auth Callback Redirect Logic
**File**: [app/auth/callback/route.ts](app/auth/callback/route.ts#L10-L37)

```typescript
export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl
  const code = searchParams.get('code')
  const requestedNext = searchParams.get('next')

  const next = requestedNext && requestedNext.startsWith('/')
    ? requestedNext
    : '/fan-access'

  if (code) {
    const supabase = await createClient()
    const { error } = await supabase.auth.exchangeCodeForSession(code)

    if (!error) {
      const { data: { user } } = await supabase.auth.getUser()

      if (user && !hasCompletedOnboarding(user.user_metadata?.onboarding_completed) && next === '/fan-hub/welcome') {
        return NextResponse.redirect(`${origin}/fan-hub/welcome`)
      }

      return NextResponse.redirect(`${origin}${next}`)
    }
  }

  return NextResponse.redirect(`${origin}/auth/error`)
}
```

### Login Redirect Logic
**File**: [app/auth/login/page.tsx](app/auth/login/page.tsx#L70-L90)

After successful password login:
```typescript
router.push(
  hasCompletedOnboarding(data.user?.user_metadata?.onboarding_completed)
    ? '/fan-access'
    : '/fan-hub/welcome',
)
```

### Protected Routes
Routes that require authentication:
- `/dashboard` - Not fully implemented yet
- `/fan-hub/*` - Requires login (except `/fan-hub/welcome` if onboarding incomplete)
- `/fan-access/premium` - Not fully visible

### Guest-Only Routes (redirect if logged in)
- `/auth/login` → redirects to `/fan-hub` or `/fan-hub/welcome`
- `/auth/sign-up` → redirects to `/fan-hub` or `/fan-hub/welcome`

---

## 7. UI Patterns & Component Library

### UI Component Library
**Location**: [components/ui/](components/ui/)

### Core Components Used in Onboarding

#### Input/Form Elements
- **[Button](components/ui/button.tsx)** - Primary actions, variants: default, outline, ghost, link
- **[Input](components/ui/input.tsx)** - Text fields for name, email, password, handle
- **[Label](components/ui/label.tsx)** - Form field labels
- **[Checkbox](components/ui/checkbox.tsx)** - Interest selection, marketing opt-in
- **[RadioGroup](components/ui/radio-group.tsx)** - Vibe/priority/connection selection
- **[Card](components/ui/card.tsx)** - Content containers

#### Layout & Presentation
- **[Badge](components/ui/badge.tsx)** - Status indicators, tags
- **[Avatar](components/ui/avatar.tsx)** - Profile pictures
- **[Progress](components/ui/progress.tsx)** - Onboarding step progress bar
- **[Separator](components/ui/separator.tsx)** - Visual dividers

#### Feedback & Modals
- **[Dialog](components/ui/dialog.tsx)** - Modals for confirmations
- **[Alert](components/ui/alert.tsx)** - Error/success messages
- **[Toaster](components/ui/toaster.tsx)** - Toast notifications

### Design System / Styling
- **Framework**: Tailwind CSS with custom theme
- **Theme Colors**: Dark theme with accent colors
- **Spacing**: Custom border-radius (e.g., `rounded-[1.6rem]` for large cards)
- **Typography**: `font-serif` for headings, custom font weights

### Form Styling Examples

#### Standard Input Field
```tsx
<Input
  id="name"
  type="text"
  placeholder="What should Trey call you?"
  value={name}
  onChange={(e) => setName(e.target.value)}
  className="h-12 rounded-lg border-border/50 bg-secondary"
  disabled={isLoading}
/>
```

#### Card Container
```tsx
<div className="rounded-[1.6rem] border border-accent/20 bg-accent/8 p-6 shadow-xl-dark">
  {/* content */}
</div>
```

#### Button Styling
```tsx
<Button
  className="h-12 w-full rounded-full bg-foreground text-background hover:bg-foreground/90"
  disabled={isLoading}
>
  Sign up
</Button>
```

### Component Composition Pattern
- Cards use `border-accent/20 bg-accent/8` for accent highlights
- Secondary content boxes use `border-white/10 bg-white/[0.03]`
- Buttons have consistent heights (h-12, h-14) and rounded-full styling
- Icons from `lucide-react` paired with Tailwind styling

### Animation & Interactivity
- Loading states with `<Loader2 className="animate-spin" />`
- Smooth transitions: `transition-all duration-300`
- Hover effects: `hover:scale-[1.02] hover:shadow-lg-dark`
- State visibility: Conditional rendering based on loading/error/success

---

## API Endpoints for Onboarding

### Profile Update Endpoint
**File**: [app/api/user/me/route.ts](app/api/user/me/route.ts)
- **GET**: Fetch current user profile
- **PUT**: Update display_name, username, avatar_url
  - Validates username uniqueness
  - Normalizes username (lowercase, special chars removed)
  - Upserts to profiles table

### Onboarding Complete Endpoint
**File**: [app/api/user/onboarding/route.ts](app/api/user/onboarding/route.ts)
- **POST**: Mark onboarding as complete
  - Validates and sanitizes vibe, priority, connection, interests
  - Updates `auth.users.user_metadata`
  - Sets `onboarding_completed: true`

### Upload Endpoint (for avatars)
**File**: [app/api/upload/route.ts](app/api/upload/route.ts) - Used during identity step
- Handles file upload to blob storage
- Returns URL for avatar_url field

---

## Key Files Summary

| File | Purpose |
|------|---------|
| [app/auth/sign-up/page.tsx](app/auth/sign-up/page.tsx) | Signup form & email registration |
| [app/auth/login/page.tsx](app/auth/login/page.tsx) | Login form & Google OAuth |
| [app/auth/callback/route.ts](app/auth/callback/route.ts) | Email confirmation handler |
| [app/auth/sign-up-success/page.tsx](app/auth/sign-up-success/page.tsx) | Post-signup confirmation page |
| [app/fan-hub/welcome/page.tsx](app/fan-hub/welcome/page.tsx) | Onboarding entry point |
| [app/fan-hub/page.tsx](app/fan-hub/page.tsx) | Main fan hub after onboarding |
| [components/fan-hub/first-time-onboarding.tsx](components/fan-hub/first-time-onboarding.tsx) | 4-step onboarding form |
| [components/fan-hub/profile-manager.tsx](components/fan-hub/profile-manager.tsx) | Profile edit component in fan-hub |
| [app/api/user/me/route.ts](app/api/user/me/route.ts) | Profile CRUD endpoint |
| [app/api/user/onboarding/route.ts](app/api/user/onboarding/route.ts) | Onboarding completion endpoint |
| [lib/supabase/middleware.ts](lib/supabase/middleware.ts) | Auth & onboarding redirects |
| [scripts/001_create_profiles.sql](scripts/001_create_profiles.sql) | Profiles table schema |

---

## Current State Summary

✅ **Implemented**:
- Full email + password signup/login
- Google OAuth integration
- 4-step first-time onboarding
- Profile data (name, handle, avatar)
- Onboarding preferences (vibe, priority, connection, interests)
- Middleware-based onboarding gating
- Profile management in fan-hub
- Avatar upload with blob storage
- Personalized hero copy based on priority
- Unique username validation

⚠️ **Notes**:
- Onboarding data stored in auth.user_metadata (not as separate table)
- Profile manager is available in fan-hub but not shown by default in current UI
- Bio field exists in schema but not used in UI
- Preferences (vibe, priority, etc.) not actively used to personalize feed yet (setup ready for implementation)
