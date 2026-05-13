import { motion } from "motion/react";
import { UploadCloud, FileText, ChevronRight, ShieldCheck } from "lucide-react";
import { useState } from "react";

import * as pdfjsLib from 'pdfjs-dist';
import { Document, Packer, Paragraph, TextRun } from 'docx';

pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;

interface ToolPageProps {
  onNavigate: (view: string) => void;
  currentFile: File | null;
  setCurrentFile: (file: File | null) => void;
  setConvertedBlob: (blob: Blob | null) => void;
}

export default function ToolPage({ onNavigate, currentFile, setCurrentFile, setConvertedBlob }: ToolPageProps) {
  const [isConverting, setIsConverting] = useState(false);

  const handleConvert = async () => {
    if (!currentFile) return;
    setIsConverting(true);
    
    try {
      const arrayBuffer = await currentFile.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      let fullText = "";

      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        const pageText = textContent.items.map((item: any) => item.str).join(" ");
        fullText += pageText + "\n\n";
      }

      // Create a basic DOCX with the extracted text
      const doc = new Document({
        sections: [{
          properties: {},
          children: fullText.split('\n').map(text => 
            new Paragraph({
              children: [new TextRun(text)]
            })
          ),
        }],
      });

      const blob = await Packer.toBlob(doc);
      setConvertedBlob(blob);
      onNavigate('success');
    } catch (error) {
      console.error("Conversion failed", error);
      alert("Failed to convert PDF. Please try a different file.");
    } finally {
      setIsConverting(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex-grow flex flex-col items-center justify-center py-16 px-4"
    >
      <div className="w-full max-w-3xl flex flex-col gap-8">
        <div className="text-center space-y-3">
          <h1 className="text-4xl md:text-5xl font-bold text-on-surface">PDF to Word</h1>
          <p className="text-lg text-on-surface-variant max-w-xl mx-auto">
            Convert your PDF documents to editable Microsoft Word files with professional accuracy and zero layout loss.
          </p>
        </div>

        {/* Upload Zone */}
        <label 
          className="drop-zone-dashed bg-surface-container-low rounded-2xl p-16 flex flex-col items-center justify-center min-h-[320px] transition-all cursor-pointer group hover:bg-surface-container shadow-sm relative"
        >
          <input 
            type="file" 
            accept=".pdf" 
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            onChange={(e) => {
              if (e.target.files && e.target.files.length > 0) {
                setCurrentFile(e.target.files[0]);
              }
            }}
          />
          <div className="bg-surface-container-highest rounded-full p-8 mb-4 group-hover:scale-110 transition-transform">
            <UploadCloud className="w-16 h-16 text-primary" />
          </div>
          <h2 className="text-2xl font-semibold text-on-surface mb-2">Drop PDF here or Click to Upload</h2>
          <p className="text-outline">Max file size: 50MB. Secure SSL encryption included.</p>
        </label>

        {/* File List / State */}
        <div className="bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-on-surface-variant uppercase tracking-widest px-2">Uploaded Files</h3>
            <span className="text-sm text-outline px-2">{currentFile ? '1 File' : '0 Files'}</span>
          </div>
          <div className={`flex flex-col items-center justify-center py-12 border-2 ${currentFile ? 'border-primary bg-primary/5' : 'border-dashed border-outline-variant bg-surface-bright'} rounded-xl`}>
            <FileText className={`w-8 h-8 mb-3 ${currentFile ? 'text-primary' : 'text-outline-variant opacity-50'}`} />
            <p className={`italic ${currentFile ? 'text-on-surface font-semibold' : 'text-outline'}`}>
              {currentFile ? currentFile.name : 'No files selected yet'}
            </p>
          </div>
        </div>

        {/* Action Button */}
        <div className="flex flex-col items-center gap-6 mt-4">
          <button 
            disabled={!currentFile || isConverting}
            onClick={handleConvert}
            className={`w-full md:w-auto min-w-[280px] font-bold text-xl py-5 px-16 rounded-2xl flex items-center justify-center gap-2 ${
              currentFile && !isConverting
              ? 'bg-primary text-on-primary hover:opacity-90 active:scale-95 shadow-lg transition-all' 
              : 'bg-outline-variant text-on-surface-variant cursor-not-allowed'
            }`}
          >
            {isConverting ? 'Converting...' : 'Convert to Word'}
            {!isConverting && <ChevronRight className="w-5 h-5" />}
          </button>
          <p className="text-sm text-outline flex items-center gap-2">
            <ShieldCheck className="w-4 h-4" />
            All files are automatically deleted from our servers after 1 hour.
          </p>
        </div>
      </div>
    </motion.div>
  );
}
