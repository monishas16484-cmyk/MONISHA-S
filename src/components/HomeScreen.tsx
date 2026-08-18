import React from 'react';
import { ActiveScreen } from '../types';
import { 
  FileText, 
  Sparkles, 
  ShieldAlert, 
  MessageSquare, 
  ArrowRight, 
  CheckCircle2, 
  Search, 
  Layers, 
  ShieldCheck, 
  Lock, 
  Zap,
  TrendingUp
} from 'lucide-react';
import { LOGO_URL } from './Header';

interface HomeScreenProps {
  setActiveScreen: (screen: ActiveScreen) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ setActiveScreen }) => {
  return (
    <div className="w-full max-w-[1440px] mx-auto overflow-hidden">
      
      {/* Hero Section */}
      <section className="relative px-4 sm:px-8 py-12 md:py-20 flex flex-col items-center text-center">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#f6f3f5] dark:from-[#151b2d] to-transparent pointer-events-none"></div>

        <div className="max-w-3xl mx-auto space-y-6 relative z-10">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-[#d5e0f8] dark:bg-[#3c4a5e] text-[#131b2e] dark:text-[#dce1fb] rounded-full text-xs font-mono font-medium shadow-sm">
            <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
            <span>Trusted by 500+ Law Firms & Enterprise Legal Teams</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#000000] dark:text-white leading-[1.15]">
            Understand Your Legal Documents with{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0F172A] via-[#334155] to-[#2563EB] dark:from-[#bec6e0] dark:via-white dark:to-[#60a5fa]">
              AI
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-[#45464d] dark:text-[#94a3b8] max-w-2xl mx-auto leading-relaxed">
            Instantly summarize, analyze, and extract critical clauses from complex contracts. LegalAI turns hours of reading into minutes of actionable insight.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
            <button
              onClick={() => setActiveScreen('upload')}
              className="bg-[#0F172A] hover:bg-[#1E293B] dark:bg-white dark:hover:bg-slate-100 text-white dark:text-[#0F172A] px-7 py-3 rounded-lg font-semibold text-base transition-all shadow-[0_4px_16px_rgba(15,23,42,0.15)] flex items-center justify-center gap-2"
            >
              <span>Analyze Document</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => setActiveScreen('summary')}
              className="bg-white dark:bg-[#1e293b] hover:bg-slate-50 dark:hover:bg-slate-800 text-[#1E293B] dark:text-white border border-[#c6c6cd] dark:border-[#334155] px-7 py-3 rounded-lg font-semibold text-base transition-all"
            >
              Interactive Preview
            </button>
          </div>
        </div>

        {/* Hero Graphic Preview Card (Matching image 2 / HTML 1) */}
        <div className="mt-12 w-full max-w-4xl rounded-xl border border-[#c6c6cd] dark:border-[#334155] shadow-[0_12px_40px_rgba(15,23,42,0.08)] bg-white dark:bg-[#0c1324] overflow-hidden glass-panel">
          {/* Window bar */}
          <div className="h-8 bg-[#eae7e9] dark:bg-[#191f31] border-b border-[#c6c6cd]/60 dark:border-[#334155] flex items-center px-4 gap-2">
            <div className="w-3 h-3 rounded-full bg-[#ba1a1a]"></div>
            <div className="w-3 h-3 rounded-full bg-[#f59e0b]"></div>
            <div className="w-3 h-3 rounded-full bg-[#10b981]"></div>
            <span className="ml-2 text-[11px] font-mono text-slate-500">LegalAI Inspector • Master_Services_Agreement.pdf</span>
          </div>

          {/* Interactive Document Inspection Mock */}
          <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="md:col-span-2 bg-[#fcf8fa] dark:bg-[#151b2d] rounded-lg border border-[#c6c6cd]/70 dark:border-[#334155] p-5 flex flex-col justify-between">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="h-5 w-48 bg-[#eae7e9] dark:bg-[#2e3447] rounded"></div>
                  <span className="text-[10px] font-mono uppercase bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-200 px-2 py-0.5 rounded">OCR Processed</span>
                </div>
                <div className="h-3 w-full bg-[#f0edef] dark:bg-[#1e293b] rounded"></div>
                <div className="h-3 w-11/12 bg-[#f0edef] dark:bg-[#1e293b] rounded"></div>
                <div className="h-3 w-full bg-[#f0edef] dark:bg-[#1e293b] rounded"></div>
                <div className="h-3 w-4/5 bg-[#f0edef] dark:bg-[#1e293b] rounded"></div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                <span className="text-xs text-slate-500 font-mono">Confidence: 99.4% • 32 Clauses</span>
                <button
                  onClick={() => setActiveScreen('viewer')}
                  className="text-xs font-semibold text-slate-900 dark:text-white hover:underline flex items-center gap-1"
                >
                  Open Split Viewer <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>

            <div className="bg-[#f6f3f5] dark:bg-[#151b2d] rounded-lg border border-[#c6c6cd]/70 dark:border-[#334155] p-5 flex flex-col gap-3">
              <div className="text-xs font-mono text-slate-500 uppercase font-semibold">Flagged Alerts</div>
              <div className="p-2.5 bg-[#ffdad6] dark:bg-rose-950/50 text-[#93000a] dark:text-rose-300 rounded border border-rose-200 dark:border-rose-900 text-xs font-medium flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>High Risk Clause Detected (Sec 8.4)</span>
              </div>
              <div className="p-2.5 bg-[#d5e0f8] dark:bg-blue-950/50 text-[#131b2e] dark:text-blue-200 rounded border border-blue-200 dark:border-blue-900 text-xs font-medium flex items-center gap-2">
                <Zap className="w-4 h-4 shrink-0 text-blue-600" />
                <span>Auto-renewal 90-day window found</span>
              </div>
              <div className="p-2.5 bg-emerald-100 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 rounded border border-emerald-200 dark:border-emerald-900 text-xs font-medium flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>SLA Uptime 99.9% Verified</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Bento Grid */}
      <section className="px-4 sm:px-8 py-16 bg-[#ffffff] dark:bg-[#070d1f] border-y border-[#c6c6cd]/40 dark:border-[#334155]">
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-[#000000] dark:text-white mb-2">
            Powerful capabilities
          </h2>
          <p className="text-base text-[#45464d] dark:text-[#94a3b8]">
            Everything corporate counsel and contract managers need to review contracts faster.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {/* Card 1: AI Summarization */}
          <div 
            onClick={() => setActiveScreen('summary')}
            className="col-span-1 lg:col-span-2 bg-[#f6f3f5] dark:bg-[#151b2d] rounded-xl p-6 md:p-8 border border-[#c6c6cd]/70 dark:border-[#334155] hover:shadow-[0_8px_24px_rgba(15,23,42,0.08)] transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 bg-[#131b2e] text-white rounded-lg flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#000000] dark:text-white mb-2">
                AI Summarization
              </h3>
              <p className="text-sm text-[#45464d] dark:text-[#94a3b8] leading-relaxed">
                Get instant, plain-English executive summaries of dense 60+ page legal text. Highlight key commercial terms, liability caps, and governance rules without reading every page manually.
              </p>
            </div>
            <div className="mt-6 flex items-center text-xs font-semibold text-slate-900 dark:text-slate-200 group-hover:translate-x-1 transition-transform">
              <span>View Executive Summary Sample</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </div>
          </div>

          {/* Card 2: Clause Detection */}
          <div 
            onClick={() => setActiveScreen('clauses')}
            className="col-span-1 bg-[#f6f3f5] dark:bg-[#151b2d] rounded-xl p-6 md:p-8 border border-[#c6c6cd]/70 dark:border-[#334155] hover:shadow-[0_8px_24px_rgba(15,23,42,0.08)] transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 bg-[#d5e0f8] dark:bg-[#3c4a5e] text-[#131b2e] dark:text-[#dce1fb] rounded-lg flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <Search className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#000000] dark:text-white mb-2">
                Clause Detection
              </h3>
              <p className="text-sm text-[#45464d] dark:text-[#94a3b8] leading-relaxed">
                Automatically identify standard and non-standard clauses across your entire portfolio in seconds.
              </p>
            </div>
            <div className="mt-6 flex items-center text-xs font-semibold text-slate-900 dark:text-slate-200 group-hover:translate-x-1 transition-transform">
              <span>Explore Clause Index</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </div>
          </div>

          {/* Card 3: Risk Analysis */}
          <div 
            onClick={() => setActiveScreen('summary')}
            className="col-span-1 bg-[#f6f3f5] dark:bg-[#151b2d] rounded-xl p-6 md:p-8 border border-[#c6c6cd]/70 dark:border-[#334155] hover:shadow-[0_8px_24px_rgba(15,23,42,0.08)] transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 bg-[#FEE2E2] dark:bg-rose-950 text-[#991B1B] dark:text-rose-300 rounded-lg flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#000000] dark:text-white mb-2">
                Risk Analysis
              </h3>
              <p className="text-sm text-[#45464d] dark:text-[#94a3b8] leading-relaxed">
                Flag unfavorable indemnification terms, missing protections, and severe asymmetric liabilities instantly with precision scoring.
              </p>
            </div>
            <div className="mt-6 flex items-center text-xs font-semibold text-rose-700 dark:text-rose-400 group-hover:translate-x-1 transition-transform">
              <span>Inspect 72/100 Risk Score</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </div>
          </div>

          {/* Card 4: Document Q&A */}
          <div 
            onClick={() => setActiveScreen('chat')}
            className="col-span-1 lg:col-span-2 bg-[#f6f3f5] dark:bg-[#151b2d] rounded-xl p-6 md:p-8 border border-[#c6c6cd]/70 dark:border-[#334155] hover:shadow-[0_8px_24px_rgba(15,23,42,0.08)] transition-all cursor-pointer group flex flex-col justify-between"
          >
            <div>
              <div className="w-12 h-12 bg-[#E0E7FF] dark:bg-indigo-950 text-[#3730A3] dark:text-indigo-300 rounded-lg flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <MessageSquare className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#000000] dark:text-white mb-2">
                Document Q&A
              </h3>
              <p className="text-sm text-[#45464d] dark:text-[#94a3b8] leading-relaxed">
                Chat directly with your contract using Gemini reasoning. Ask specific questions like &quot;What are the termination notice requirements?&quot; and get pinpoint cited answers with section references.
              </p>
            </div>
            <div className="mt-6 flex items-center text-xs font-semibold text-indigo-700 dark:text-indigo-400 group-hover:translate-x-1 transition-transform">
              <span>Start Interactive Q&A</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="px-4 sm:px-8 py-16 bg-[#fcf8fa] dark:bg-[#0c1324]">
        <div className="text-center mb-14 max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-[#000000] dark:text-white mb-2">
            How It Works
          </h2>
          <p className="text-base text-[#45464d] dark:text-[#94a3b8]">
            From document upload to actionable legal insight in seconds.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto relative">
          <div className="flex flex-col items-center text-center relative z-10 bg-white dark:bg-[#151b2d] p-6 rounded-xl border border-[#c6c6cd]/50 dark:border-[#334155] shadow-sm">
            <div className="w-14 h-14 bg-[#e4e2e4] dark:bg-[#2e3447] border border-slate-300 dark:border-slate-600 rounded-full flex items-center justify-center mb-4 shadow-sm">
              <span className="font-bold text-xl text-[#000000] dark:text-white">1</span>
            </div>
            <h3 className="text-lg font-semibold text-[#000000] dark:text-white mb-2">Upload</h3>
            <p className="text-xs text-[#45464d] dark:text-[#94a3b8] leading-relaxed">
              Securely drag and drop your PDFs, Word DOCX, or raw contract text with client-side encryption.
            </p>
          </div>

          <div className="flex flex-col items-center text-center relative z-10 bg-[#131b2e] text-white p-6 rounded-xl border border-slate-800 shadow-md">
            <div className="w-14 h-14 bg-white/10 rounded-full flex items-center justify-center mb-4 shadow-sm text-white">
              <Sparkles className="w-7 h-7 text-sky-400" />
            </div>
            <h3 className="text-lg font-semibold mb-2">Analyze</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Our legal-specific AI models parse and cross-examine obligations, terms, and risks.
            </p>
          </div>

          <div className="flex flex-col items-center text-center relative z-10 bg-white dark:bg-[#151b2d] p-6 rounded-xl border border-[#c6c6cd]/50 dark:border-[#334155] shadow-sm">
            <div className="w-14 h-14 bg-[#e4e2e4] dark:bg-[#2e3447] border border-slate-300 dark:border-slate-600 rounded-full flex items-center justify-center mb-4 shadow-sm">
              <span className="font-bold text-xl text-[#000000] dark:text-white">3</span>
            </div>
            <h3 className="text-lg font-semibold text-[#000000] dark:text-white mb-2">Results</h3>
            <p className="text-xs text-[#45464d] dark:text-[#94a3b8] leading-relaxed">
              Review executive summaries, flagged risk severity meters, extracted clauses, and export reports.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#f0edef] dark:bg-[#070d1f] border-t border-[#c6c6cd]/60 dark:border-[#334155] py-12 px-4 sm:px-8 mt-12">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2 space-y-3">
            <div className="flex items-center gap-2">
              <img src={LOGO_URL} alt="LegalAI Logo" className="h-6 w-6 rounded" />
              <span className="font-bold text-lg text-[#000000] dark:text-white">LegalAI</span>
            </div>
            <p className="text-xs text-[#45464d] dark:text-[#94a3b8] max-w-sm leading-relaxed">
              Advanced AI for legal professionals. Simplifying contract analysis, risk management, and regulatory compliance.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-xs uppercase font-mono text-[#000000] dark:text-white mb-3">Product</h4>
            <ul className="space-y-2 text-xs text-[#45464d] dark:text-[#94a3b8]">
              <li><button onClick={() => setActiveScreen('summary')} className="hover:text-black dark:hover:text-white">Contract Analysis</button></li>
              <li><button onClick={() => setActiveScreen('viewer')} className="hover:text-black dark:hover:text-white">Split Screen Viewer</button></li>
              <li><button onClick={() => setActiveScreen('chat')} className="hover:text-black dark:hover:text-white">Interactive Q&A</button></li>
              <li><button onClick={() => setActiveScreen('report')} className="hover:text-black dark:hover:text-white">Executive Reports</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-xs uppercase font-mono text-[#000000] dark:text-white mb-3">Compliance & Legal</h4>
            <ul className="space-y-2 text-xs text-[#45464d] dark:text-[#94a3b8]">
              <li><span className="text-slate-600 dark:text-slate-400">SOC 2 Type II Certified</span></li>
              <li><span className="text-slate-600 dark:text-slate-400">GDPR & CCPA Compliant</span></li>
              <li><span className="text-slate-600 dark:text-slate-400">Client Data Isolation</span></li>
              <li><span className="text-slate-600 dark:text-slate-400">Terms of Service</span></li>
            </ul>
          </div>
        </div>

        <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-[#c6c6cd]/50 dark:border-[#334155] text-center text-xs text-[#76777d] dark:text-[#94a3b8]">
          © {new Date().getFullYear()} LegalAI Technologies Inc. All rights reserved.
        </div>
      </footer>
    </div>
  );
};
