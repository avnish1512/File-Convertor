import { motion } from "motion/react";
import { CheckCircle2, Download, RefreshCw, Share2, Trash2, Edit3, Archive, Lock, Layers, ArrowRight, FileText } from "lucide-react";
import { saveAs } from 'file-saver';

interface SuccessProps {
  onNavigate: (view: string) => void;
  currentFile: File | null;
  convertedBlob: Blob | null;
}

export default function Success({ onNavigate, currentFile, convertedBlob }: SuccessProps) {
  const getDownloadName = () => {
    const base = currentFile ? currentFile.name.replace(/\.[^.]+$/, '') : 'converted';
    const type = convertedBlob?.type || '';
    if (type.includes('zip')) return `${base}.zip`;
    if (type.includes('pdf')) return `${base}.pdf`;
    return `${base}.docx`;
  };

  const handleDownload = () => {
    if (convertedBlob) {
      saveAs(convertedBlob, getDownloadName());
    } else {
      alert('No converted file found.');
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex-grow py-12 px-4 md:px-10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="mb-8 flex justify-center"
          >
            <div className="w-24 h-24 bg-secondary-container rounded-full flex items-center justify-center shadow-lg">
              <CheckCircle2 className="text-on-secondary-container w-16 h-16 fill-secondary-container" />
            </div>
          </motion.div>
          <h1 className="text-5xl font-bold mb-4 tracking-tight">Conversion Complete!</h1>
          <p className="text-lg text-on-surface-variant">Your file has been successfully processed and is ready for download.</p>
        </div>

        {/* Main Action Card */}
        <div className="max-w-4xl mx-auto bg-surface-container-lowest p-8 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-outline-variant mb-16">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 mb-8 pb-8 border-b border-outline-variant">
            <div className="flex items-center gap-6 text-left w-full">
              <div className="p-4 bg-surface-container rounded-2xl">
                <Archive className="w-10 h-10 text-primary" />
              </div>
              <div className="flex-grow min-w-0">
                <h3 className="text-2xl font-bold truncate">{getDownloadName()}</h3>
                <p className="text-sm font-semibold text-on-surface-variant uppercase tracking-widest mt-1">
                  Converted File {convertedBlob ? `• ${(convertedBlob.size / 1024).toFixed(1)} KB` : ''}
                </p>
              </div>
            </div>
            <button 
              onClick={handleDownload}
              className="w-full md:w-auto bg-secondary text-on-secondary px-12 py-5 rounded-2xl text-xl font-bold flex items-center justify-center gap-3 hover:shadow-xl hover:-translate-y-1 transition-all active:scale-95 whitespace-nowrap"
            >
              <Download className="w-6 h-6" />
              Download File
            </button>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <button 
              onClick={() => onNavigate('all')}
              className="flex items-center gap-2 px-6 py-3 rounded-xl border border-outline text-on-surface-variant hover:bg-surface-container-low transition-colors font-semibold"
            >
              <RefreshCw className="w-4 h-4" />
              Convert another file
            </button>
            <button 
              onClick={() => alert("Share link copied to clipboard!")}
              className="flex items-center gap-2 px-6 py-3 rounded-xl border border-outline text-on-surface-variant hover:bg-surface-container-low transition-colors font-semibold"
            >
              <Share2 className="w-4 h-4" />
              Share link
            </button>
            <button 
              onClick={() => onNavigate('all')}
              className="flex items-center gap-2 px-6 py-3 rounded-xl border border-outline text-on-surface-variant hover:bg-surface-container-low transition-colors font-semibold"
            >
              <Trash2 className="w-4 h-4" />
              Delete now
            </button>
          </div>
        </div>

        {/* Recommended Tools Grid */}
        <div className="border-t border-outline-variant pt-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold">Recommended Tools</h2>
            <button 
              onClick={() => onNavigate('all')}
              className="text-on-primary-container font-semibold hover:underline hidden sm:block"
            >
              View All 50+ Tools
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <motion.div 
              whileHover={{ y: -5 }}
              onClick={() => onNavigate('editor')}
              className="md:col-span-2 bg-surface-container-lowest p-8 rounded-3xl border border-outline-variant hover:shadow-xl transition-all group cursor-pointer relative overflow-hidden"
            >
              <div className="flex flex-col h-full justify-between relative z-10">
                <div>
                  <Edit3 className="w-10 h-10 text-primary mb-4" />
                  <h4 className="text-2xl font-bold mb-2">PDF Editor</h4>
                  <p className="text-on-surface-variant">Annotate, sign, and modify your PDF documents directly in the browser.</p>
                </div>
                <div className="mt-8 flex items-center text-primary font-bold gap-2 group-hover:gap-4 transition-all">
                  Try Editor <ArrowRight className="w-5 h-5" />
                </div>
              </div>
              <div className="absolute -right-8 -bottom-8 opacity-5 group-hover:opacity-10 transition-opacity rotate-12">
                <FileText className="w-48 h-48" />
              </div>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              onClick={() => onNavigate('compress-pdf')}
              className="bg-surface-container-lowest p-8 rounded-3xl border border-outline-variant hover:shadow-xl transition-all cursor-pointer"
            >
              <Layers className="w-10 h-10 text-primary mb-4" />
              <h4 className="text-xl font-bold mb-2">Compress PDF</h4>
              <p className="text-sm text-on-surface-variant">Reduce file size without losing quality.</p>
            </motion.div>

            <motion.div 
              whileHover={{ y: -5 }}
              onClick={() => onNavigate('protect-pdf')}
              className="bg-surface-container-lowest p-8 rounded-3xl border border-outline-variant hover:shadow-xl transition-all cursor-pointer"
            >
              <Lock className="w-10 h-10 text-primary mb-4" />
              <h4 className="text-xl font-bold mb-2">Protect PDF</h4>
              <p className="text-sm text-on-surface-variant">Add password and encryption to files.</p>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
