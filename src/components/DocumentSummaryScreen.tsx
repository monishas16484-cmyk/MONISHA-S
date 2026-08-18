import React, { useState } from 'react';
import { ActiveScreen, LegalDocument } from '../types';
import { 
  ArrowLeft, 
  Download, 
  Sparkles, 
  ShieldAlert, 
  CheckCircle, 
  AlertTriangle, 
  Info, 
  FileText, 
  Bookmark, 
  ArrowRight,
  MessageSquare,
  Building2,
  Calendar,
  DollarSign
} from 'lucide-react';

interface DocumentSummaryScreenProps {
  document: LegalDocument;
  setActiveScreen: (screen: ActiveScreen) => void;
  onSelectClause?: (clauseId: string) => void;
}

export const DocumentSummaryScreen: React.FC<DocumentSummaryScreenProps> = ({
  document,
  setActiveScreen,
  onSelectClause
}) => {
  const [flagged, setFlagged] = useState<Record<string, boolean>>({
    'ef-1': true,
    'f-1': true
  });

  const toggleFlag = (id: string) => {
    setFlagged(prev => ({ ...prev, [id]: !prev[id] }));
  };

  // Helper for gauge percentage calculation
  const score = document.overallRiskScore || 72;
  const strokeDashoffset = 251.2 - (251.2 * score) / 100;

  return (
    <div className="w-full max-w-5xl mx-auto px-4 md:px-8 py-6 pb-24 space-y-6">
      
      {/* Top Breadcrumb & Status */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          onClick={() => setActiveScreen('docs')}
          className="inline-flex items-center gap-1.5 text-xs font-mono text-[#76777d] dark:text-[#94a3b8] hover:text-black dark:hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>BACK TO VAULT</span>
        </button>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 text-xs font-mono font-medium border border-emerald-200 dark:border-emerald-800">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <span>Document Analysis Complete</span>
          </span>
        </div>
      </div>

      {/* Header with Title & Main Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#c6c6cd]/50 dark:border-[#334155]">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-[#1b1b1d] dark:text-[#dce1fb] tracking-tight">
            {document.fileName}
          </h1>
          <p className="text-xs font-mono text-[#76777d] dark:text-[#94a3b8] mt-1">
            MATTER: {document.matterId || '#DOC-2024'} • SIZE: {document.fileSize} • {document.pageCount} PAGES • {document.type}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setActiveScreen('report')}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#c6c6cd] dark:border-[#334155] bg-white dark:bg-[#151b2d] text-xs font-semibold text-[#1b1b1d] dark:text-white hover:bg-slate-50 dark:hover:bg-[#1e293b] shadow-xs transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export Report</span>
          </button>
          
          <button
            onClick={() => setActiveScreen('chat')}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0f172a] hover:bg-slate-800 text-white text-xs font-semibold shadow-sm transition-colors"
          >
            <MessageSquare className="w-3.5 h-3.5 text-sky-400" />
            <span>Ask LegalAI</span>
          </button>

          <button
            onClick={() => setActiveScreen('viewer')}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shadow-sm transition-colors"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Split Viewer</span>
          </button>
        </div>
      </div>

      {/* Top Assessment Grid: Risk Gauge & Extracted Entities */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Risk Score Gauge Card */}
        <div className="bg-white dark:bg-[#151b2d] border border-[#c6c6cd]/70 dark:border-[#334155] rounded-xl p-6 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase text-[#76777d] dark:text-[#94a3b8] font-semibold">
              Risk Assessment
            </span>
            <div className="relative group cursor-pointer">
              <Info className="w-4 h-4 text-slate-400" />
              <div className="absolute right-0 bottom-6 hidden group-hover:block w-48 p-2 bg-slate-900 text-white text-[10px] rounded shadow-lg z-20">
                Score based on deviation from standard legal covenants and regulatory enforceability.
              </div>
            </div>
          </div>

          {/* Semi-circular gauge */}
          <div className="flex flex-col items-center my-4">
            <div className="relative w-40 h-28 flex items-center justify-center">
              <svg className="w-40 h-40 transform -rotate-90" viewBox="0 0 100 100">
                {/* Background circle */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  className="text-slate-100 dark:text-slate-800"
                />
                {/* Foreground colored arc */}
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  strokeDasharray="251.2"
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  className={score >= 70 ? 'text-rose-500' : score >= 40 ? 'text-amber-500' : 'text-emerald-500'}
                />
              </svg>
              <div className="absolute flex flex-col items-center justify-center top-8">
                <span className="text-3xl font-bold text-[#1b1b1d] dark:text-[#dce1fb] font-mono">
                  {score}
                </span>
                <span className="text-[10px] font-mono text-[#76777d] dark:text-[#94a3b8]">OUT OF 100</span>
              </div>
            </div>

            <div className="mt-2">
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold font-mono uppercase tracking-wider ${
                score >= 70
                  ? 'bg-rose-100 dark:bg-rose-950/60 text-rose-800 dark:text-rose-300 border border-rose-200 dark:border-rose-800'
                  : 'bg-amber-100 text-amber-800 border border-amber-200'
              }`}>
                {document.overallRiskLevel} Risk Detected
              </span>
            </div>
          </div>

          <p className="text-xs text-center text-[#45464d] dark:text-[#94a3b8] leading-relaxed">
            3 critical covenants flagged requiring immediate legal review before signing.
          </p>
        </div>

        {/* Key Entities Extracted Card */}
        <div className="lg:col-span-2 bg-white dark:bg-[#151b2d] border border-[#c6c6cd]/70 dark:border-[#334155] rounded-xl p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs font-mono uppercase text-[#76777d] dark:text-[#94a3b8] font-semibold">
                Extracted Key Entities
              </span>
              <span className="text-[10px] font-mono text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded">
                Verified from Document
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-3 bg-[#f6f3f5] dark:bg-[#191f31] rounded-lg border border-[#c6c6cd]/50 dark:border-[#334155]">
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-1">
                  <Building2 className="w-3.5 h-3.5 text-slate-600 dark:text-slate-300" />
                  <span className="font-mono text-[11px]">CONTRACTING PARTIES</span>
                </div>
                <div className="text-xs font-semibold text-[#1b1b1d] dark:text-white space-y-0.5">
                  {document.entities.parties.map((party, idx) => (
                    <div key={idx} className="truncate">• {party}</div>
                  ))}
                </div>
              </div>

              <div className="p-3 bg-[#f6f3f5] dark:bg-[#191f31] rounded-lg border border-[#c6c6cd]/50 dark:border-[#334155]">
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-1">
                  <Calendar className="w-3.5 h-3.5 text-slate-600 dark:text-slate-300" />
                  <span className="font-mono text-[11px]">EFFECTIVE DATE & TERM</span>
                </div>
                <div className="text-xs font-semibold text-[#1b1b1d] dark:text-white">
                  {document.entities.effectiveDate}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate mt-0.5">
                  {document.entities.term}
                </div>
              </div>

              <div className="sm:col-span-2 p-3 bg-[#f6f3f5] dark:bg-[#191f31] rounded-lg border border-[#c6c6cd]/50 dark:border-[#334155]">
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-1">
                  <DollarSign className="w-3.5 h-3.5 text-slate-600 dark:text-slate-300" />
                  <span className="font-mono text-[11px]">COMMERCIAL VALUE / COMPENSATION</span>
                </div>
                <div className="text-xs font-semibold text-[#1b1b1d] dark:text-white">
                  {document.entities.compensation || 'Standard Service Schedule Terms Apply'}
                </div>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                  Jurisdiction: <span className="font-medium text-slate-800 dark:text-slate-200">{document.entities.governingLaw || 'Delaware, USA'}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 flex justify-between items-center text-xs">
            <span className="text-slate-500">Extracted in 1.4 seconds using Gemini Flash</span>
            <button
              onClick={() => setActiveScreen('clauses')}
              className="font-semibold text-slate-900 dark:text-white hover:underline flex items-center gap-1"
            >
              Inspect Clause Matrix <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>

      {/* AI Executive Summary Card (Glassmorphism & Sparkles) */}
      <div className="bg-gradient-to-br from-white to-[#f6f3f5] dark:from-[#151b2d] dark:to-[#0c1324] border border-[#c6c6cd]/80 dark:border-[#334155] rounded-xl p-6 shadow-sm relative overflow-hidden">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-7 h-7 rounded-lg bg-[#0f172a] dark:bg-[#bec6e0] text-white dark:text-[#0f172a] flex items-center justify-center">
            <Sparkles className="w-4 h-4" />
          </div>
          <h2 className="text-base font-bold text-[#1b1b1d] dark:text-[#dce1fb]">
            AI Executive Summary
          </h2>
        </div>

        <p className="text-sm text-[#45464d] dark:text-[#cbd5e1] leading-relaxed">
          {document.executiveSummary}
        </p>
      </div>

      {/* Analysis Findings Section (Matching image 10 / HTML 5) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-[#1b1b1d] dark:text-[#dce1fb]">
            Key Analysis Findings ({document.findings.length})
          </h2>
          <button
            onClick={() => setActiveScreen('clauses')}
            className="text-xs font-mono text-slate-600 dark:text-slate-400 hover:text-black dark:hover:text-white flex items-center gap-1"
          >
            VIEW ALL DETECTED CLAUSES <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        <div className="space-y-3">
          {document.findings.map((finding) => (
            <div
              key={finding.id}
              className="bg-white dark:bg-[#151b2d] border border-[#c6c6cd]/70 dark:border-[#334155] rounded-xl p-5 shadow-xs transition-all hover:border-slate-400 dark:hover:border-slate-600"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2.5">
                  <span className={`w-2.5 h-2.5 rounded-full ${
                    finding.riskLevel === 'high' ? 'bg-rose-500' : finding.riskLevel === 'medium' ? 'bg-amber-500' : 'bg-emerald-500'
                  }`} />
                  <h3 className="text-sm font-bold text-[#1b1b1d] dark:text-[#dce1fb]">
                    {finding.section}: {finding.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <span className={`px-2.5 py-0.5 rounded text-[11px] font-mono font-bold uppercase ${
                    finding.riskLevel === 'high'
                      ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                      : finding.riskLevel === 'medium'
                      ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                      : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                  }`}>
                    {finding.riskLevel} Risk
                  </span>

                  <button
                    onClick={() => toggleFlag(finding.id)}
                    className={`p-1.5 rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-xs flex items-center gap-1 ${
                      flagged[finding.id] ? 'text-amber-600' : 'text-slate-400'
                    }`}
                    title="Flag for partner review"
                  >
                    <Bookmark className={`w-3.5 h-3.5 ${flagged[finding.id] ? 'fill-amber-500' : ''}`} />
                  </button>
                </div>
              </div>

              <p className="text-xs text-[#45464d] dark:text-[#94a3b8] leading-relaxed mb-3">
                {finding.description}
              </p>

              {finding.clauseExtract && (
                <div className="p-3 bg-[#f6f3f5] dark:bg-[#191f31] rounded-lg border-l-4 border-rose-500 text-xs font-mono text-slate-700 dark:text-slate-300 mb-3 leading-normal">
                  {finding.clauseExtract}
                </div>
              )}

              <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
                <span className="text-slate-500 font-mono">Category: {finding.category}</span>
                <button
                  onClick={() => {
                    if (onSelectClause) onSelectClause(finding.id);
                    setActiveScreen('viewer');
                  }}
                  className="font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
                >
                  Locate in Split Viewer <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
