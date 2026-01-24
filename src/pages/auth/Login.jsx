import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { Eye, EyeOff, AlertCircle, Loader2 } from 'lucide-react'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const { signIn } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const { data, error: signInError } = await signIn(email, password)

      if (signInError) {
        setError(signInError.message || 'Invalid email or password')
        setLoading(false)
        return
      }

      if (data?.user) {
        if (rememberMe) {
          localStorage.setItem('rememberMe', 'true')
        }
        navigate('/dashboard')
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-white relative overflow-hidden" data-name="Login">
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full">
        <img 
          alt="Background" 
          className="absolute inset-0 w-full h-full object-cover pointer-events-none" 
          src="http://localhost:3845/assets/ae6fd479f842ab5e940bfb85e9a4ebe75bfc963e.png"
          onError={(e) => {
            // Fallback if image doesn't load
            e.target.style.display = 'none'
          }}
        />
      </div>

      {/* Semi-transparent overlay for form background - Desktop only */}
      <div className="hidden lg:block absolute right-[48px] top-[142px] h-[740px] w-[546px]">
        <div className="absolute inset-0 bg-[rgba(255,255,255,0.1)] rounded-[34px] shadow-[0px_4px_200px_0px_rgba(46,99,234,0.1)]" />
      </div>

      {/* Login Form Container - Right Aligned */}
      <div className="relative z-10 min-h-screen flex items-center justify-end px-4 sm:px-6 lg:px-12 lg:pr-[48px] py-12">
        <div className="w-full max-w-[360px] flex flex-col gap-12">
          {/* Logo - Left Aligned within container */}
          <div className="flex items-center justify-start w-full">
            <div className="h-[65px] w-[136px] relative">
              <img 
                alt="Xcel Logo" 
                className="w-full h-full object-contain" 
                src="http://localhost:3845/assets/9255b16f2574ebe6a6b51d0f6cbd284406aca422.png"
                onError={(e) => {
                  // Fallback logo
                  e.target.style.display = 'none'
                  e.target.nextElementSibling?.classList.remove('hidden')
                }}
              />
              <div className="hidden h-[65px] w-[136px] bg-gradient-to-br from-[#3B82F6] to-[#2563EB] rounded-2xl flex items-center justify-center">
                <span className="text-white text-2xl font-bold">Xcel</span>
              </div>
            </div>
          </div>

          {/* Sign In Form */}
          <div className="flex flex-col gap-6 items-start w-full">
            <form onSubmit={handleSubmit} className="flex flex-col gap-8 items-start rounded-lg w-full">
              {/* Error Message */}
              {error && (
                <div className="bg-[#FEF2F2] border-l-4 border-[#EF4444] text-[#DC2626] px-4 py-3 rounded-lg flex items-start gap-3 w-full">
                  <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{error}</p>
                  </div>
                </div>
              )}

              {/* Title */}
              <div className="flex flex-col font-['Poppins',sans-serif] justify-center leading-[28px] text-[20px] text-white w-full">
                <p className="font-semibold">Nice to see you again</p>
              </div>

              {/* Form Fields */}
              <div className="flex flex-col gap-5 items-start w-full">
                {/* Email/Phone Input */}
                <div className="flex flex-col gap-2 items-start w-full">
                  <div className="flex items-start w-full px-0">
                    <p className="font-['SF_Pro_Display',sans-serif] leading-[12px] text-[11px] text-white tracking-[0.3px]">
                      Login
                    </p>
                  </div>
                  <div className="h-12 relative w-full">
                    <div className="absolute bg-[#F2F2F2] border-[#E5E5E5] border-[0.5px] border-solid inset-0 rounded-[6px]" />
                    <div className="absolute flex inset-0 items-center justify-between pl-4 pr-2 py-2 rounded-[6px]">
                      <div className="flex flex-col items-start justify-center relative flex-1 min-w-0">
                        <input
                          type="text"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                          className="w-full bg-transparent border-0 outline-0 font-['Roboto',sans-serif] text-[15px] text-[#111827] placeholder:text-[#808080] leading-[20px]"
                          placeholder="Email or phone number"
                          disabled={loading}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Password Input */}
                <div className="flex flex-col gap-2 items-start w-full">
                  <div className="flex items-start w-full px-0">
                    <p className="font-['SF_Pro_Display',sans-serif] leading-[12px] text-[11px] text-[#f8e5e5] tracking-[0.3px]">
                      Password
                    </p>
                  </div>
                  <div className="h-12 relative w-full">
                    <div className="absolute bg-[#F2F2F2] border-[#E5E5E5] border-[0.5px] border-solid inset-0 rounded-[6px]" />
                    <div className="absolute flex inset-0 items-center justify-between pl-4 pr-2 py-2 rounded-[6px]">
                      <div className="flex flex-col items-start justify-center relative flex-1 min-w-0">
                        <input
                          type={showPassword ? 'text' : 'password'}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          required
                          className="w-full bg-transparent border-0 outline-0 font-['Roboto',sans-serif] text-[15px] text-[#111827] placeholder:text-[#808080] leading-[20px]"
                          placeholder="Enter password"
                          disabled={loading}
                        />
                      </div>
                      <div className="flex items-center p-2 relative flex-shrink-0">
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="relative w-4 h-4 flex items-center justify-center text-[#4D4D4D] hover:text-[#111827] focus:outline-none transition-colors"
                          tabIndex={-1}
                          disabled={loading}
                        >
                          {showPassword ? (
                            <EyeOff className="w-4 h-4" />
                          ) : (
                            <Eye className="w-4 h-4" />
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Remember Me & Forgot Password */}
                <div className="flex gap-4 items-center w-full">
                  <div className="flex flex-1 gap-2 items-center min-w-0">
                    <div className="h-5 overflow-hidden relative w-10 flex-shrink-0">
                      <div className="absolute h-5 left-0 top-0 w-10">
                        <div className="absolute bg-[#F2F2F2] border-[#E5E5E5] border-[0.5px] border-solid inset-0 rounded-[36.5px]" />
                      </div>
                      <button
                        type="button"
                        onClick={() => setRememberMe(!rememberMe)}
                        className={`absolute left-0 w-5 h-5 top-0 transition-all duration-200 ${
                          rememberMe ? 'translate-x-5' : 'translate-x-0'
                        }`}
                        disabled={loading}
                      >
                        <div className="absolute bg-white inset-[10%] rounded-[12px] shadow-[1px_1px_2px_-1px_rgba(51,51,51,0.3)]" />
                      </button>
                    </div>
                    <p className="font-['SF_Pro_Display',sans-serif] leading-[20px] text-[12px] text-white tracking-[0.3px] whitespace-nowrap">
                      Remember me
                    </p>
                  </div>
                  <p className="font-['SF_Pro_Display',sans-serif] leading-[20px] text-[12px] text-right text-white tracking-[0.3px] whitespace-nowrap">
                    <a href="/forgot-password" className="hover:underline">
                      Forgot password?
                    </a>
                  </p>
                </div>
              </div>

              {/* Login Button */}
              <button
                type="submit"
                disabled={loading}
                className="bg-[#f92041] flex flex-col items-center justify-center px-6 py-2.5 rounded-[6px] w-full disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:bg-[#d91a35] shadow-sm hover:shadow-md"
              >
                {loading ? (
                  <span className="flex items-center justify-center">
                    <Loader2 className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" />
                    <span className="font-['Roboto',sans-serif] font-bold text-[15px] text-center text-white tracking-[0.3px] leading-[20px]">
                      Signing in...
                    </span>
                  </span>
                ) : (
                  <span className="font-['Roboto',sans-serif] font-bold text-[15px] text-center text-white tracking-[0.3px] leading-[20px]">
                    Login in
                  </span>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
