import React, { useState } from 'react';
import { ActiveScreen, LegalDocument, RiskLevel } from '../types';
import { 
  Search, 
  Filter, 
  UploadCloud, 
  FileText, 
  ExternalLink, 
  Trash2, 
  Sparkles, 
  Download, 
  MessageSquare, 
  ShieldAlert,
  Loader2,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';

interface MyDocumentsScreenProps {
  documents: LegalDocument[];
  onSelectDocument: (doc: LegalDocument) => void;
  setActiveScreen: (screen: ActiveScreen) => void;
  onDeleteDocument: (id: string) => void;
}

export const MyDocumentsScreen: React.FC<MyDocumentsScreenProps> = ({
  documents,
  onSelectDocument,
  setActiveScreen,
  onDeleteDocument
}) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [riskFilter, setRiskFilter] = useState<string>('all');

  const filteredDocs = documents.filter(doc => {
    const matchesSearch = doc.title.toLowerCase().includes(search.toLowerCase()) ||
                          doc.fileName.toLowerCase().includes(search.toLowerCase()) ||
                          (doc.vendorName && doc.vendorName.toLowerCase().includes(search.toLowerCase()));
    const matchesStatus = statusFilter === 'all' || doc.status === statusFilter;
    const matchesRisk = riskFilter === 'all' || doc.overallRiskLevel === riskFilter;
    return matchesSearch && matchesStatus && matchesRisk;
  });

  const getRiskBadge = (doc: LegalDocument) => {
    if (doc.status === 'analyzing') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono bg-blue-50 dark:bg-blue-950 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
          <Loader2 className="w-3 h-3 animate-spin" />
          Analyzing...
        </span>
      );
    }

    switch (doc.overallRiskLevel) {
      case 'high':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono font-semibold bg-rose-100 dark:bg-rose-950 text-rose-800 dark:text-rose-300 border border-rose-200 dark:border-rose-800">
            <span className="w-2 h-2 rounded-full bg-rose-600"></span>
            High Risk ({doc.overallRiskScore}/100)
          </span>
        );
      case 'medium':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono font-semibold bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
            <span className="w-2 h-2 rounded-full bg-amber-600"></span>
            Med Risk ({doc.overallRiskScore}/100)
          </span>
        );
      case 'low':
      case 'favorable':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
            <span className="w-2 h-2 rounded-full bg-emerald-600"></span>
            Low Risk ({doc.overallRiskScore}/100)
          </span>
        );
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4 md:px-8 py-6 pb-24 space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-[#1b1b1d] dark:text-[#dce1fb]">
            Document Vault
          </h1>
          <p className="text-sm text-[#45464d] dark:text-[#94a3b8] mt-0.5">
            Manage, cross-examine, and export all enterprise contracts.
          </p>
        </div>

        <button
          onClick={() => setActiveScreen('upload')}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#0f172a] hover:bg-slate-800 text-white rounded-lg text-sm font-semibold shadow-sm transition-colors"
        >
          <UploadCloud className="w-4 h-4" />
          <span>Upload Document</span>
        </button>
      </div>

      {/* Filter & Search Bar (Matching image 16 / HTML 8) */}
      <div className="bg-white dark:bg-[#151b2d] border border-[#c6c6cd]/70 dark:border-[#334155] rounded-xl p-4 shadow-xs flex flex-col md:flex-row items-stretch md:items-center gap-3">
        <div className="relative flex-grow">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search documents, entities, or keywords..."
            className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 dark:bg-[#191f31] border border-[#c6c6cd] dark:border-[#334155] rounded-lg text-slate-900 dark:text-white focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 text-xs bg-slate-50 dark:bg-[#191f31] border border-[#c6c6cd] dark:border-[#334155] rounded-lg text-slate-700 dark:text-slate-200 focus:outline-none font-mono"
          >
            <option value="all">All Statuses</option>
            <option value="analyzed">Analyzed</option>
            <option value="analyzing">Processing</option>
          </select>

          <select
            value={riskFilter}
            onChange={(e) => setRiskFilter(e.target.value)}
            className="px-3 py-2 text-xs bg-slate-50 dark:bg-[#191f31] border border-[#c6c6cd] dark:border-[#334155] rounded-lg text-slate-700 dark:text-slate-200 focus:outline-none font-mono"
          >
            <option value="all">Any Risk Level</option>
            <option value="high">High Risk</option>
            <option value="medium">Medium Risk</option>
            <option value="low">Low Risk</option>
          </select>
        </div>
      </div>

      {/* Documents Table */}
      <div className="bg-white dark:bg-[#151b2d] border border-[#c6c6cd]/70 dark:border-[#334155] rounded-xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-[#191f31] border-b border-[#c6c6cd]/60 dark:border-[#334155] text-[11px] font-mono uppercase text-[#76777d] dark:text-[#94a3b8]">
              <tr>
                <th className="py-3.5 px-4 font-semibold">Document Name</th>
                <th className="py-3.5 px-4 font-semibold hidden sm:table-cell">Type</th>
                <th className="py-3.5 px-4 font-semibold hidden md:table-cell">Date Added</th>
                <th className="py-3.5 px-4 font-semibold">Risk Status</th>
                <th className="py-3.5 px-4 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredDocs.map((doc) => (
                <tr 
                  key={doc.id}
                  className="hover:bg-slate-50 dark:hover:bg-[#1e293b]/50 transition-colors group"
                >
                  {/* Title & File Name */}
                  <td className="py-3.5 px-4">
                    <div 
                      onClick={() => {
                        onSelectDocument(doc);
                        setActiveScreen('summary');
                      }}
                      className="cursor-pointer"
                    >
                      <div className="font-bold text-slate-900 dark:text-white hover:underline flex items-center gap-2">
                        <FileText className="w-4 h-4 text-slate-400 shrink-0" />
                        <span className="truncate max-w-xs">{doc.fileName}</span>
                      </div>
                      <div className="text-[11px] text-slate-500 truncate max-w-xs pl-6">
                        {doc.vendorName || doc.title} • {doc.fileSize}
                      </div>
                    </div>
                  </td>

                  {/* Format */}
                  <td className="py-3.5 px-4 hidden sm:table-cell font-mono text-slate-600 dark:text-slate-300">
                    <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-[10px]">
                      {doc.type}
                    </span>
                  </td>

                  {/* Date */}
                  <td className="py-3.5 px-4 hidden md:table-cell text-slate-500 font-mono text-[11px]">
                    {doc.dateAdded}
                  </td>

                  {/* Risk Badge */}
                  <td className="py-3.5 px-4">
                    {getRiskBadge(doc)}
                  </td>

                  {/* Action Buttons */}
                  <td className="py-3.5 px-4 text-right">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        onClick={() => {
                          onSelectDocument(doc);
                          setActiveScreen('viewer');
                        }}
                        className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 font-semibold text-[11px] transition-colors"
                        title="Split Screen Viewer"
                      >
                        View
                      </button>

                      <button
                        onClick={() => {
                          onSelectDocument(doc);
                          setActiveScreen('report');
                        }}
                        className="px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 font-semibold text-[11px] transition-colors"
                        title="Executive Report"
                      >
                        Report
                      </button>

                      <button
                        onClick={() => {
                          onSelectDocument(doc);
                          setActiveScreen('chat');
                        }}
                        className="p-1 rounded text-slate-400 hover:text-slate-600 dark:hover:text-white"
                        title="Chat Q&A"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                      </button>

                      <button
                        onClick={() => onDeleteDocument(doc.id)}
                        className="p-1 rounded text-slate-400 hover:text-red-600 transition-colors"
                        title="Delete Document"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredDocs.length === 0 && (
          <div className="p-8 text-center text-slate-500">
            No documents matching your search criteria.
          </div>
        )}
      </div>

    </div>
  );
};
