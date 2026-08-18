import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, ShieldCheck, RefreshCw, X, Scale } from 'lucide-react';
import { LOGO_URL } from './Header';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (email: string) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onLoginSuccess }) => {
  const [isSignUp, setIsSignUp] = useState(true);
  const [email, setEmail] = useState('counsel@globalfirm.com');
  const [password, setPassword] = useState('••••••••••••');
  const [confirmPassword, setConfirmPassword] = useState('••••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(true);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLoginSuccess(email || 'counsel@globalfirm.com');
    onClose();
  };

  const handleGoogleSignIn = () => {
    onLoginSuccess('lawyer.user@enterprise.com');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="relative w-full max-w-4xl bg-[#ffffff] dark:bg-[#0c1324] rounded-2xl shadow-2xl overflow-hidden border border-[#c6c6cd] dark:border-[#334155] flex flex-col lg:flex-row max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-30 p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Panel: Branding & Imagery (Desktop) */}
        <div className="hidden lg:flex lg:w-1/2 relative bg-[#f0edef] dark:bg-[#131b2e] overflow-hidden p-10 flex-col justify-between">
          <div className="absolute inset-0 z-0">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBnCtaa9prLSc1NEjtwwordpKoucgeO0dSpyP8wgE-aQYrcESkLbla3uMoiBdY7i0639FrhewS3wAyX9MptwauCB3L5hJcxI_X-cI23kaCnhxsHm_0ICweL6w3XDIhrIZbat21EyObKih4HpowMyY9eetGiIXWsdyWN13AZ7cap3MKvghUu8GdQvgwipn2EM9WI3hQXN_Urs23ELjDCkKgeLMZU7tykJkmc4hUmJmhCIF_oLiZJDnPjhQ"
              alt="LegalAI Architectural"
              className="w-full h-full object-cover opacity-60 mix-blend-multiply dark:opacity-40"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-[#f0edef]/60 to-[#ffffff] dark:from-[#0c1324]/80 dark:to-[#0c1324] z-10"></div>
          
          <div className="relative z-20 flex items-center gap-3">
            <img src={LOGO_URL} alt="Logo" className="w-8 h-8 rounded" />
            <span className="font-bold text-2xl text-[#000000] dark:text-[#bec6e0] tracking-tight">LegalAI</span>
          </div>

          <div className="relative z-20 max-w-sm space-y-3">
            <h2 className="text-3xl font-bold text-[#000000] dark:text-white leading-tight">
              Intelligence for the Modern Practice.
            </h2>
            <p className="text-sm text-[#45464d] dark:text-[#94a3b8] leading-relaxed">
              Secure, precise, and accelerated legal analysis powered by advanced machine learning models designed exclusively for corporate counsel.
            </p>
          </div>

          <div className="relative z-20 flex items-center gap-2 text-xs text-[#76777d] dark:text-[#94a3b8]">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>SOC 2 Type II Certified Infrastructure</span>
          </div>
        </div>

        {/* Right Panel: Auth Form */}
        <div className="w-full lg:w-1/2 p-8 sm:p-10 flex flex-col justify-center bg-white dark:bg-[#0c1324]">
          <div className="max-w-[360px] mx-auto w-full space-y-6">
            
            <div className="text-center lg:text-left space-y-1">
              <h2 className="text-2xl font-bold text-[#1b1b1d] dark:text-[#dce1fb]">
                {isSignUp ? 'Create your account' : 'Welcome back'}
              </h2>
              <p className="text-sm text-[#45464d] dark:text-[#94a3b8]">
                {isSignUp ? 'Enter your details to access the secure workspace.' : 'Sign in to access your confidential document vault.'}
              </p>
            </div>

            {/* Google Sign In */}
            <button
              type="button"
              onClick={handleGoogleSignIn}
              className="w-full flex items-center justify-center gap-3 py-2.5 px-4 border border-[#c6c6cd] dark:border-[#334155] rounded-lg bg-white dark:bg-[#151b2d] hover:bg-slate-50 dark:hover:bg-[#1e293b] transition-colors text-sm font-semibold text-[#1b1b1d] dark:text-white shadow-sm"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Sign in with Google
            </button>

            {/* Divider */}
            <div className="relative flex items-center">
              <div className="flex-grow border-t border-[#c6c6cd] dark:border-[#334155]"></div>
              <span className="flex-shrink-0 mx-3 text-xs uppercase font-mono text-[#76777d] dark:text-[#94a3b8]">or</span>
              <div className="flex-grow border-t border-[#c6c6cd] dark:border-[#334155]"></div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="block text-xs font-semibold text-[#1b1b1d] dark:text-[#dce1fb]">
                  Corporate Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-[#151b2d] border border-[#c6c6cd] dark:border-[#334155] rounded-lg text-sm text-[#1b1b1d] dark:text-white focus:outline-none focus:ring-2 focus:ring-slate-900 dark:focus:ring-slate-400"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-semibold text-[#1b1b1d] dark:text-[#dce1fb]">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-9 pr-9 py-2 bg-slate-50 dark:bg-[#151b2d] border border-[#c6c6cd] dark:border-[#334155] rounded-lg text-sm text-[#1b1b1d] dark:text-white focus:outline-none focus:ring-2 focus:ring-slate-900 dark:focus:ring-slate-400"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {isSignUp && (
                <div className="space-y-1">
                  <label className="block text-xs font-semibold text-[#1b1b1d] dark:text-[#dce1fb]">
                    Confirm Password
                  </label>
                  <div className="relative">
                    <RefreshCw className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-9 pr-3 py-2 bg-slate-50 dark:bg-[#151b2d] border border-[#c6c6cd] dark:border-[#334155] rounded-lg text-sm text-[#1b1b1d] dark:text-white focus:outline-none focus:ring-2 focus:ring-slate-900 dark:focus:ring-slate-400"
                    />
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between text-xs">
                <label className="flex items-center gap-2 cursor-pointer text-[#45464d] dark:text-[#94a3b8]">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="rounded border-slate-300 text-slate-900 focus:ring-slate-900"
                  />
                  <span>I agree to the <span className="font-semibold text-slate-900 dark:text-white underline">Terms</span></span>
                </label>
                <a href="#forgot" onClick={(e) => e.preventDefault()} className="text-slate-900 dark:text-slate-200 font-semibold hover:underline">
                  Forgot password?
                </a>
              </div>

              <div className="space-y-2 pt-2">
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-lg bg-[#0f172a] text-white hover:bg-slate-800 text-sm font-semibold shadow-md transition-colors"
                >
                  {isSignUp ? 'Sign Up' : 'Sign In'}
                </button>
                <button
                  type="button"
                  onClick={() => setIsSignUp(!isSignUp)}
                  className="w-full py-2.5 px-4 rounded-lg border border-[#c6c6cd] dark:border-[#334155] text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm font-mono transition-colors"
                >
                  {isSignUp ? 'Log In Instead' : 'Create New Account'}
                </button>
              </div>
            </form>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#76777d] dark:text-[#94a3b8] pt-2">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>SOC 2 Type II Certified Infrastructure</span>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
