import React, { useState } from 'react';
import { ActiveScreen, LegalDocument, RiskLevel } from '../types';
import { 
  ArrowLeft, 
  ShieldAlert, 
  AlertTriangle, 
  CheckCircle2, 
  ExternalLink, 
  Filter, 
  Sparkles,
  Layers,
  ArrowRight
} from 'lucide-react';

interface ClauseAnalysisScreenProps {
  document: LegalDocument;
  setActiveScreen: (screen: ActiveScreen) => void;
  onSelectClause: (clauseId: string) => void;
}

export const ClauseAnalysisScreen: React.FC<ClauseAnalysisScreenProps> = ({
  document,
  setActiveScreen,
  onSelectClause
}) => {
  const [filter, setFilter] = useState<'all' | RiskLevel>('all');

  const filteredClauses = filter === 'all' 
    ? document.clauses 
    : document.clauses.filter(c => c.riskLevel === filter);

  const getRiskBadge = (risk: RiskLevel) => {
    switch (risk) {
      case 'high':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-[#ffdad6] dark:bg-rose-950 text-[#93000a] dark:text-rose-300 border border-rose-200 dark:border-rose-800">
            <ShieldAlert className="w-3.5 h-3.5 text-rose-600" />
            HIGH RISK
          </span>
        );
      case 'medium':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
            MEDIUM RISK
          </span>
        );
      case 'low':
      case 'favorable':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            LOW RISK / STANDARD
          </span>
        );
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 md:px-8 py-6 pb-24 space-y-6">
      
      {/* Back Link */}
      <button
        onClick={() => setActiveScreen('summary')}
        className="inline-flex items-center gap-1.5 text-xs font-mono text-[#76777d] dark:text-[#94a3b8] hover:text-black dark:hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>BACK TO {document.fileName} SUMMARY</span>
      </button>

      {/* Header (Matching image 8 / HTML 4) */}
      <div className="space-y-1">
        <h1 className="text-2xl md:text-3xl font-bold text-[#1b1b1d] dark:text-[#dce1fb]">
          Clause Analysis
        </h1>
        <p className="text-sm text-[#45464d] dark:text-[#94a3b8]">
          AI has detected <span className="font-semibold text-slate-900 dark:text-white">{document.clauses.length} key clauses</span> requiring your attention. Review the extracted terms and identified risks below.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 pt-2 border-b border-[#c6c6cd]/50 dark:border-[#334155] pb-4">
        <button
          onClick={() => setFilter('all')}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
            filter === 'all'
              ? 'bg-[#0f172a] text-white dark:bg-white dark:text-[#0f172a]'
              : 'bg-white dark:bg-[#151b2d] border border-[#c6c6cd] dark:border-[#334155] text-slate-700 dark:text-slate-300 hover:bg-slate-50'
          }`}
        >
          All Clauses ({document.clauses.length})
        </button>

        <button
          onClick={() => setFilter('high')}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
            filter === 'high'
              ? 'bg-rose-600 text-white'
              : 'bg-white dark:bg-[#151b2d] border border-[#c6c6cd] dark:border-[#334155] text-rose-700 dark:text-rose-400 hover:bg-rose-50'
          }`}
        >
          High Risk ({document.clauses.filter(c => c.riskLevel === 'high').length})
        </button>

        <button
          onClick={() => setFilter('medium')}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
            filter === 'medium'
              ? 'bg-amber-600 text-white'
              : 'bg-white dark:bg-[#151b2d] border border-[#c6c6cd] dark:border-[#334155] text-amber-700 dark:text-amber-400 hover:bg-amber-50'
          }`}
        >
          Medium Risk ({document.clauses.filter(c => c.riskLevel === 'medium').length})
        </button>

        <button
          onClick={() => setFilter('low')}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
            filter === 'low'
              ? 'bg-emerald-600 text-white'
              : 'bg-white dark:bg-[#151b2d] border border-[#c6c6cd] dark:border-[#334155] text-emerald-700 dark:text-emerald-400 hover:bg-emerald-50'
          }`}
        >
          Standard / Low ({document.clauses.filter(c => c.riskLevel === 'low' || c.riskLevel === 'favorable').length})
        </button>
      </div>

      {/* Clause Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredClauses.map((clause) => (
          <div
            key={clause.id}
            className="bg-white dark:bg-[#151b2d] border border-[#c6c6cd]/70 dark:border-[#334155] rounded-xl p-6 shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow relative group"
          >
            <div>
              {/* Card Header */}
              <div className="flex items-start justify-between gap-3 mb-3">
                <div>
                  <span className="text-[11px] font-mono text-[#76777d] dark:text-[#94a3b8] block">
                    {clause.section} • PAGE {clause.page}
                  </span>
                  <h3 className="text-base font-bold text-[#1b1b1d] dark:text-[#dce1fb] mt-0.5">
                    {clause.title}
                  </h3>
                </div>
                {getRiskBadge(clause.riskLevel)}
              </div>

              {/* Summary */}
              <p className="text-xs text-[#45464d] dark:text-[#cbd5e1] leading-relaxed mb-4">
                {clause.summary}
              </p>

              {/* Key Findings Checklist */}
              <div className="p-3 bg-[#f6f3f5] dark:bg-[#191f31] rounded-lg border border-[#c6c6cd]/50 dark:border-[#334155] mb-4 space-y-1.5">
                <span className="text-[10px] font-mono uppercase text-[#76777d] dark:text-[#94a3b8] font-semibold block">
                  Identified Deviations & Rules:
                </span>
                {clause.keyFindings.map((finding, idx) => (
                  <div key={idx} className="flex items-start gap-1.5 text-xs text-[#1b1b1d] dark:text-slate-200">
                    <span className="text-slate-400 shrink-0">•</span>
                    <span>{finding}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Action */}
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <span className="text-[11px] font-mono text-slate-400">
                Extracted verbatim
              </span>
              <button
                onClick={() => {
                  onSelectClause(clause.id);
                  setActiveScreen('viewer');
                }}
                className="px-3 py-1.5 rounded bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold flex items-center gap-1.5 hover:opacity-90 transition-opacity"
              >
                <span>View in Document</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Action Footer */}
      <div className="p-5 bg-[#f0edef] dark:bg-[#191f31] rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Sparkles className="w-5 h-5 text-indigo-600" />
          <div className="text-xs">
            <span className="font-bold text-[#1b1b1d] dark:text-white block">Looking for a customized clause comparison?</span>
            <span className="text-[#45464d] dark:text-[#94a3b8]">You can ask questions directly in the Document Q&A workspace.</span>
          </div>
        </div>
        <button
          onClick={() => setActiveScreen('chat')}
          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold shrink-0"
        >
          Open Document Q&A
        </button>
      </div>

    </div>
  );
};
