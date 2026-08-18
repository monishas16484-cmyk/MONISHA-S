import React from 'react';
import { ActiveScreen } from '../types';
import { Shield, Bell, Moon, Sun, User, Scale } from 'lucide-react';

interface HeaderProps {
  activeScreen: ActiveScreen;
  setActiveScreen: (screen: ActiveScreen) => void;
  isDark: boolean;
  setIsDark: (dark: boolean) => void;
  onOpenAuth: () => void;
  userEmail?: string | null;
}

export const LOGO_URL = 'https://lh3.googleusercontent.com/aida-public/AB6AXuCIflfr50S5YHtMZa5X_tRZ2Hnibjl95Ozq7_NLkRxlfWaKxkzPLa46tKwxbfb5xyNb8KBtpDUI-b4DqVxaNIDWFk7247n0sSqeqQMpf2b3d-BOEbEGvC1VWyN3mrdJI5LUJXzFi2DhdvwFgclKKcyl88gT0gENbbmLfWxm4dqV8XA-YO-PT7OGQYTq0t4WU4MkNEGN_eSHjLAP8eA7ZewJ6T07EZngpvADsspxqNFqhWn8aTqLqZNp0g';

export const Header: React.FC<HeaderProps> = ({
  activeScreen,
  setActiveScreen,
  isDark,
  setIsDark,
  onOpenAuth,
  userEmail
}) => {
  return (
    <header className="fixed top-0 left-0 right-0 h-16 z-50 bg-[#fcf8fa] dark:bg-[#0c1324] border-b border-[#c6c6cd]/50 dark:border-[#334155] px-4 md:px-8 flex items-center justify-between transition-colors duration-200">
      {/* Brand */}
      <div 
        onClick={() => setActiveScreen('home')} 
        className="flex items-center gap-2.5 cursor-pointer select-none group"
      >
        <img 
          src={LOGO_URL} 
          alt="LegalAI Logo" 
          className="h-8 w-8 rounded object-contain group-hover:scale-105 transition-transform" 
        />
        <div className="flex items-center gap-1.5">
          <span className="font-bold text-xl md:text-2xl tracking-tight text-[#000000] dark:text-[#bec6e0]">
            LegalAI
          </span>
          <span className="hidden sm:inline-block px-1.5 py-0.5 rounded text-[10px] font-semibold bg-[#d5e0f8] text-[#131b2e] dark:bg-[#1e293b] dark:text-[#dae2fd]">
            ENTERPRISE
          </span>
        </div>
      </div>

      {/* Center Nav Links (Desktop) */}
      <nav className="hidden md:flex items-center gap-1 lg:gap-2">
        <button
          onClick={() => setActiveScreen('home')}
          className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
            activeScreen === 'home'
              ? 'bg-[#f0edef] text-[#000000] dark:bg-[#1e293b] dark:text-white font-semibold'
              : 'text-[#45464d] dark:text-[#94a3b8] hover:text-[#000000] dark:hover:text-white hover:bg-[#f0edef]/50 dark:hover:bg-[#1e293b]/50'
          }`}
        >
          Home
        </button>
        <button
          onClick={() => setActiveScreen('dashboard')}
          className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
            activeScreen === 'dashboard'
              ? 'bg-[#f0edef] text-[#000000] dark:bg-[#1e293b] dark:text-white font-semibold'
              : 'text-[#45464d] dark:text-[#94a3b8] hover:text-[#000000] dark:hover:text-white hover:bg-[#f0edef]/50 dark:hover:bg-[#1e293b]/50'
          }`}
        >
          Dashboard
        </button>
        <button
          onClick={() => setActiveScreen('docs')}
          className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
            activeScreen === 'docs'
              ? 'bg-[#f0edef] text-[#000000] dark:bg-[#1e293b] dark:text-white font-semibold'
              : 'text-[#45464d] dark:text-[#94a3b8] hover:text-[#000000] dark:hover:text-white hover:bg-[#f0edef]/50 dark:hover:bg-[#1e293b]/50'
          }`}
        >
          My Docs
        </button>
        <button
          onClick={() => setActiveScreen('upload')}
          className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
            activeScreen === 'upload'
              ? 'bg-[#f0edef] text-[#000000] dark:bg-[#1e293b] dark:text-white font-semibold'
              : 'text-[#45464d] dark:text-[#94a3b8] hover:text-[#000000] dark:hover:text-white hover:bg-[#f0edef]/50 dark:hover:bg-[#1e293b]/50'
          }`}
        >
          Upload
        </button>
        <button
          onClick={() => setActiveScreen('summary')}
          className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
            activeScreen === 'summary' || activeScreen === 'clauses' || activeScreen === 'viewer'
              ? 'bg-[#f0edef] text-[#000000] dark:bg-[#1e293b] dark:text-white font-semibold'
              : 'text-[#45464d] dark:text-[#94a3b8] hover:text-[#000000] dark:hover:text-white hover:bg-[#f0edef]/50 dark:hover:bg-[#1e293b]/50'
          }`}
        >
          Contract Analysis
        </button>
        <button
          onClick={() => setActiveScreen('chat')}
          className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
            activeScreen === 'chat'
              ? 'bg-[#f0edef] text-[#000000] dark:bg-[#1e293b] dark:text-white font-semibold'
              : 'text-[#45464d] dark:text-[#94a3b8] hover:text-[#000000] dark:hover:text-white hover:bg-[#f0edef]/50 dark:hover:bg-[#1e293b]/50'
          }`}
        >
          AI Q&A
        </button>
      </nav>

      {/* Right Controls */}
      <div className="flex items-center gap-2">
        {/* Dark/Light toggle */}
        <button
          onClick={() => setIsDark(!isDark)}
          aria-label="Toggle dark mode"
          className="p-2 rounded-full text-[#45464d] dark:text-[#94a3b8] hover:bg-[#f0edef] dark:hover:bg-[#1e293b] transition-colors"
          title={isDark ? "Switch to light mode" : "Switch to dark mode"}
        >
          {isDark ? <Sun className="w-5 h-5 text-amber-300" /> : <Moon className="w-5 h-5 text-slate-700" />}
        </button>

        {/* Notifications */}
        <button 
          className="p-2 rounded-full text-[#45464d] dark:text-[#94a3b8] hover:bg-[#f0edef] dark:hover:bg-[#1e293b] transition-colors relative"
          title="Notifications"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#ba1a1a]"></span>
        </button>

        {/* User Account / Profile */}
        <button
          onClick={onOpenAuth}
          className="flex items-center gap-2 pl-2 pr-1 py-1 rounded-full hover:bg-[#f0edef] dark:hover:bg-[#1e293b] border border-[#c6c6cd]/60 dark:border-[#334155] transition-all"
        >
          <div className="w-8 h-8 rounded-full overflow-hidden bg-slate-200 border border-slate-300 dark:border-slate-700 flex items-center justify-center">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDawPGkdZp08D3RACCPC_tdXKUE3BF7DF_14GsFWgYHvgIApfixKL8pxsADaLrJQhAl8E0W6KPx4DHxDdoRqM-VYswd93ZJ6DTvm1k-_fUK-2S0oi7khpdnbmEkwShlv-8zGRIdLOLk8VnC0f1iFQ5H8Qc2EVVzjKp52BQopthDZPIb-LKIe9UDOYJGlJ4yGlvfrc9USuBxh6JPTRFIayH-2laFSOYXhjqIYlZZwtPMmenO38c-N9z77A"
              alt="User"
              className="w-full h-full object-cover"
            />
          </div>
          <span className="hidden lg:inline-block text-xs font-semibold text-[#1b1b1d] dark:text-[#dce1fb] max-w-[100px] truncate">
            {userEmail ? userEmail.split('@')[0] : 'Corporate Legal'}
          </span>
        </button>
      </div>
    </header>
  );
};
