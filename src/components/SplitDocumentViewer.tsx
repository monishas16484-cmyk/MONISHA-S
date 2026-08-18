import React, { useState, useRef, useEffect } from 'react';
import { ActiveScreen, LegalDocument, Clause } from '../types';
import { 
  ArrowLeft, 
  Search, 
  Download, 
  Share2, 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  ShieldAlert, 
  AlertTriangle, 
  CheckCircle2, 
  FileText, 
  Sparkles, 
  ChevronUp, 
  ChevronDown,
  CornerDownRight,
  Maximize2
} from 'lucide-react';

interface SplitDocumentViewerProps {
  document: LegalDocument;
  setActiveScreen: (screen: ActiveScreen) => void;
  selectedClauseId?: string;
}

export const SplitDocumentViewer: React.FC<SplitDocumentViewerProps> = ({
  document,
  setActiveScreen,
  selectedClauseId
}) => {
  const [zoom, setZoom] = useState(100);
  const [activeClause, setActiveClause] = useState<string>(selectedClauseId || 'clause-8-4');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(14);
  const docScrollRef = useRef<HTMLDivElement>(null);

  const handleJumpToClause = (clauseId: string, page: number) => {
    setActiveClause(clauseId);
    setCurrentPage(page);
    const element = documentById(clauseId);
    if (element && docScrollRef.current) {
      element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const documentById = (id: string) => {
    return window.document.getElementById(id);
  };

  useEffect(() => {
    if (selectedClauseId) {
      setActiveClause(selectedClauseId);
      const matched = document.clauses.find(c => c.id === selectedClauseId);
      if (matched) {
        setCurrentPage(matched.page);
        setTimeout(() => {
          const el = window.document.getElementById(selectedClauseId);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 100);
      }
    }
  }, [selectedClauseId, document]);

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] w-full bg-[#fcf8fa] dark:bg-[#0c1324] overflow-hidden">
      
      {/* Top Document Tool Bar */}
      <div className="h-14 border-b border-[#c6c6cd]/60 dark:border-[#334155] bg-white dark:bg-[#0f172a] px-4 md:px-6 flex items-center justify-between shrink-0">
        
        {/* Left: Back & Document Meta */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={() => setActiveScreen('summary')}
            className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
            title="Back to summary"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="min-w-0">
            <h2 className="text-sm font-bold text-[#1b1b1d] dark:text-[#dce1fb] truncate">
              {document.fileName}
            </h2>
            <div className="flex items-center gap-2 text-[11px] font-mono text-slate-500">
              <span>PAGE {currentPage} OF {document.pageCount}</span>
              <span>•</span>
              <span className="text-emerald-600 dark:text-emerald-400">SYNCED WITH AI</span>
            </div>
          </div>
        </div>

        {/* Center: Search & Zoom Controls */}
        <div className="hidden lg:flex items-center gap-4">
          <div className="relative w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search contract text..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 dark:bg-[#151b2d] border border-[#c6c6cd] dark:border-[#334155] rounded-md focus:outline-none text-slate-900 dark:text-white"
            />
          </div>

          <div className="flex items-center gap-1 bg-slate-100 dark:bg-[#151b2d] p-1 rounded-md border border-[#c6c6cd]/50 dark:border-[#334155]">
            <button
              onClick={() => setZoom(Math.max(70, zoom - 10))}
              className="p-1 text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 rounded"
              title="Zoom out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="text-xs font-mono px-2 font-semibold text-slate-700 dark:text-slate-300">
              {zoom}%
            </span>
            <button
              onClick={() => setZoom(Math.min(150, zoom + 10))}
              className="p-1 text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 rounded"
              title="Zoom in"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setZoom(100)}
              className="p-1 text-slate-600 dark:text-slate-300 hover:bg-white dark:hover:bg-slate-800 rounded ml-1"
              title="Reset zoom"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveScreen('report')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0f172a] text-white hover:bg-slate-800 text-xs font-semibold"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Export Report</span>
          </button>
        </div>

      </div>

      {/* Main Split Layout */}
      <div className="flex-grow flex flex-col md:flex-row overflow-hidden relative">
        
        {/* Left Pane: Interactive Document Text Viewer */}
        <div 
          ref={docScrollRef}
          className="flex-1 overflow-y-auto p-6 md:p-10 bg-[#eae7e9] dark:bg-[#070d1f] relative custom-scrollbar flex justify-center"
        >
          {/* Virtual PDF Page Canvas */}
          <div 
            style={{ transform: `scale(${zoom / 100})`, transformOrigin: 'top center' }}
            className="w-full max-w-2xl bg-white dark:bg-[#151b2d] shadow-xl rounded-sm p-8 sm:p-12 border border-[#c6c6cd] dark:border-[#334155] text-slate-900 dark:text-slate-100 min-h-[840px] space-y-6 transition-transform duration-150"
          >
            {/* Document Header watermark */}
            <div className="flex justify-between items-center text-[10px] font-mono text-slate-400 border-b border-slate-200 dark:border-slate-800 pb-3">
              <span>CONFIDENTIAL // {document.title}</span>
              <span>PAGE 14 OF 32</span>
            </div>

            <h3 className="text-sm font-bold tracking-wider uppercase text-slate-900 dark:text-white font-mono">
              ARTICLE VIII — DATA PROTECTION, SECURITY AND INDEMNITY
            </h3>

            <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              8.1 <span className="font-semibold">Security Safeguards.</span> Service Provider shall implement and maintain commercially reasonable administrative, physical, and technical safeguards designed to protect the confidentiality, integrity, and availability of Client Data.
            </p>

            <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              8.2 <span className="font-semibold">Data Processing Geographic Boundaries.</span> Customer acknowledges that Vendor may store, process, and transfer Customer Data across any region in which Vendor or its sub-processors maintain facilities without prior notification to Customer.
            </p>

            <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              8.3 <span className="font-semibold">Notification of Security Incidents.</span> In the event of a verified breach impacting Client Data, Service Provider shall notify Client in writing within seventy-two (72) hours of becoming aware of such occurrence.
            </p>

            {/* High Risk Clause Highlighted */}
            <div 
              id="clause-8-4"
              className={`p-4 rounded-lg border-2 transition-all duration-300 relative ${
                activeClause === 'clause-8-4'
                  ? 'bg-rose-50/80 dark:bg-rose-950/40 border-rose-500 shadow-md ring-2 ring-rose-400'
                  : 'bg-rose-50/40 dark:bg-rose-950/20 border-rose-300'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[10px] font-mono font-bold text-rose-700 dark:text-rose-300 bg-rose-100 dark:bg-rose-900/60 px-2 py-0.5 rounded">
                  FLAGGED: HIGH RISK (SEC 8.4)
                </span>
                <span className="text-[10px] font-mono text-slate-400">Liability Cap 10%</span>
              </div>
              <p className="text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                8.4 <span className="font-semibold">Indemnification for Data Breach.</span> The Service Provider shall indemnify, defend, and hold harmless the Client against any and all claims, damages, losses, or liabilities (including unlimited incidental and consequential damages) arising directly or indirectly out of any breach of security, unauthorized access, or loss of Client Data, regardless of negligence or fault on the part of the Service Provider, subject to a liability cap that shall not exceed 10% of the total fees paid in the preceding twelve (12) months.
              </p>
            </div>

            <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              8.5 <span className="font-semibold">Sub-processor Oversight.</span> Service Provider may engage third-party sub-processors to fulfill its obligations under this Agreement, provided that Service Provider remains liable for the acts and omissions of such sub-processors.
            </p>

            {/* Medium Risk Clause Highlighted */}
            <div 
              id="clause-8-6"
              className={`p-4 rounded-lg border-2 transition-all duration-300 relative ${
                activeClause === 'clause-8-6'
                  ? 'bg-amber-50/80 dark:bg-amber-950/40 border-amber-500 shadow-md ring-2 ring-amber-400'
                  : 'bg-amber-50/40 dark:bg-amber-950/20 border-amber-300'
              }`}
            >
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-[10px] font-mono font-bold text-amber-700 dark:text-amber-300 bg-amber-100 dark:bg-amber-900/60 px-2 py-0.5 rounded">
                  FLAGGED: MEDIUM RISK (SEC 8.6)
                </span>
                <span className="text-[10px] font-mono text-slate-400">90-Day Destruction</span>
              </div>
              <p className="text-xs leading-relaxed text-slate-800 dark:text-slate-200">
                8.6 <span className="font-semibold">Return of Materials.</span> Upon termination of this Agreement, Service Provider agrees to return or destroy all Client Data within ninety (90) days, provided that Service Provider may retain one archival copy solely for compliance purposes without ongoing auditing obligations.
              </p>
            </div>

            <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              8.7 <span className="font-semibold">Injunctive Relief.</span> Each party acknowledges that a breach of this Article VIII would cause irreparable harm for which monetary damages alone would be inadequate.
            </p>

            <div className="pt-8 border-t border-slate-200 dark:border-slate-800 flex justify-between text-[10px] font-mono text-slate-400">
              <span>TechNova MSA v2.4</span>
              <span>Page 14 of 32</span>
            </div>
          </div>
        </div>

        {/* Right Pane: AI Analysis & Clause Inspector Panel */}
        <div className="w-full md:w-[380px] lg:w-[420px] bg-white dark:bg-[#151b2d] border-l border-[#c6c6cd]/60 dark:border-[#334155] flex flex-col shrink-0 overflow-y-auto custom-scrollbar">
          
          {/* Panel Header */}
          <div className="p-4 border-b border-[#c6c6cd]/60 dark:border-[#334155] bg-slate-50 dark:bg-[#191f31] flex items-center justify-between sticky top-0 z-10">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span className="font-bold text-xs uppercase font-mono text-slate-900 dark:text-white">
                AI Clause Inspector
              </span>
            </div>
            <span className="text-[11px] font-mono text-slate-500">
              {document.clauses.length} Flagged Clauses
            </span>
          </div>

          {/* Clause Selection List */}
          <div className="p-4 space-y-3 flex-grow">
            {document.clauses.map((clause) => (
              <div
                key={clause.id}
                onClick={() => handleJumpToClause(clause.id, clause.page)}
                className={`p-4 rounded-xl border transition-all cursor-pointer text-left ${
                  activeClause === clause.id
                    ? 'border-black dark:border-white bg-[#f0edef] dark:bg-[#1e293b] shadow-sm'
                    : 'border-[#c6c6cd]/60 dark:border-[#334155] bg-white dark:bg-[#151b2d] hover:bg-slate-50 dark:hover:bg-[#191f31]'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11px] font-mono text-slate-500">
                    {clause.section} • PAGE {clause.page}
                  </span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                    clause.riskLevel === 'high'
                      ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                      : clause.riskLevel === 'medium'
                      ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                      : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                  }`}>
                    {clause.riskLevel}
                  </span>
                </div>

                <h4 className="text-xs font-bold text-slate-900 dark:text-white mb-1">
                  {clause.title}
                </h4>

                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-3">
                  {clause.summary}
                </p>

                <div className="flex items-center justify-between pt-2 border-t border-slate-200 dark:border-slate-700/60 text-[11px]">
                  <span className="text-slate-400">Click to locate</span>
                  <div className="flex items-center gap-1 font-semibold text-blue-600 dark:text-blue-400">
                    <span>JUMP TO CLAUSE</span>
                    <CornerDownRight className="w-3 h-3" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Quick AI Recommendations Footer */}
          <div className="p-4 border-t border-[#c6c6cd]/60 dark:border-[#334155] bg-slate-50 dark:bg-[#191f31]">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-900 dark:text-white">AI Suggestion</span>
              <button 
                onClick={() => setActiveScreen('chat')}
                className="text-xs text-blue-600 dark:text-blue-400 hover:underline"
              >
                Ask in Chat →
              </button>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Section 8.4 creates an asymmetric liability exposure. Recommend standardizing to a 12-month trailing fee reciprocal cap.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};
