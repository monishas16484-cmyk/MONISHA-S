import React from 'react';
import { ActiveScreen } from '../types';
import { Home, FileText, UploadCloud, Settings, ShieldAlert, MessageSquareCode, Layers } from 'lucide-react';

interface NavigationProps {
  activeScreen: ActiveScreen;
  setActiveScreen: (screen: ActiveScreen) => void;
}

export const MobileBottomNav: React.FC<NavigationProps> = ({ activeScreen, setActiveScreen }) => {
  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 h-18 bg-[#fcf8fa]/90 dark:bg-[#0c1324]/90 backdrop-blur-md border-t border-[#c6c6cd]/60 dark:border-[#334155] px-3 pb-2 z-50 flex items-center justify-around shadow-lg">
      <button
        onClick={() => setActiveScreen('home')}
        className={`flex flex-col items-center justify-center py-1 px-3 rounded-full transition-all duration-150 active:scale-95 ${
          activeScreen === 'home'
            ? 'bg-[#d5e0f8] dark:bg-[#3c4a5e] text-[#131b2e] dark:text-[#dce1fb] font-semibold'
            : 'text-[#45464d] dark:text-[#94a3b8] hover:text-[#000000] dark:hover:text-white'
        }`}
      >
        <Home className="w-5 h-5" />
        <span className="text-[11px] font-mono mt-0.5">Home</span>
      </button>

      <button
        onClick={() => setActiveScreen('docs')}
        className={`flex flex-col items-center justify-center py-1 px-3 rounded-full transition-all duration-150 active:scale-95 ${
          activeScreen === 'docs'
            ? 'bg-[#d5e0f8] dark:bg-[#3c4a5e] text-[#131b2e] dark:text-[#dce1fb] font-semibold'
            : 'text-[#45464d] dark:text-[#94a3b8] hover:text-[#000000] dark:hover:text-white'
        }`}
      >
        <FileText className="w-5 h-5" />
        <span className="text-[11px] font-mono mt-0.5">My Docs</span>
      </button>

      <button
        onClick={() => setActiveScreen('upload')}
        className={`flex flex-col items-center justify-center py-1 px-3 rounded-full transition-all duration-150 active:scale-95 ${
          activeScreen === 'upload'
            ? 'bg-[#d5e0f8] dark:bg-[#3c4a5e] text-[#131b2e] dark:text-[#dce1fb] font-semibold'
            : 'text-[#45464d] dark:text-[#94a3b8] hover:text-[#000000] dark:hover:text-white'
        }`}
      >
        <UploadCloud className="w-5 h-5" />
        <span className="text-[11px] font-mono mt-0.5">Upload</span>
      </button>

      <button
        onClick={() => setActiveScreen('summary')}
        className={`flex flex-col items-center justify-center py-1 px-3 rounded-full transition-all duration-150 active:scale-95 ${
          activeScreen === 'summary' || activeScreen === 'clauses' || activeScreen === 'viewer'
            ? 'bg-[#d5e0f8] dark:bg-[#3c4a5e] text-[#131b2e] dark:text-[#dce1fb] font-semibold'
            : 'text-[#45464d] dark:text-[#94a3b8] hover:text-[#000000] dark:hover:text-white'
        }`}
      >
        <ShieldAlert className="w-5 h-5" />
        <span className="text-[11px] font-mono mt-0.5">Risk</span>
      </button>
    </nav>
  );
};

export const DesktopSidebar: React.FC<NavigationProps> = ({ activeScreen, setActiveScreen }) => {
  return (
    <aside className="hidden md:flex flex-col w-64 fixed left-0 top-16 h-[calc(100vh-4rem)] border-r border-[#c6c6cd]/50 dark:border-[#334155] bg-[#fcf8fa] dark:bg-[#0c1324] p-4 gap-1.5 z-40">
      <div className="px-3 py-2 text-[11px] font-mono uppercase tracking-wider text-[#76777d] dark:text-[#94a3b8]">
        Workspace
      </div>

      <button
        onClick={() => setActiveScreen('home')}
        className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm transition-colors text-left relative ${
          activeScreen === 'home'
            ? 'bg-[#d5e0f8] dark:bg-[#3c4a5e] text-[#131b2e] dark:text-[#dce1fb] font-semibold'
            : 'text-[#45464d] dark:text-[#c6c6cd] hover:bg-[#f0edef] dark:hover:bg-[#1e293b]'
        }`}
      >
        {activeScreen === 'home' && <div className="absolute left-0 top-2 bottom-2 w-1 bg-[#0f172a] dark:bg-[#bec6e0] rounded-r-full" />}
        <Home className="w-4 h-4" />
        Home Overview
      </button>

      <button
        onClick={() => setActiveScreen('dashboard')}
        className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm transition-colors text-left relative ${
          activeScreen === 'dashboard'
            ? 'bg-[#d5e0f8] dark:bg-[#3c4a5e] text-[#131b2e] dark:text-[#dce1fb] font-semibold'
            : 'text-[#45464d] dark:text-[#c6c6cd] hover:bg-[#f0edef] dark:hover:bg-[#1e293b]'
        }`}
      >
        {activeScreen === 'dashboard' && <div className="absolute left-0 top-2 bottom-2 w-1 bg-[#0f172a] dark:bg-[#bec6e0] rounded-r-full" />}
        <Layers className="w-4 h-4" />
        Dashboard & Metrics
      </button>

      <button
        onClick={() => setActiveScreen('docs')}
        className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm transition-colors text-left relative ${
          activeScreen === 'docs'
            ? 'bg-[#d5e0f8] dark:bg-[#3c4a5e] text-[#131b2e] dark:text-[#dce1fb] font-semibold'
            : 'text-[#45464d] dark:text-[#c6c6cd] hover:bg-[#f0edef] dark:hover:bg-[#1e293b]'
        }`}
      >
        {activeScreen === 'docs' && <div className="absolute left-0 top-2 bottom-2 w-1 bg-[#0f172a] dark:bg-[#bec6e0] rounded-r-full" />}
        <FileText className="w-4 h-4" />
        Document Vault (6)
      </button>

      <button
        onClick={() => setActiveScreen('upload')}
        className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm transition-colors text-left relative ${
          activeScreen === 'upload'
            ? 'bg-[#d5e0f8] dark:bg-[#3c4a5e] text-[#131b2e] dark:text-[#dce1fb] font-semibold'
            : 'text-[#45464d] dark:text-[#c6c6cd] hover:bg-[#f0edef] dark:hover:bg-[#1e293b]'
        }`}
      >
        {activeScreen === 'upload' && <div className="absolute left-0 top-2 bottom-2 w-1 bg-[#0f172a] dark:bg-[#bec6e0] rounded-r-full" />}
        <UploadCloud className="w-4 h-4" />
        Upload Document
      </button>

      <div className="mt-4 px-3 py-2 text-[11px] font-mono uppercase tracking-wider text-[#76777d] dark:text-[#94a3b8]">
        Active Review
      </div>

      <button
        onClick={() => setActiveScreen('summary')}
        className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm transition-colors text-left relative ${
          activeScreen === 'summary'
            ? 'bg-[#d5e0f8] dark:bg-[#3c4a5e] text-[#131b2e] dark:text-[#dce1fb] font-semibold'
            : 'text-[#45464d] dark:text-[#c6c6cd] hover:bg-[#f0edef] dark:hover:bg-[#1e293b]'
        }`}
      >
        {activeScreen === 'summary' && <div className="absolute left-0 top-2 bottom-2 w-1 bg-[#0f172a] dark:bg-[#bec6e0] rounded-r-full" />}
        <ShieldAlert className="w-4 h-4 text-rose-500" />
        Risk Assessment
      </button>

      <button
        onClick={() => setActiveScreen('clauses')}
        className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm transition-colors text-left relative ${
          activeScreen === 'clauses'
            ? 'bg-[#d5e0f8] dark:bg-[#3c4a5e] text-[#131b2e] dark:text-[#dce1fb] font-semibold'
            : 'text-[#45464d] dark:text-[#c6c6cd] hover:bg-[#f0edef] dark:hover:bg-[#1e293b]'
        }`}
      >
        {activeScreen === 'clauses' && <div className="absolute left-0 top-2 bottom-2 w-1 bg-[#0f172a] dark:bg-[#bec6e0] rounded-r-full" />}
        <Layers className="w-4 h-4" />
        Clause Breakdown
      </button>

      <button
        onClick={() => setActiveScreen('viewer')}
        className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm transition-colors text-left relative ${
          activeScreen === 'viewer'
            ? 'bg-[#d5e0f8] dark:bg-[#3c4a5e] text-[#131b2e] dark:text-[#dce1fb] font-semibold'
            : 'text-[#45464d] dark:text-[#c6c6cd] hover:bg-[#f0edef] dark:hover:bg-[#1e293b]'
        }`}
      >
        {activeScreen === 'viewer' && <div className="absolute left-0 top-2 bottom-2 w-1 bg-[#0f172a] dark:bg-[#bec6e0] rounded-r-full" />}
        <FileText className="w-4 h-4 text-indigo-500" />
        Split Screen Viewer
      </button>

      <button
        onClick={() => setActiveScreen('chat')}
        className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm transition-colors text-left relative ${
          activeScreen === 'chat'
            ? 'bg-[#d5e0f8] dark:bg-[#3c4a5e] text-[#131b2e] dark:text-[#dce1fb] font-semibold'
            : 'text-[#45464d] dark:text-[#c6c6cd] hover:bg-[#f0edef] dark:hover:bg-[#1e293b]'
        }`}
      >
        {activeScreen === 'chat' && <div className="absolute left-0 top-2 bottom-2 w-1 bg-[#0f172a] dark:bg-[#bec6e0] rounded-r-full" />}
        <MessageSquareCode className="w-4 h-4 text-emerald-500" />
        Document Q&A
      </button>

      <button
        onClick={() => setActiveScreen('report')}
        className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm transition-colors text-left relative ${
          activeScreen === 'report'
            ? 'bg-[#d5e0f8] dark:bg-[#3c4a5e] text-[#131b2e] dark:text-[#dce1fb] font-semibold'
            : 'text-[#45464d] dark:text-[#c6c6cd] hover:bg-[#f0edef] dark:hover:bg-[#1e293b]'
        }`}
      >
        {activeScreen === 'report' && <div className="absolute left-0 top-2 bottom-2 w-1 bg-[#0f172a] dark:bg-[#bec6e0] rounded-r-full" />}
        <FileText className="w-4 h-4 text-amber-500" />
        Executive Report
      </button>

      <div className="mt-auto pt-4 border-t border-[#c6c6cd]/50 dark:border-[#334155]">
        <div className="p-3 bg-[#f0edef] dark:bg-[#191f31] rounded-lg text-xs space-y-1">
          <p className="font-semibold text-[#1b1b1d] dark:text-[#dce1fb]">SOC 2 Type II Certified</p>
          <p className="text-[#76777d] dark:text-[#94a3b8]">256-bit encrypted data in transit and at rest.</p>
        </div>
      </div>
    </aside>
  );
};
