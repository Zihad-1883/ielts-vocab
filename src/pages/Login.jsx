import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { LogIn, Mail, Lock, UserPlus, Eye, EyeOff, Loader2 } from 'lucide-react'

const getReadableError = (message) => {
  if (message.includes('Invalid login credentials')) return 'Invalid email or password.'
  if (message.includes('Email not confirmed')) return 'Please confirm your email before signing in.'
  if (message.includes('User already registered')) return 'An account with this email already exists.'
  if (message.includes('Password should be at least 6 characters')) return 'Password must be at least 6 characters.'
  if (message.includes('signup_disabled')) return 'Sign ups are currently disabled.'
  return message
}

const getPasswordStrength = (pwd) => {
  if (!pwd) return 0
  let score = 0
  if (pwd.length >= 6) score++
  if (pwd.length >= 8) score++
  if (/[A-Z]/.test(pwd) && /[a-z]/.test(pwd)) score++
  if (/\d/.test(pwd)) score++
  if (/[^A-Za-z0-9]/.test(pwd)) score++
  return Math.min(score, 5)
}

const strengthLabels = ['', 'Weak', 'Fair', 'Good', 'Strong', 'Very Strong']
const strengthColors = ['', 'bg-error', 'bg-orange-400', 'bg-accent', 'bg-success', 'bg-success']

export default function Login() {
  const [isSignUp, setIsSignUp] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const { signIn, signUp } = useAuth()
  const navigate = useNavigate()

  const passwordStrength = getPasswordStrength(password)
  const passwordMatch = !isSignUp || password === confirmPassword
  const canSubmit =
    email &&
    password &&
    (!isSignUp || (confirmPassword && passwordMatch)) &&
    (password.length >= 6) &&
    (!isSignUp || passwordStrength >= 1)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setMessage('')
    if (isSignUp && password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }
    setLoading(true)
    try {
      if (isSignUp) {
        await signUp(email, password)
        setMessage('Check your email to confirm your account. Then sign in below.')
        setIsSignUp(false)
        setConfirmPassword('')
      } else {
        await signIn(email, password)
        navigate('/')
      }
    } catch (err) {
      setError(getReadableError(err.message || 'Something went wrong'))
    } finally {
      setLoading(false)
    }
  }

  const switchMode = () => {
    setIsSignUp(!isSignUp)
    setError('')
    setMessage('')
    setConfirmPassword('')
  }

  return (
    <main className="min-h-screen pt-14 pb-24 px-4 flex items-center justify-center relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `
            radial-gradient(circle at 20% 30%, #F4A92D20 0%, transparent 50%),
            radial-gradient(circle at 80% 70%, #0D1B2A10 0%, transparent 40%)
          `,
        }}
      />
      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <img src="/logo.png" alt="Perfect Score" className="h-16 mx-auto mb-4" />
          <h1 className="font-display font-bold text-2xl text-primary">
            {isSignUp ? 'Create Account' : 'Welcome Back'}
          </h1>
          <p className="text-gray-600 mt-1">
            {isSignUp
              ? 'Sign up to master IELTS vocabulary'
              : 'Sign in to continue your learning'}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <div className="flex rounded-xl bg-gray-100 p-1 mb-6">
            <button
              type="button"
              onClick={switchMode}
              className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${
                !isSignUp
                  ? 'bg-white text-primary shadow-sm'
                  : 'text-gray-600 hover:text-primary'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={switchMode}
              className={`flex-1 py-2.5 rounded-lg text-sm font-medium transition-all ${
                isSignUp
                  ? 'bg-white text-primary shadow-sm'
                  : 'text-gray-600 hover:text-primary'
              }`}
            >
              Sign Up
            </button>
          </div>

          {error && (
            <div
              className="mb-4 p-4 rounded-xl bg-error/10 text-error text-sm flex items-start gap-2"
              role="alert"
            >
              <Lock className="w-4 h-4 mt-0.5 shrink-0" />
              {error}
            </div>
          )}
          {message && (
            <div
              className="mb-4 p-4 rounded-xl bg-success/10 text-success text-sm"
              role="status"
            >
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1.5">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-shadow"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={6}
                  autoComplete={isSignUp ? 'new-password' : 'current-password'}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-12 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent transition-shadow"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
              {isSignUp && password && (
                <div className="mt-2">
                  <div className="flex gap-1 mb-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <div
                        key={i}
                        className={`h-1 flex-1 rounded-full transition-colors ${
                          i <= passwordStrength ? strengthColors[passwordStrength] : 'bg-gray-200'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-xs text-gray-500">{strengthLabels[passwordStrength]}</p>
                </div>
              )}
            </div>

            {isSignUp && (
              <div>
                <label htmlFor="confirm" className="block text-sm font-medium text-gray-700 mb-1.5">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
                  <input
                    id="confirm"
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required={isSignUp}
                    minLength={6}
                    autoComplete="new-password"
                    placeholder="••••••••"
                    className={`w-full pl-10 pr-12 py-3 rounded-xl border transition-shadow ${
                      confirmPassword && !passwordMatch
                        ? 'border-error focus:ring-error/50'
                        : 'border-gray-200 focus:ring-accent/50 focus:border-accent'
                    } focus:outline-none focus:ring-2`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1"
                    aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
                {confirmPassword && !passwordMatch && (
                  <p className="mt-1 text-xs text-error">Passwords do not match</p>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={loading || !canSubmit}
              className="w-full py-3.5 rounded-xl bg-primary text-white font-semibold hover:bg-primary/90 active:scale-[0.99] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : isSignUp ? (
                <UserPlus className="w-5 h-5" />
              ) : (
                <LogIn className="w-5 h-5" />
              )}
              {loading ? 'Please wait...' : isSignUp ? 'Create Account' : 'Sign In'}
            </button>
          </form>

          {isSignUp && (
            <p className="mt-4 text-xs text-gray-500 text-center">
              Password must be at least 6 characters. Use a mix of letters and numbers for better security.
            </p>
          )}
        </div>

        <p className="mt-6 text-center text-sm text-gray-500">
          Create an account or sign in to access Perfect Score.
        </p>
      </div>
    </main>
  )
}
