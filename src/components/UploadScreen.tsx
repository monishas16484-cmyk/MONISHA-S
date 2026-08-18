import React, { useState } from 'react';
import { ActiveScreen, LegalDocument } from '../types';
import { 
  CloudUpload, 
  FileText, 
  X, 
  Sparkles, 
  FileCheck, 
  AlertCircle,
  FileCode,
  ArrowRight
} from 'lucide-react';

interface UploadScreenProps {
  setActiveScreen: (screen: ActiveScreen) => void;
  onSelectDocument: (doc: LegalDocument) => void;
  availableDocs: LegalDocument[];
}

export const UploadScreen: React.FC<UploadScreenProps> = ({
  setActiveScreen,
  onSelectDocument,
  availableDocs
}) => {
  const [selectedFileName, setSelectedFileName] = useState('Employment_Contract.pdf');
  const [fileSize, setFileSize] = useState('16.2 MB / 25 MB');
  const [progress, setProgress] = useState(65);
  const [isUploading, setIsUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      setSelectedFileName(file.name);
      const mb = (file.size / (1024 * 1024)).toFixed(1);
      setFileSize(`${mb} MB / 25 MB`);
      startSimulation();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFileName(file.name);
      const mb = (file.size / (1024 * 1024)).toFixed(1);
      setFileSize(`${mb} MB / 25 MB`);
      startSimulation();
    }
  };

  const startSimulation = () => {
    setIsUploading(true);
    setProgress(15);
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          return 100;
        }
        return prev + 25;
      });
    }, 300);
  };

  const handleAnalyze = () => {
    // Find matching document or default to Employment Contract or MSA
    const doc = availableDocs.find(d => d.fileName.toLowerCase().includes(selectedFileName.toLowerCase().replace('.pdf',''))) 
      || availableDocs[1] || availableDocs[0];
    onSelectDocument(doc);
    setActiveScreen('summary');
  };

  return (
    <div className="flex-grow pt-6 pb-28 px-4 md:px-8 w-full max-w-3xl mx-auto flex flex-col">
      {/* Page Context Header */}
      <div className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-[#1b1b1d] dark:text-[#dce1fb]">
          Upload Document
        </h1>
        <p className="text-sm text-[#45464d] dark:text-[#94a3b8] mt-1">
          Securely process your legal files for deep AI analysis and clause risk scoring.
        </p>
      </div>

      {/* Drag and Drop Zone */}
      <div
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        className={`w-full rounded-xl border-2 border-dashed transition-all duration-300 flex flex-col items-center justify-center py-12 px-6 text-center cursor-pointer mb-6 relative overflow-hidden group ${
          dragActive
            ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/30'
            : 'border-[#c6c6cd] dark:border-[#334155] bg-[#f6f3f5] dark:bg-[#151b2d] hover:bg-[#f0edef] dark:hover:bg-[#191f31]'
        }`}
      >
        <input
          type="file"
          id="file-upload"
          className="absolute inset-0 opacity-0 cursor-pointer"
          onChange={handleFileChange}
          accept=".pdf,.docx,.txt"
        />

        <div className="w-16 h-16 rounded-full bg-white dark:bg-[#1e293b] flex items-center justify-center mb-4 shadow-sm border border-[#c6c6cd]/50 dark:border-[#334155] group-hover:scale-110 transition-transform">
          <CloudUpload className="w-8 h-8 text-[#0F172A] dark:text-[#bec6e0]" />
        </div>

        <h3 className="text-lg font-semibold text-[#1b1b1d] dark:text-[#dce1fb] mb-1">
          Tap to upload or drag and drop
        </h3>
        <p className="text-xs text-[#45464d] dark:text-[#94a3b8] max-w-xs">
          Ensure your document is legible and complete for accurate AI extraction.
        </p>

        {/* Format Support Indicators */}
        <div className="flex items-center gap-4 mt-6 p-2.5 rounded-lg bg-white dark:bg-[#1e293b] border border-[#c6c6cd]/50 dark:border-[#334155] shadow-xs">
          <div className="flex items-center gap-1.5 text-xs text-[#45464d] dark:text-[#94a3b8]">
            <FileText className="w-4 h-4 text-red-500" />
            <span className="font-mono font-medium">PDF</span>
          </div>
          <div className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-700"></div>
          <div className="flex items-center gap-1.5 text-xs text-[#45464d] dark:text-[#94a3b8]">
            <FileText className="w-4 h-4 text-blue-500" />
            <span className="font-mono font-medium">DOCX</span>
          </div>
          <div className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-700"></div>
          <div className="flex items-center gap-1.5 text-xs text-[#45464d] dark:text-[#94a3b8]">
            <FileCode className="w-4 h-4 text-emerald-500" />
            <span className="font-mono font-medium">TXT</span>
          </div>
        </div>

        <p className="text-[11px] font-mono text-[#76777d] dark:text-[#94a3b8] mt-3">
          MAX FILE SIZE: 25MB • END-TO-END ENCRYPTED
        </p>
      </div>

      {/* Upload Progress Component (Matching image 6 / HTML 3) */}
      <div className="w-full bg-white dark:bg-[#151b2d] border border-[#c6c6cd]/80 dark:border-[#334155] rounded-xl p-4 shadow-sm relative overflow-hidden mb-6">
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-lg bg-[#d5e0f8] dark:bg-[#3c4a5e] flex items-center justify-center shrink-0">
            <FileText className="w-5 h-5 text-[#131b2e] dark:text-[#dce1fb]" />
          </div>

          <div className="flex-grow min-w-0">
            <div className="flex justify-between items-center mb-1">
              <span className="text-sm font-semibold text-[#1b1b1d] dark:text-[#dce1fb] truncate pr-4">
                {selectedFileName}
              </span>
              <button 
                onClick={() => setSelectedFileName('Master_Services_Agreement_TechNova_v2.4.pdf')}
                className="text-slate-400 hover:text-red-500 p-1"
                title="Remove file"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex justify-between items-center mb-2 text-xs font-mono">
              <span className="text-[#45464d] dark:text-[#94a3b8]">{fileSize}</span>
              <span className="font-bold text-[#000000] dark:text-[#bec6e0]">{progress}%</span>
            </div>

            {/* Progress Bar Track */}
            <div className="w-full h-1.5 bg-[#eae7e9] dark:bg-[#2e3447] rounded-full overflow-hidden">
              <div 
                className="h-full bg-[#000000] dark:bg-[#bec6e0] rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Quick Preset Contracts Section */}
      <div className="mb-6">
        <span className="text-xs font-mono uppercase text-[#76777d] dark:text-[#94a3b8] block mb-2 font-semibold">
          Or Select a Sample Enterprise Contract
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {availableDocs.slice(0, 4).map((doc) => (
            <button
              key={doc.id}
              onClick={() => {
                setSelectedFileName(doc.fileName);
                setFileSize(doc.fileSize);
                setProgress(100);
                onSelectDocument(doc);
              }}
              className={`p-3 rounded-lg border text-left flex items-center justify-between transition-all ${
                selectedFileName === doc.fileName
                  ? 'border-black dark:border-white bg-[#f0edef] dark:bg-[#1e293b]'
                  : 'border-[#c6c6cd]/60 dark:border-[#334155] bg-white dark:bg-[#151b2d] hover:bg-slate-50 dark:hover:bg-[#191f31]'
              }`}
            >
              <div className="truncate pr-2">
                <div className="text-xs font-semibold text-[#1b1b1d] dark:text-[#dce1fb] truncate">
                  {doc.title}
                </div>
                <div className="text-[10px] font-mono text-[#76777d] dark:text-[#94a3b8]">
                  {doc.fileSize} • {doc.overallRiskLevel.toUpperCase()} RISK
                </div>
              </div>
              <FileCheck className="w-4 h-4 text-slate-400 shrink-0" />
            </button>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-4 flex flex-col sm:flex-row gap-3 w-full">
        <button
          onClick={() => setActiveScreen('home')}
          className="flex-1 py-3 px-6 rounded-full border border-[#c6c6cd] dark:border-[#334155] bg-white dark:bg-[#151b2d] text-[#1b1b1d] dark:text-white font-semibold text-sm hover:bg-[#f6f3f5] dark:hover:bg-[#1e293b] transition-colors"
        >
          Cancel
        </button>
        <button
          onClick={handleAnalyze}
          className="flex-1 py-3 px-6 rounded-full bg-[#000000] dark:bg-white text-white dark:text-[#000000] font-semibold text-sm flex items-center justify-center gap-2 hover:opacity-90 transition-opacity shadow-md"
        >
          <Sparkles className="w-4 h-4" />
          <span>Analyze Document</span>
        </button>
      </div>
    </div>
  );
};
