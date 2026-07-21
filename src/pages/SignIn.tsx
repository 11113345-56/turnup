import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, ArrowRight, Fingerprint, Eye, EyeOff } from 'lucide-react'
import Logo from '../components/Logo'
import AuthBackground from '../components/AuthBackground'

type Role = 'attendee' | 'organiser' | 'provider'

export default function SignIn() {
  const navigate = useNavigate()
  const [role, setRole] = useState<Role>('attendee')
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className="mobile-frame bg-radial-glow">
      <AuthBackground
        variant="dark"
        image={
          role === 'organiser'
            ? '/images/auth-background-organiser.jpg'
            : role === 'provider'
            ? '/images/auth-background-provider.jpg'
            : undefined
        }
      />
      <div className="content-col px-6 pt-6 pb-10">
      <button
        onClick={() => navigate('/onboarding')}
        className="flex items-center gap-1 text-sm text-white/50 hover:text-white/80 transition-colors w-fit"
      >
        <ChevronLeft size={16} />
        Back
      </button>

      <div className="mt-6 flex items-center gap-3">
        <Logo size={40} />
        <span className="text-xl font-extrabold tracking-wide">TURNUP</span>
      </div>

      <h1 className="mt-8 text-3xl font-extrabold">Welcome back</h1>
      <p className="mt-2 text-white/50">Sign in to your account to continue.</p>

      <div className="mt-6">
        <label className="text-xs text-white/50">Signing in as</label>
        <div className="mt-2 grid grid-cols-3 gap-1 p-1 rounded-xl bg-ink-800 border border-white/5">
          {(['attendee', 'organiser', 'provider'] as Role[]).map((r) => (
            <button
              key={r}
              onClick={() => setRole(r)}
              className={`py-2 rounded-lg text-sm font-medium capitalize transition-colors ${
                role === r ? 'bg-gradient-to-r from-violet-600 to-violet-400 text-white' : 'text-white/50 hover:text-white/80'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      <form
        className="mt-6 flex flex-col gap-5"
        onSubmit={(e) => {
          e.preventDefault()
          navigate(
            role === 'organiser'
              ? '/dashboard/organiser'
              : role === 'provider'
              ? '/dashboard/provider'
              : '/dashboard'
          )
        }}
      >
        <div>
          <label htmlFor="email" className="text-xs text-white/50">
            Email Address
          </label>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
            className="mt-2 w-full rounded-xl bg-ink-800 border border-white/10 px-4 py-3.5 text-sm placeholder:text-white/30 outline-none focus:border-violet-500 transition-colors"
          />
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label htmlFor="password" className="text-xs text-white/50">
              Password
            </label>
            <button type="button" className="text-xs text-violet-400 hover:text-violet-300">
              Forgot password?
            </button>
          </div>
          <div className="mt-2 relative">
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              autoComplete="current-password"
              className="w-full rounded-xl bg-ink-800 border border-white/10 px-4 py-3.5 text-sm placeholder:text-white/30 outline-none focus:border-violet-500 transition-colors pr-11"
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/70"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>
        </div>

        <button
          type="submit"
          className="mt-2 w-full py-4 rounded-2xl bg-gradient-to-r from-violet-600 to-violet-400 font-semibold flex items-center justify-center gap-2 shadow-glow active:scale-[0.98] transition-transform"
        >
          Sign In
          <ArrowRight size={18} />
        </button>
      </form>

      <div className="mt-6 flex items-center gap-3">
        <div className="h-px flex-1 bg-white/10" />
        <span className="text-xs text-white/40">or continue with</span>
        <div className="h-px flex-1 bg-white/10" />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <button className="flex items-center justify-center gap-2 py-3.5 rounded-xl bg-ink-800 border border-white/10 text-sm font-medium hover:border-white/20 transition-colors">
          <GoogleMark />
          Google
        </button>
        <button className="flex items-center justify-center gap-2 py-3.5 rounded-xl bg-ink-800 border border-white/10 text-sm font-medium hover:border-white/20 transition-colors">
          <Fingerprint size={18} className="text-violet-400" />
          Biometrics
        </button>
      </div>

      <p className="mt-6 text-center text-sm text-white/50">
        Don&apos;t have an account?{' '}
        <button
          onClick={() =>
            navigate(
              role === 'organiser'
                ? '/signup/organiser'
                : role === 'provider'
                ? '/signup/provider'
                : '/signup/attendee'
            )
          }
          className="text-violet-400 font-medium hover:text-violet-300"
        >
          Sign up
        </button>
      </p>
      </div>
    </div>
  )
}

function GoogleMark() {
  return (
    <svg width="16" height="16" viewBox="0 0 48 48">
      <path
        fill="#FFC107"
        d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.6-6 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.6 6.1 29.6 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.7-.4-3.5z"
      />
      <path
        fill="#FF3D00"
        d="M6.3 14.7l6.6 4.8C14.6 15.9 18.9 13 24 13c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.6 6.1 29.6 4 24 4c-7.4 0-13.8 4.2-17 10.3z"
      />
      <path
        fill="#4CAF50"
        d="M24 44c5.5 0 10.5-2.1 14.3-5.6l-6.6-5.6C29.6 34.7 26.9 36 24 36c-5.2 0-9.6-3.3-11.2-7.9l-6.6 5.1C9.9 39.6 16.4 44 24 44z"
      />
      <path
        fill="#1976D2"
        d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.3 4.3-4.2 5.7l6.6 5.6C40.1 36.6 44 30.9 44 24c0-1.3-.1-2.7-.4-3.5z"
      />
    </svg>
  )
}