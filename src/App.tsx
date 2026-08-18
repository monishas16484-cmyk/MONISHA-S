import React, { useState, useEffect } from 'react';
import { ActiveScreen, LegalDocument } from './types';
import { sampleDocuments } from './data/mockData';
import { Header } from './components/Header';
import { MobileBottomNav, DesktopSidebar } from './components/Navigation';
import { HomeScreen } from './components/HomeScreen';
import { DashboardScreen } from './components/DashboardScreen';
import { UploadScreen } from './components/UploadScreen';
import { DocumentSummaryScreen } from './components/DocumentSummaryScreen';
import { ClauseAnalysisScreen } from './components/ClauseAnalysisScreen';
import { SplitDocumentViewer } from './components/SplitDocumentViewer';
import { ChatScreen } from './components/ChatScreen';
import { MyDocumentsScreen } from './components/MyDocumentsScreen';
import { FinalReportScreen } from './components/FinalReportScreen';
import { AuthModal } from './components/AuthModal';

export function App() {
  const [activeScreen, setActiveScreen] = useState<ActiveScreen>('home');
  const [documents, setDocuments] = useState<LegalDocument[]>(sampleDocuments);
  const [selectedDocument, setSelectedDocument] = useState<LegalDocument>(sampleDocuments[0]);
  const [selectedClauseId, setSelectedClauseId] = useState<string>('clause-8-4');
  const [isDark, setIsDark] = useState<boolean>(false);
  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);
  const [userEmail, setUserEmail] = useState<string | null>('counsel@globalfirm.com');

  // Dark mode effect on html class
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }
  }, [isDark]);

  const handleDeleteDocument = (id: string) => {
    setDocuments(prev => prev.filter(d => d.id !== id));
  };

  const handleSelectClause = (clauseId: string) => {
    setSelectedClauseId(clauseId);
    setActiveScreen('viewer');
  };

  return (
    <div className="min-h-screen bg-[#fcf8fa] dark:bg-[#0c1324] text-[#1b1b1d] dark:text-[#bec6e0] flex flex-col font-sans transition-colors duration-200">
      
      {/* Top Header */}
      <Header
        activeScreen={activeScreen}
        setActiveScreen={setActiveScreen}
        isDark={isDark}
        setIsDark={setIsDark}
        onOpenAuth={() => setIsAuthOpen(true)}
        userEmail={userEmail}
      />

      {/* Main Content Layout with Desktop Sidebar */}
      <div className="flex-1 flex pt-16">
        
        {/* Desktop Sidebar (visible on non-home screens or collapsible) */}
        {activeScreen !== 'home' && (
          <DesktopSidebar
            activeScreen={activeScreen}
            setActiveScreen={setActiveScreen}
          />
        )}

        {/* Dynamic Screen View */}
        <main className={`flex-1 transition-all duration-200 ${
          activeScreen !== 'home' ? 'md:pl-64' : 'w-full'
        }`}>
          {activeScreen === 'home' && (
            <HomeScreen setActiveScreen={setActiveScreen} />
          )}

          {activeScreen === 'dashboard' && (
            <DashboardScreen
              documents={documents}
              setActiveScreen={setActiveScreen}
              onSelectDocument={(doc) => setSelectedDocument(doc)}
            />
          )}

          {activeScreen === 'upload' && (
            <UploadScreen
              setActiveScreen={setActiveScreen}
              onSelectDocument={(doc) => setSelectedDocument(doc)}
              availableDocs={documents}
            />
          )}

          {activeScreen === 'summary' && (
            <DocumentSummaryScreen
              document={selectedDocument}
              setActiveScreen={setActiveScreen}
              onSelectClause={handleSelectClause}
            />
          )}

          {activeScreen === 'clauses' && (
            <ClauseAnalysisScreen
              document={selectedDocument}
              setActiveScreen={setActiveScreen}
              onSelectClause={handleSelectClause}
            />
          )}

          {activeScreen === 'viewer' && (
            <SplitDocumentViewer
              document={selectedDocument}
              setActiveScreen={setActiveScreen}
              selectedClauseId={selectedClauseId}
            />
          )}

          {activeScreen === 'chat' && (
            <ChatScreen
              document={selectedDocument}
              setActiveScreen={setActiveScreen}
              onSelectClause={handleSelectClause}
            />
          )}

          {activeScreen === 'docs' && (
            <MyDocumentsScreen
              documents={documents}
              onSelectDocument={(doc) => setSelectedDocument(doc)}
              setActiveScreen={setActiveScreen}
              onDeleteDocument={handleDeleteDocument}
            />
          )}

          {activeScreen === 'report' && (
            <FinalReportScreen
              document={selectedDocument}
              setActiveScreen={setActiveScreen}
            />
          )}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav
        activeScreen={activeScreen}
        setActiveScreen={setActiveScreen}
      />

      {/* Authentication Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={(email) => setUserEmail(email)}
      />

    </div>
  );
}

export default App;
