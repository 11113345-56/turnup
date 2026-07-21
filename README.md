# TurnUp — PWA Starter

Your campus events app. Splash screen → 3-slide onboarding → Sign in, built with React + Vite + TypeScript + Tailwind, PWA-ready.

## What's included

- **Splash** (`/`) — logo, "TURNUP" shakes left/right once then settles, pulsing radar rings, auto-advances after 3s.
- **Onboarding** (`/onboarding`) — 3 slides (Campus Events / Party Radar / Verified & Secure), swipeable via Next, Skip goes straight to Sign in.
- **Sign In** (`/signin`) — role tabs (Attendee/Organiser/Provider), email + password, Google + **Biometrics** (replaces Student Portal).

## Changes from your screenshots

- All emoji icons (🎉📡🔒) replaced with clean `lucide-react` line icons in gradient badges.
- Slide 1's seated-audience photo replaced with an illustrated crowd scene (raised hands, stage lights, confetti) — reads as "people having fun" without using a stock photo.
- Slides 2 & 3 also use illustrations instead of photos (no real, identifiable people used in image assets — worth keeping in mind for any real photos you add later, especially for a sign-in screen).
- "Student Portal" swapped for a **Biometrics** button (uses a fingerprint icon; wire it up to WebAuthn/passkeys when you add a backend).

## Setup

```bash
npm install
npm run dev
```

Open the printed local URL (defaults to `http://localhost:5173`) — resize your browser to mobile width or open dev tools' device toolbar to see it as intended.

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  components/
    Logo.tsx        — gradient bolt mark used on splash + sign in
    CrowdScene.tsx   — illustrated crowd for onboarding slide 1
    StageScene.tsx   — illustrated concert scene for slide 2
    SecureScene.tsx  — abstract biometric graphic for slide 3
  pages/
    Splash.tsx
    Onboarding.tsx
    SignIn.tsx
  App.tsx            — routes
  main.tsx           — entry point
  index.css          — Tailwind + base styles
```

## Next steps (when you're ready)

- Wire up Supabase/Firebase for real auth, email/password, Google OAuth, and WebAuthn biometrics.
- Add the "Who are you joining as?" role-select screen (Attendee/Organiser/Provider) after Sign up.
- Swap in real event photography once you have rights-cleared images — the `Scene` components in `src/components/` are drop-in replacements.
- Add real app screenshots to `public/` and update `vite.config.ts` PWA manifest icons if you want a custom icon (currently a generated gradient bolt mark).
