import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Header from './components/Header.tsx';
import Footer from './components/Footer.tsx';
import Landing from './views/Landing.tsx';
import Success from './views/Success.tsx';
import Editor from './views/Editor.tsx';
import AllTools from './views/AllTools.tsx';
import GenericToolPage from './views/GenericToolPage.tsx';
import type { ToolType } from './views/GenericToolPage.tsx';

const TOOL_VIEWS: ToolType[] = ['pdf-to-word', 'word-to-pdf', 'compress-pdf', 'protect-pdf', 'pdf-to-jpg', 'split-pdf', 'merge-pdf'];

export default function App() {
  const [view, setView] = useState('all');
  const [currentFile, setCurrentFile] = useState<File | null>(null);
  const [convertedBlob, setConvertedBlob] = useState<Blob | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  const renderView = () => {
    if (TOOL_VIEWS.includes(view as ToolType)) {
      return (
        <GenericToolPage
          toolType={view as ToolType}
          onNavigate={setView}
          setCurrentFile={setCurrentFile}
          setConvertedBlob={setConvertedBlob}
        />
      );
    }

    switch (view) {
      case 'landing':
        return <Landing onNavigate={setView} />;
      case 'tool':
        return <Landing onNavigate={setView} />;
      case 'success':
        return <Success onNavigate={setView} currentFile={currentFile} convertedBlob={convertedBlob} />;
      case 'editor':
        return <Editor />;
      case 'all':
        return <AllTools onNavigate={setView} />;
      default:
        return <AllTools onNavigate={setView} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface overflow-x-hidden">
      <Header onNavigate={setView} activeView={view} />
      
      <main className="flex-grow flex flex-col">
        <AnimatePresence mode="wait">
          <motion.div
            key={view}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="flex-grow flex flex-col"
          >
            {renderView()}
          </motion.div>
        </AnimatePresence>
      </main>

      {view !== 'editor' && <Footer />}
    </div>
  );
}
