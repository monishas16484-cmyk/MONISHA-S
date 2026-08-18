import React, { useState } from 'react';
import { ActiveScreen, LegalDocument } from '../types';
import { 
  ArrowLeft, 
  Printer, 
  Download, 
  ShieldCheck, 
  AlertTriangle, 
  ShieldAlert, 
  CheckCircle2, 
  Copy, 
  Check, 
  FileText, 
  Sparkles,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { LOGO_URL } from './Header';

interface FinalReportScreenProps {
  document: LegalDocument;
  setActiveScreen: (screen: ActiveScreen) => void;
}

export const FinalReportScreen: React.FC<FinalReportScreenProps> = ({
  document,
  setActiveScreen
}) => {
  const [copiedId, setCopiedId] = useState<number | null>(null);
  const [expandedRec, setExpandedRec] = useState<number | null>(1);

  const handleCopy = (id: number, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 md:px-8 py-6 pb-28 space-y-8 print:p-0 print:m-0 print:max-w-none">
      
      {/* Top Bar / Navigation (Hidden in print) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
        <button
          onClick={() => setActiveScreen('summary')}
          className="inline-flex items-center gap-1.5 text-xs font-mono text-[#76777d] dark:text-[#94a3b8] hover:text-black dark:hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>BACK TO DOCUMENT ANALYSIS</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#c6c6cd] dark:border-[#334155] bg-white dark:bg-[#151b2d] text-xs font-semibold text-slate-800 dark:text-white hover:bg-slate-50 transition-colors"
          >
            <Printer className="w-4 h-4" />
            <span>Print Report</span>
          </button>
          
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0f172a] hover:bg-slate-800 text-white text-xs font-semibold shadow-sm transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Download PDF</span>
          </button>
        </div>
      </div>

      {/* Main Printable Report Canvas */}
      <div className="bg-white dark:bg-[#151b2d] border border-[#c6c6cd]/80 dark:border-[#334155] rounded-2xl p-8 sm:p-12 shadow-md space-y-8 print:border-none print:shadow-none print:p-0">
        
        {/* Report Official Header (Matching image 18 / HTML 9) */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <img src={LOGO_URL} alt="Logo" className="w-10 h-10 rounded" />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-[#000000] dark:text-white tracking-tight">
                  LegalAI Executive Risk Report
                </h1>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300">
                  {document.overallRiskLevel.toUpperCase()} RISK
                </span>
              </div>
              <p className="text-xs text-slate-500 font-mono mt-0.5">
                MATTER ID: {document.matterId || '#MSA-2024-8892'} • VENDOR: {document.vendorName || 'CloudTech Solutions Inc.'}
              </p>
            </div>
          </div>

          <div className="text-right text-xs font-mono text-slate-500">
            <div>GENERATED: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</div>
            <div className="text-emerald-600 dark:text-emerald-400 font-semibold">VERIFIED CLIENT ASSET</div>
          </div>
        </div>

        {/* Executive Summary Section */}
        <div className="space-y-3">
          <h2 className="text-sm font-bold uppercase font-mono tracking-wider text-slate-900 dark:text-white">
            1. Executive Summary
          </h2>
          <div className="p-5 bg-slate-50 dark:bg-[#191f31] rounded-xl border border-[#c6c6cd]/60 dark:border-[#334155] text-xs leading-relaxed text-slate-700 dark:text-slate-300">
            {document.executiveSummary}
          </div>
        </div>

        {/* Key Findings Bento Grid */}
        <div className="space-y-3">
          <h2 className="text-sm font-bold uppercase font-mono tracking-wider text-slate-900 dark:text-white">
            2. Key Findings & Critical Deviations
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/50 dark:bg-rose-950/20 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-rose-900 dark:text-rose-200">Asymmetric Liability Cap</span>
                <span className="text-[10px] font-mono uppercase bg-rose-200 dark:bg-rose-900 text-rose-900 dark:text-rose-200 px-2 py-0.5 rounded font-bold">Critical</span>
              </div>
              <p className="text-xs text-rose-800 dark:text-rose-300 leading-relaxed">
                Vendor liability capped at 3 months of fees, while Client liability remains uncapped for indemnity.
              </p>
            </div>

            <div className="p-4 rounded-xl border border-rose-200 dark:border-rose-900/60 bg-rose-50/50 dark:bg-rose-950/20 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-rose-900 dark:text-rose-200">Data Sovereignty Ambiguity</span>
                <span className="text-[10px] font-mono uppercase bg-rose-200 dark:bg-rose-900 text-rose-900 dark:text-rose-200 px-2 py-0.5 rounded font-bold">Critical</span>
              </div>
              <p className="text-xs text-rose-800 dark:text-rose-300 leading-relaxed">
                Allows data processing across unlisted sub-processor regions, creating potential GDPR non-compliance.
              </p>
            </div>

            <div className="p-4 rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/50 dark:bg-amber-950/20 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-amber-900 dark:text-amber-200">Auto-Renewal Notice Period</span>
                <span className="text-[10px] font-mono uppercase bg-amber-200 dark:bg-amber-900 text-amber-900 dark:text-amber-200 px-2 py-0.5 rounded font-bold">Moderate</span>
              </div>
              <p className="text-xs text-amber-800 dark:text-amber-300 leading-relaxed">
                Requires 90 days prior written notice for non-renewal instead of standard 30-60 day industry norm.
              </p>
            </div>

            <div className="p-4 rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/50 dark:bg-emerald-950/20 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-900 dark:text-emerald-200">SLA Commitments</span>
                <span className="text-[10px] font-mono uppercase bg-emerald-200 dark:bg-emerald-900 text-emerald-900 dark:text-emerald-200 px-2 py-0.5 rounded font-bold">Standard</span>
              </div>
              <p className="text-xs text-emerald-800 dark:text-emerald-300 leading-relaxed">
                99.9% uptime guarantee with tiered service credits aligns with acceptable benchmarks.
              </p>
            </div>
          </div>
        </div>

        {/* Detailed Risk Analysis Breakdown Table */}
        <div className="space-y-3">
          <h2 className="text-sm font-bold uppercase font-mono tracking-wider text-slate-900 dark:text-white">
            3. Risk Exposure Breakdown
          </h2>

          <div className="border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 dark:bg-[#191f31] font-mono uppercase text-slate-500 text-[11px] border-b border-slate-200 dark:border-slate-800">
                <tr>
                  <th className="p-3">Category</th>
                  <th className="p-3">Severity Score</th>
                  <th className="p-3">Primary Impact Area</th>
                  <th className="p-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                <tr>
                  <td className="p-3 font-semibold text-slate-900 dark:text-white">Regulatory Compliance</td>
                  <td className="p-3 font-mono text-rose-600 font-bold">90 / 100</td>
                  <td className="p-3 text-slate-600 dark:text-slate-400">GDPR & Cross-Border Data Transfer</td>
                  <td className="p-3 text-right">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-rose-100 text-rose-800">Urgent</span>
                  </td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-slate-900 dark:text-white">Financial Exposure</td>
                  <td className="p-3 font-mono text-amber-600 font-bold">65 / 100</td>
                  <td className="p-3 text-slate-600 dark:text-slate-400">Uncapped Client Indemnification</td>
                  <td className="p-3 text-right">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-100 text-amber-800">Review</span>
                  </td>
                </tr>
                <tr>
                  <td className="p-3 font-semibold text-slate-900 dark:text-white">Operational Continuity</td>
                  <td className="p-3 font-mono text-blue-600 font-bold">50 / 100</td>
                  <td className="p-3 text-slate-600 dark:text-slate-400">90-Day Post-Termination Data Retention</td>
                  <td className="p-3 text-right">
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-blue-100 text-blue-800">Acceptable</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* AI Recommendations Accordion */}
        <div className="space-y-3">
          <h2 className="text-sm font-bold uppercase font-mono tracking-wider text-slate-900 dark:text-white">
            4. Counsel Recommendations & Draft Clauses
          </h2>

          <div className="space-y-3">
            {document.recommendations.map((rec) => (
              <div 
                key={rec.id}
                className="border border-[#c6c6cd]/70 dark:border-[#334155] rounded-xl overflow-hidden bg-white dark:bg-[#151b2d]"
              >
                <div 
                  onClick={() => setExpandedRec(expandedRec === rec.id ? null : rec.id)}
                  className="p-4 bg-slate-50 dark:bg-[#191f31] flex items-center justify-between cursor-pointer hover:bg-slate-100 dark:hover:bg-[#1e293b] transition-colors"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-[#0f172a] text-white text-xs font-mono font-bold flex items-center justify-center">
                      {rec.id}
                    </span>
                    <span className="font-bold text-xs sm:text-sm text-slate-900 dark:text-white">
                      {rec.title}
                    </span>
                  </div>
                  {expandedRec === rec.id ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                </div>

                {expandedRec === rec.id && (
                  <div className="p-5 space-y-3 border-t border-slate-200 dark:border-slate-800">
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {rec.description}
                    </p>

                    {rec.draftLanguage && (
                      <div className="relative p-3.5 bg-[#f6f3f5] dark:bg-[#070d1f] rounded-lg border border-slate-200 dark:border-slate-800 text-xs font-mono text-slate-800 dark:text-slate-200">
                        <button
                          onClick={() => handleCopy(rec.id, rec.draftLanguage!)}
                          className="absolute right-2 top-2 p-1.5 rounded bg-white dark:bg-[#1e293b] border border-slate-300 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-black dark:hover:text-white"
                          title="Copy draft clause"
                        >
                          {copiedId === rec.id ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                        </button>
                        <div className="pr-8">{rec.draftLanguage}</div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Disclaimer Footer */}
        <div className="pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-400 font-mono gap-2">
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>AI Risk Audit Certified • Generated via LegalAI v2.4</span>
          </div>
          <div>Page 1 of 1 • Internal Legal Work Product</div>
        </div>

      </div>

    </div>
  );
};
