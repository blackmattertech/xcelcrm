import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { Eye, EyeOff, AlertCircle, Loader2 } from 'lucide-react'
import TypingText from '../../components/animations/TypingText'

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
          src="/assets/login-background.png"
          onError={(e) => {
            e.target.style.display = 'none'
          }}
        />
      </div>

      {/* Semi-transparent overlay for form background - Desktop only (235-1695) */}
      <div className="hidden lg:block absolute right-[180px] top-[142px] h-[740px] w-[546px] rounded-[34px] backdrop-blur-xl bg-white/10 shadow-[0px_4px_200px_0px_rgba(46,99,234,0.1)]" data-node-id="235:1695" />

      {/* Login Form Container - Responsive: Centered on mobile, Right-aligned on desktop */}
      <div className="relative z-10 min-h-screen flex items-center justify-center lg:justify-end px-4 sm:px-6 lg:px-12 lg:pr-[180px] py-8 sm:py-12">
        <div className="w-full max-w-[546px] px-4 sm:px-6 lg:px-12 flex flex-col gap-6 sm:gap-8 lg:gap-10">
          {/* Typing Animation Text - Above Logo (moved higher) */}
          <div className="flex items-start justify-start w-full px-0 mb-4 sm:mb-6 lg:mb-8 -mt-8 sm:-mt-12 lg:-mt-20">
            <TypingText
              texts={[
                'Protecting Performance.\nPreserving Perfection.',
                'Engineered Paint Protection\nFor Elite Cars.',
                'Where Luxury Meets\nUltimate Protection.'
              ]}
              typingSpeed={100}
              deletingSpeed={60}
              highlightDuration={800}
              className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl leading-relaxed"
            />
          </div>

          {/* Logo - Left Aligned (235-1697) */}
          <div className="flex items-center justify-start w-full px-0">
            <div className="h-[50px] w-[110px] sm:h-[65px] sm:w-[136px] relative" data-node-id="235:1697">
              <img 
                alt="Xcel Logo" 
                className="w-full h-full object-contain" 
                src="/assets/xcel-logo.png"
                onError={(e) => {
                  e.target.style.display = 'none'
                  e.target.nextElementSibling?.classList.remove('hidden')
                }}
              />
              <div className="hidden h-[50px] w-[110px] sm:h-[65px] sm:w-[136px] bg-gradient-to-br from-[#3B82F6] to-[#2563EB] rounded-2xl flex items-center justify-center">
                <span className="text-white text-lg sm:text-2xl font-bold">Xcel</span>
              </div>
            </div>
          </div>

          {/* Sign In Form */}
          <div className="flex flex-col gap-6 w-full">
            <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-full">
              {/* Error Message */}
              {error && (
                <div className="bg-[#FEF2F2] border-l-4 border-[#EF4444] text-[#DC2626] px-4 py-3 rounded-lg flex items-start gap-3 w-full mb-2">
                  <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{error}</p>
                  </div>
                </div>
              )}

              {/* Title - "Nice to see you again" (235-1701) */}
              <div className="flex flex-col font-['Poppins',sans-serif] justify-center items-start leading-[24px] sm:leading-[28px] text-[18px] sm:text-[20px] text-white w-full" data-node-id="235:1701">
                <p className="font-semibold">Nice to see you again</p>
              </div>

              {/* Form Fields */}
              <div className="flex flex-col gap-5 w-full">
                {/* Email/Phone Input (235-1707, 235-1710) */}
                <div className="flex flex-col gap-2 w-full">
                  <div className="flex items-center justify-start w-full" data-node-id="235:1707">
                    <p className="font-['SF_Pro_Display',sans-serif] leading-[12px] text-[11px] text-white tracking-[0.3px]">
                      Login
                    </p>
                  </div>
                  <div className="h-12 relative w-full" data-node-id="235:1710">
                    <div className="absolute bg-[#F2F2F2] border-[#E5E5E5] border-[0.5px] border-solid inset-0 rounded-[6px]" />
                    <div className="absolute flex inset-0 items-center justify-between pl-[16px] pr-[8px] py-[8px] rounded-[6px]">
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

                {/* Password Input (235-1741) */}
                <div className="flex flex-col gap-2 w-full">
                  <div className="flex items-center justify-start w-full">
                    <p className="font-['SF_Pro_Display',sans-serif] leading-[12px] text-[11px] text-white tracking-[0.3px]">
                      Password
                    </p>
                  </div>
                  <div className="h-12 relative w-full" data-node-id="235:1741">
                    <div className="absolute bg-[#F2F2F2] border-[#E5E5E5] border-[0.5px] border-solid inset-0 rounded-[6px]" />
                    <div className="absolute flex inset-0 items-center justify-between pl-[16px] pr-[8px] py-[8px] rounded-[6px]">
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
                      <div className="flex items-center p-[8px] relative flex-shrink-0">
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

                {/* Remember Me & Forgot Password (235-1770, 235-1774, 235-1775) */}
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-start sm:items-center justify-between w-full">
                  <div className="flex flex-1 gap-2 items-center min-w-0">
                    <div className="h-5 overflow-hidden relative w-10 flex-shrink-0 cursor-pointer" data-node-id="235:1770" onClick={() => !loading && setRememberMe(!rememberMe)}>
                      <div className="absolute h-5 left-0 top-0 w-10 pointer-events-none">
                        <div className="absolute bg-[#F2F2F2] border-[#E5E5E5] border-[0.5px] border-solid inset-0 rounded-[36.5px]" />
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation()
                          setRememberMe(!rememberMe)
                        }}
                        className={`absolute left-0 w-5 h-5 top-0 transition-all duration-200 z-10 ${
                          rememberMe ? 'translate-x-5' : 'translate-x-0'
                        }`}
                        disabled={loading}
                      >
                        <div className="absolute bg-white inset-[10%] rounded-[12px] shadow-[1px_1px_2px_-1px_rgba(51,51,51,0.3)] pointer-events-none" />
                      </button>
                    </div>
                    <p className="font-['SF_Pro_Display',sans-serif] leading-[20px] text-[12px] text-white tracking-[0.3px] whitespace-nowrap cursor-pointer" data-node-id="235:1774" onClick={() => !loading && setRememberMe(!rememberMe)}>
                      Remember me
                    </p>
                  </div>
                  <p className="font-['SF_Pro_Display',sans-serif] leading-[20px] text-[12px] text-left sm:text-right text-white tracking-[0.3px] whitespace-nowrap" data-node-id="235:1775">
                    <a href="/forgot-password" className="hover:underline">
                      Forgot password?
                    </a>
                  </p>
                </div>
              </div>

              {/* Login Button (235-1776) */}
              <button
                type="submit"
                disabled={loading}
                className="bg-[#f92041] flex flex-col items-center justify-center px-[24px] py-[10px] rounded-[6px] w-full disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:bg-[#d91a35] shadow-sm hover:shadow-md mt-2"
                data-node-id="235:1776"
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
