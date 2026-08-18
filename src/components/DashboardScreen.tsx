import React from 'react';
import { ActiveScreen, LegalDocument } from '../types';
import { 
  Sparkles, 
  ShieldAlert, 
  FileText, 
  ChevronRight, 
  ArrowRight, 
  TrendingUp, 
  UploadCloud, 
  Clock, 
  AlertTriangle, 
  CheckCircle2,
  Layers
} from 'lucide-react';

interface DashboardScreenProps {
  documents: LegalDocument[];
  setActiveScreen: (screen: ActiveScreen) => void;
  onSelectDocument: (doc: LegalDocument) => void;
}

export const DashboardScreen: React.FC<DashboardScreenProps> = ({
  documents,
  setActiveScreen,
  onSelectDocument
}) => {
  const activeDoc = documents[0]; // Master Services Agreement

  return (
    <div className="w-full max-w-5xl mx-auto px-4 md:px-8 py-6 pb-24 space-y-6">
      
      {/* Ready for Review Hero Card (Matching image 20 / HTML 10) */}
      <div className="bg-gradient-to-r from-[#131b2e] via-[#1e293b] to-[#0f172a] text-white rounded-2xl p-6 sm:p-8 border border-slate-700 shadow-lg relative overflow-hidden flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="relative z-10 space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 text-xs font-mono border border-rose-500/30">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Ready for Review • 3 Critical Deviations</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            {activeDoc.title}
          </h2>

          <p className="text-xs sm:text-sm text-slate-300 max-w-xl leading-relaxed">
            AI analysis identified high-exposure indemnity caps and data sovereignty clauses requiring immediate counsel revision.
          </p>
        </div>

        <div className="relative z-10 flex sm:flex-col gap-2.5 shrink-0">
          <button
            onClick={() => {
              onSelectDocument(activeDoc);
              setActiveScreen('summary');
            }}
            className="px-6 py-3 rounded-xl bg-white text-[#0f172a] hover:bg-slate-100 font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2"
          >
            <span>Review Now</span>
            <ArrowRight className="w-4 h-4" />
          </button>
          
          <button
            onClick={() => {
              onSelectDocument(activeDoc);
              setActiveScreen('viewer');
            }}
            className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs border border-white/20 transition-all text-center"
          >
            Split Screen
          </button>
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-[#151b2d] border border-[#c6c6cd]/70 dark:border-[#334155] rounded-xl p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase text-[#76777d] dark:text-[#94a3b8] font-semibold">
              Documents Analyzed
            </span>
            <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 flex items-center justify-center">
              <FileText className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-3xl font-bold text-slate-900 dark:text-white font-mono">12</div>
            <div className="text-[11px] text-emerald-600 dark:text-emerald-400 font-mono mt-0.5">
              +3 uploaded this week
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-[#151b2d] border border-[#c6c6cd]/70 dark:border-[#334155] rounded-xl p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase text-[#76777d] dark:text-[#94a3b8] font-semibold">
              High Risk Items
            </span>
            <div className="w-8 h-8 rounded-lg bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300 flex items-center justify-center">
              <ShieldAlert className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-3xl font-bold text-rose-600 font-mono">2</div>
            <div className="text-[11px] text-rose-500 font-mono mt-0.5">
              Requires partner attention
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-[#151b2d] border border-[#c6c6cd]/70 dark:border-[#334155] rounded-xl p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase text-[#76777d] dark:text-[#94a3b8] font-semibold">
              Clauses Detected
            </span>
            <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 flex items-center justify-center">
              <Layers className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3">
            <div className="text-3xl font-bold text-slate-900 dark:text-white font-mono">48</div>
            <div className="text-[11px] text-slate-500 font-mono mt-0.5">
              Auto-categorized & indexed
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity Section */}
      <div className="bg-white dark:bg-[#151b2d] border border-[#c6c6cd]/70 dark:border-[#334155] rounded-xl p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-[#1b1b1d] dark:text-[#dce1fb]">
              Recent Activity & Ingested Contracts
            </h3>
            <p className="text-xs text-[#76777d] dark:text-[#94a3b8]">
              Click any document to inspect clause risk matrices.
            </p>
          </div>

          <button
            onClick={() => setActiveScreen('docs')}
            className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
          >
            <span>View All (6)</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {documents.map((doc) => (
            <div
              key={doc.id}
              onClick={() => {
                onSelectDocument(doc);
                setActiveScreen('summary');
              }}
              className="py-3.5 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-[#1e293b]/60 px-3 rounded-lg transition-colors cursor-pointer group"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0">
                  <FileText className="w-4 h-4 text-slate-500" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-xs font-bold text-slate-900 dark:text-white truncate group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {doc.fileName}
                  </h4>
                  <div className="flex items-center gap-2 text-[11px] font-mono text-slate-500">
                    <span>{doc.dateAdded}</span>
                    <span>•</span>
                    <span>{doc.fileSize}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span className={`px-2.5 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${
                  doc.overallRiskLevel === 'high'
                    ? 'bg-rose-100 text-rose-800 dark:bg-rose-950 dark:text-rose-300'
                    : doc.overallRiskLevel === 'medium'
                    ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300'
                    : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                }`}>
                  {doc.overallRiskLevel} Risk
                </span>

                <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
