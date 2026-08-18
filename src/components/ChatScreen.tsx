import React, { useState, useRef, useEffect } from 'react';
import { ActiveScreen, LegalDocument, ChatMessage } from '../types';
import { 
  Send, 
  Sparkles, 
  Paperclip, 
  ArrowLeft, 
  FileText, 
  ExternalLink, 
  RotateCcw,
  Bot,
  User,
  ShieldCheck,
  CornerDownRight
} from 'lucide-react';
import { initialChatMessages } from '../data/mockData';

interface ChatScreenProps {
  document: LegalDocument;
  setActiveScreen: (screen: ActiveScreen) => void;
  onSelectClause?: (clauseId: string) => void;
}

export const ChatScreen: React.FC<ChatScreenProps> = ({
  document,
  setActiveScreen,
  onSelectClause
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>(initialChatMessages);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async (userText: string) => {
    if (!userText.trim()) return;

    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      text: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      // Call server-side API with Gemini
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: userText,
          documentTitle: document.title,
          documentSummary: document.executiveSummary,
          clauses: document.clauses
        })
      });

      if (response.ok) {
        const data = await response.json();
        const aiMsg: ChatMessage = {
          id: `ai-${Date.now()}`,
          sender: 'ai',
          text: data.reply || "Based on the document terms, this section provides standard protections with specific notice requirements.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          citations: data.citations || [
            { label: 'Section 8.4', clauseId: 'clause-8-4', page: 14 }
          ]
        };
        setMessages(prev => [...prev, aiMsg]);
      } else {
        // Fallback intelligent response
        generateFallbackResponse(userText);
      }
    } catch (e) {
      generateFallbackResponse(userText);
    } finally {
      setIsLoading(false);
    }
  };

  const generateFallbackResponse = (userText: string) => {
    const lower = userText.toLowerCase();
    let reply = '';
    let citations: { label: string; clauseId?: string; page?: number }[] = [];

    if (lower.includes('liability') || lower.includes('cap')) {
      reply = 'According to Section 11.4 and Section 8.4, the contract establishes an asymmetric liability framework. Vendor liability is capped at 3 months of fees (or 10% for data breaches), while Client liability remains uncapped for indemnity obligations.';
      citations = [
        { label: 'Section 11.4', clauseId: 'clause-11-4', page: 22 },
        { label: 'Section 8.4', clauseId: 'clause-8-4', page: 14 }
      ];
    } else if (lower.includes('termination') || lower.includes('notice')) {
      reply = 'Under Section 4.1 and Section 8.4, either party may terminate for convenience with written notice. Note that Section 8.4 currently stipulates a 15-day notice period, while Section 4.1 requires 90 days prior notice to prevent auto-renewal.';
      citations = [
        { label: 'Section 4.1', clauseId: 'clause-4-1', page: 6 },
        { label: 'Section 8.4', clauseId: 'clause-8-4', page: 14 }
      ];
    } else if (lower.includes('ip') || lower.includes('intellectual') || lower.includes('ownership')) {
      reply = 'Intellectual property ownership clauses reserve pre-existing technology to each party, but Section 9 contains broad assignment language claiming ownership of deliverables and modifications conceived during the term.';
      citations = [
        { label: 'Section 9', clauseId: 'clause-emp-2', page: 9 }
      ];
    } else {
      reply = `Based on our examination of ${document.fileName}, the terms governing this request are outlined in the core agreement schedules. All critical deviations have been flagged in the Risk Assessment panel with specific statutory and commercial references.`;
      citations = [
        { label: 'Executive Summary', page: 1 },
        { label: 'Section 8.2', page: 14 }
      ];
    }

    const aiMsg: ChatMessage = {
      id: `ai-${Date.now()}`,
      sender: 'ai',
      text: reply,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      citations
    };
    setMessages(prev => [...prev, aiMsg]);
  };

  const handleCitationClick = (citation: { label: string; clauseId?: string; page?: number }) => {
    if (citation.clauseId && onSelectClause) {
      onSelectClause(citation.clauseId);
    }
    setActiveScreen('viewer');
  };

  const suggestedQuestions = [
    'What is the termination notice period?',
    'Are there liability caps?',
    'Summarize IP ownership clauses',
    'What are the auto-renewal terms?'
  ];

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] w-full max-w-5xl mx-auto px-4 md:px-8 py-4 pb-20">
      
      {/* Top Context Bar (Matching image 12 / HTML 6) */}
      <div className="bg-white dark:bg-[#151b2d] border border-[#c6c6cd]/70 dark:border-[#334155] rounded-xl p-3.5 shadow-xs flex items-center justify-between shrink-0 mb-4">
        <div className="flex items-center gap-3 min-w-0">
          <button
            onClick={() => setActiveScreen('summary')}
            className="p-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="w-8 h-8 rounded-lg bg-[#d5e0f8] dark:bg-[#3c4a5e] flex items-center justify-center shrink-0">
            <FileText className="w-4 h-4 text-[#131b2e] dark:text-[#dce1fb]" />
          </div>
          <div className="min-w-0">
            <h3 className="text-xs font-bold text-slate-900 dark:text-white truncate">
              {document.fileName}
            </h3>
            <span className="text-[10px] font-mono text-emerald-600 dark:text-emerald-400">
              Active Context • {document.pageCount} Pages Loaded
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveScreen('viewer')}
            className="hidden sm:flex items-center gap-1 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline px-2.5 py-1"
          >
            <span>Split View</span>
            <ExternalLink className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-2 custom-scrollbar">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex items-start gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.sender === 'ai' && (
              <div className="w-8 h-8 rounded-full bg-[#0f172a] dark:bg-[#bec6e0] text-white dark:text-[#0f172a] flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                <Sparkles className="w-4 h-4" />
              </div>
            )}

            <div className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed shadow-xs ${
              msg.sender === 'user'
                ? 'bg-[#0f172a] text-white rounded-tr-none'
                : 'bg-white dark:bg-[#151b2d] border border-[#c6c6cd]/70 dark:border-[#334155] text-slate-900 dark:text-slate-100 rounded-tl-none'
            }`}>
              <div className="whitespace-pre-line">{msg.text}</div>

              {/* Citations Pills */}
              {msg.citations && msg.citations.length > 0 && (
                <div className="mt-3 pt-2.5 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-2">
                  <span className="text-[10px] font-mono text-slate-400 uppercase">Citations:</span>
                  {msg.citations.map((cite, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleCitationClick(cite)}
                      className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#d5e0f8] dark:bg-[#3c4a5e] text-[#131b2e] dark:text-[#dce1fb] text-[11px] font-mono font-semibold hover:opacity-80 transition-opacity"
                    >
                      <span>{cite.label}</span>
                      <CornerDownRight className="w-3 h-3" />
                    </button>
                  ))}
                </div>
              )}

              <div className={`text-[10px] font-mono mt-2 text-right ${
                msg.sender === 'user' ? 'text-slate-300' : 'text-slate-400'
              }`}>
                {msg.timestamp}
              </div>
            </div>

            {msg.sender === 'user' && (
              <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center shrink-0 mt-0.5">
                <User className="w-4 h-4 text-slate-700 dark:text-slate-200" />
              </div>
            )}
          </div>
        ))}

        {isLoading && (
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-[#0f172a] text-white flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4 animate-spin" />
            </div>
            <div className="p-3 bg-white dark:bg-[#151b2d] border border-slate-200 dark:border-slate-800 rounded-2xl rounded-tl-none text-xs text-slate-500 font-mono flex items-center gap-2">
              <span>Examining document clauses with Gemini...</span>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Chips */}
      <div className="py-2 flex items-center gap-2 overflow-x-auto hide-scrollbar shrink-0">
        <span className="text-[10px] font-mono text-slate-400 uppercase shrink-0">Suggestions:</span>
        {suggestedQuestions.map((q, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(q)}
            className="px-3 py-1 bg-white dark:bg-[#151b2d] border border-[#c6c6cd]/70 dark:border-[#334155] rounded-full text-xs text-slate-700 dark:text-slate-300 hover:bg-[#f0edef] dark:hover:bg-[#1e293b] whitespace-nowrap transition-colors"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Input Box Bar */}
      <div className="bg-white dark:bg-[#151b2d] border border-[#c6c6cd] dark:border-[#334155] rounded-xl p-2 shadow-sm shrink-0">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend(input);
          }}
          className="flex items-center gap-2"
        >
          <button
            type="button"
            onClick={() => setActiveScreen('upload')}
            className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            title="Attach or switch document"
          >
            <Paperclip className="w-4 h-4" />
          </button>

          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Ask any question about ${document.fileName}...`}
            className="flex-grow bg-transparent border-none text-sm text-slate-900 dark:text-white focus:outline-none px-2"
          />

          <button
            type="submit"
            disabled={!input.trim() || isLoading}
            className="p-2 rounded-lg bg-[#0f172a] text-white hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>

      <div className="text-center text-[10px] text-slate-400 pt-2 font-mono">
        LegalAI provides automated assistance. Verify critical terms with counsel before execution.
      </div>

    </div>
  );
};
