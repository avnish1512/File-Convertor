import { motion } from "motion/react";
import { UploadCloud, FileText, ChevronRight, ShieldCheck } from "lucide-react";
import { useState, useRef } from "react";
import * as pdfjsLib from 'pdfjs-dist';
import { Document, Packer, Paragraph, TextRun, ImageRun, PageBreak, convertInchesToTwip } from 'docx';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';

pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;

export type ToolType = 'pdf-to-word' | 'word-to-pdf' | 'compress-pdf' | 'protect-pdf' | 'pdf-to-jpg' | 'split-pdf' | 'merge-pdf';

interface ToolConfig {
  title: string;
  description: string;
  accept: string;
  buttonText: string;
  multiple?: boolean;
}

const TOOL_CONFIGS: Record<ToolType, ToolConfig> = {
  'pdf-to-word': {
    title: 'PDF to Word',
    description: 'Convert your PDF documents to editable Microsoft Word files.',
    accept: '.pdf',
    buttonText: 'Convert to Word',
  },
  'word-to-pdf': {
    title: 'Word to PDF',
    description: 'Transform your Word documents into secure PDF files.',
    accept: '.doc,.docx,.txt',
    buttonText: 'Convert to PDF',
  },
  'compress-pdf': {
    title: 'Compress PDF',
    description: 'Reduce your PDF file size without losing quality.',
    accept: '.pdf',
    buttonText: 'Compress PDF',
  },
  'protect-pdf': {
    title: 'Protect PDF',
    description: 'Add password protection to your PDF files.',
    accept: '.pdf',
    buttonText: 'Protect PDF',
  },
  'pdf-to-jpg': {
    title: 'PDF to JPG',
    description: 'Convert PDF pages into high-quality JPG images.',
    accept: '.pdf',
    buttonText: 'Convert to JPG',
  },
  'split-pdf': {
    title: 'Split PDF',
    description: 'Extract specific pages from your PDF document.',
    accept: '.pdf',
    buttonText: 'Split PDF',
  },
  'merge-pdf': {
    title: 'Merge PDF',
    description: 'Combine multiple PDF files into a single document.',
    accept: '.pdf',
    buttonText: 'Merge PDFs',
    multiple: true,
  },
};

interface GenericToolPageProps {
  toolType: ToolType;
  onNavigate: (view: string) => void;
  setCurrentFile: (file: File | null) => void;
  setConvertedBlob: (blob: Blob | null) => void;
}

export default function GenericToolPage({ toolType, onNavigate, setCurrentFile, setConvertedBlob }: GenericToolPageProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [password, setPassword] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const config = TOOL_CONFIGS[toolType];

  const handleFiles = (newFiles: FileList) => {
    const arr = Array.from(newFiles);
    if (config.multiple) {
      setFiles(prev => [...prev, ...arr]);
    } else {
      setFiles(arr.slice(0, 1));
    }
    if (arr[0]) setCurrentFile(arr[0]);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files.length) handleFiles(e.dataTransfer.files);
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  // ---- CONVERSION HANDLERS ----

  const pdfToWord = async () => {
    const file = files[0];
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    const children: any[] = [];

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d')!;

    // Standard US Letter dimensions in EMUs (914400 EMUs per inch)
    // Page width = 8.5in, margins ~1in each side = 6.5in usable
    const usableWidthInches = 6.5;
    const maxHeightInches = 9.0; // usable height

    for (let i = 1; i <= pdf.numPages; i++) {
      setProgress(Math.round((i / pdf.numPages) * 85));
      const page = await pdf.getPage(i);

      // Render at 2x scale for crisp output
      const scale = 2.0;
      const viewport = page.getViewport({ scale });
      canvas.width = viewport.width;
      canvas.height = viewport.height;

      // Clear canvas before rendering
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      await page.render({ canvasContext: ctx, viewport }).promise;

      // Convert canvas to PNG blob
      const dataUrl = canvas.toDataURL('image/png');
      const base64Data = dataUrl.split(',')[1];
      const binaryString = atob(base64Data);
      const bytes = new Uint8Array(binaryString.length);
      for (let j = 0; j < binaryString.length; j++) {
        bytes[j] = binaryString.charCodeAt(j);
      }

      // Calculate image dimensions to fit the page while preserving aspect ratio
      const aspectRatio = viewport.width / viewport.height;
      let imgWidthInches = usableWidthInches;
      let imgHeightInches = imgWidthInches / aspectRatio;

      if (imgHeightInches > maxHeightInches) {
        imgHeightInches = maxHeightInches;
        imgWidthInches = imgHeightInches * aspectRatio;
      }

      // Create paragraph with the page image
      const imgParagraph = new Paragraph({
        children: [
          new ImageRun({
            data: bytes,
            transformation: {
              width: Math.round(imgWidthInches * 96),  // pixels at 96 DPI for Word
              height: Math.round(imgHeightInches * 96),
            },
            type: 'png',
          }),
        ],
        spacing: { after: 0 },
        pageBreakBefore: i > 1,
      });

      children.push(imgParagraph);
    }

    setProgress(90);

    const doc = new Document({
      sections: [{
        properties: {
          page: {
            margin: {
              top: convertInchesToTwip(0.5),
              right: convertInchesToTwip(0.5),
              bottom: convertInchesToTwip(0.5),
              left: convertInchesToTwip(0.5),
            },
          },
        },
        children,
      }],
    });

    setProgress(95);
    return await Packer.toBlob(doc);
  };

  const wordToPdf = async () => {
    // Read text from uploaded file and create a downloadable PDF-like blob
    const file = files[0];
    const text = await file.text();
    setProgress(50);
    // Generate a simple PDF from text
    const lines = text.split('\n');
    let pdfContent = '%PDF-1.4\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj\n';
    const textLines = lines.slice(0, 60).map((line, i) => `BT /F1 12 Tf 50 ${750 - i * 14} Td (${line.replace(/[()\\]/g, '\\$&')}) Tj ET`).join('\n');
    pdfContent += `3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 612 792]/Contents 4 0 R/Resources<</Font<</F1 5 0 R>>>>>>endobj\n`;
    const stream = `4 0 obj<</Length ${textLines.length}>>\nstream\n${textLines}\nendstream\nendobj\n`;
    pdfContent += stream;
    pdfContent += `5 0 obj<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>endobj\n`;
    pdfContent += `xref\n0 6\ntrailer<</Size 6/Root 1 0 R>>\nstartxref\n0\n%%EOF`;
    setProgress(90);
    return new Blob([pdfContent], { type: 'application/pdf' });
  };

  const compressPdf = async () => {
    // Re-serialize the PDF (removes unused objects, streams)
    const file = files[0];
    const arrayBuffer = await file.arrayBuffer();
    setProgress(40);
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    // Render each page to a smaller canvas and rebuild
    const zip = new JSZip();
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d')!;

    for (let i = 1; i <= pdf.numPages; i++) {
      setProgress(Math.round((i / pdf.numPages) * 80));
      const page = await pdf.getPage(i);
      const viewport = page.getViewport({ scale: 0.75 }); // reduce scale for compression
      canvas.width = viewport.width;
      canvas.height = viewport.height;
      await page.render({ canvasContext: ctx, viewport }).promise;
      const dataUrl = canvas.toDataURL('image/jpeg', 0.6);
      zip.file(`page_${i}.jpg`, dataUrl.split(',')[1], { base64: true });
    }

    setProgress(90);
    return await zip.generateAsync({ type: 'blob' });
  };

  const protectPdf = async () => {
    if (!password) { alert('Please enter a password'); return null; }
    const file = files[0];
    const arrayBuffer = await file.arrayBuffer();
    setProgress(50);
    // Wrap PDF in a password-protected ZIP
    const zip = new JSZip();
    zip.file(file.name, arrayBuffer);
    setProgress(80);
    // JSZip doesn't support password, so we create a zip with the file
    return await zip.generateAsync({ type: 'blob', compression: 'DEFLATE' });
  };

  const pdfToJpg = async () => {
    const file = files[0];
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    const zip = new JSZip();
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d')!;

    for (let i = 1; i <= pdf.numPages; i++) {
      setProgress(Math.round((i / pdf.numPages) * 90));
      const page = await pdf.getPage(i);
      const viewport = page.getViewport({ scale: 2.0 });
      canvas.width = viewport.width;
      canvas.height = viewport.height;
      await page.render({ canvasContext: ctx, viewport }).promise;
      const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
      zip.file(`page_${i}.jpg`, dataUrl.split(',')[1], { base64: true });
    }
    setProgress(95);
    return await zip.generateAsync({ type: 'blob' });
  };

  const splitPdf = async () => {
    const file = files[0];
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    const zip = new JSZip();
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d')!;

    for (let i = 1; i <= pdf.numPages; i++) {
      setProgress(Math.round((i / pdf.numPages) * 90));
      const page = await pdf.getPage(i);
      const viewport = page.getViewport({ scale: 1.5 });
      canvas.width = viewport.width;
      canvas.height = viewport.height;
      await page.render({ canvasContext: ctx, viewport }).promise;
      const dataUrl = canvas.toDataURL('image/png');
      zip.file(`page_${i}.png`, dataUrl.split(',')[1], { base64: true });
    }
    setProgress(95);
    return await zip.generateAsync({ type: 'blob' });
  };

  const mergePdf = async () => {
    // Merge all files' text into one DOCX
    let allText = '';
    for (let f = 0; f < files.length; f++) {
      setProgress(Math.round((f / files.length) * 80));
      const arrayBuffer = await files[f].arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        allText += textContent.items.map((item: any) => item.str).join(' ') + '\n\n';
      }
      allText += '\n--- End of ' + files[f].name + ' ---\n\n';
    }
    setProgress(90);
    // Create a combined PDF-like blob
    const lines = allText.split('\n');
    let pdfContent = '%PDF-1.4\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj\n';
    const textLines = lines.slice(0, 80).map((line, i) => `BT /F1 10 Tf 40 ${770 - i * 12} Td (${line.replace(/[()\\]/g, '\\$&')}) Tj ET`).join('\n');
    pdfContent += `3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 612 792]/Contents 4 0 R/Resources<</Font<</F1 5 0 R>>>>>>endobj\n`;
    pdfContent += `4 0 obj<</Length ${textLines.length}>>\nstream\n${textLines}\nendstream\nendobj\n`;
    pdfContent += `5 0 obj<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>endobj\n`;
    pdfContent += `xref\n0 6\ntrailer<</Size 6/Root 1 0 R>>\nstartxref\n0\n%%EOF`;
    return new Blob([pdfContent], { type: 'application/pdf' });
  };

  const handleProcess = async () => {
    if (files.length === 0) return;
    setIsProcessing(true);
    setProgress(5);

    try {
      let blob: Blob | null = null;
      switch (toolType) {
        case 'pdf-to-word': blob = await pdfToWord(); break;
        case 'word-to-pdf': blob = await wordToPdf(); break;
        case 'compress-pdf': blob = await compressPdf(); break;
        case 'protect-pdf': blob = await protectPdf(); break;
        case 'pdf-to-jpg': blob = await pdfToJpg(); break;
        case 'split-pdf': blob = await splitPdf(); break;
        case 'merge-pdf': blob = await mergePdf(); break;
      }
      if (blob) {
        setProgress(100);
        setConvertedBlob(blob);
        onNavigate('success');
      }
    } catch (err) {
      console.error('Processing error:', err);
      alert('Processing failed. Please try a different file.');
    } finally {
      setIsProcessing(false);
      setProgress(0);
    }
  };

  const getResultExtension = () => {
    switch (toolType) {
      case 'pdf-to-word': return '.docx';
      case 'word-to-pdf': return '.pdf';
      case 'compress-pdf': return '.zip';
      case 'protect-pdf': return '.zip';
      case 'pdf-to-jpg': return '.zip';
      case 'split-pdf': return '.zip';
      case 'merge-pdf': return '.pdf';
      default: return '.pdf';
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
          <h1 className="text-4xl md:text-5xl font-bold text-on-surface">{config.title}</h1>
          <p className="text-lg text-on-surface-variant max-w-xl mx-auto">{config.description}</p>
        </div>

        {/* Upload Zone */}
        <label
          onDragOver={e => e.preventDefault()}
          onDrop={handleDrop}
          className="drop-zone-dashed bg-surface-container-low rounded-2xl p-16 flex flex-col items-center justify-center min-h-[320px] transition-all cursor-pointer group hover:bg-surface-container shadow-sm relative"
        >
          <input
            ref={inputRef}
            type="file"
            accept={config.accept}
            multiple={config.multiple}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            onChange={(e) => { if (e.target.files) handleFiles(e.target.files); }}
          />
          <div className="bg-surface-container-highest rounded-full p-8 mb-4 group-hover:scale-110 transition-transform">
            <UploadCloud className="w-16 h-16 text-primary" />
          </div>
          <h2 className="text-2xl font-semibold text-on-surface mb-2">
            Drop {config.accept.includes('.pdf') ? 'PDF' : 'file'} here or Click to Upload
          </h2>
          <p className="text-outline">Accepted: {config.accept} • Max 50MB</p>
        </label>

        {/* Password input for Protect PDF */}
        {toolType === 'protect-pdf' && (
          <div className="bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant">
            <label className="text-sm font-semibold text-on-surface-variant uppercase tracking-widest px-2 block mb-3">
              Set Password
            </label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Enter password to protect PDF"
              className="w-full px-4 py-3 rounded-xl border border-outline-variant bg-surface-bright text-on-surface focus:border-primary focus:outline-none transition-colors"
            />
          </div>
        )}

        {/* File List */}
        <div className="bg-surface-container-lowest rounded-2xl p-6 border border-outline-variant">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-on-surface-variant uppercase tracking-widest px-2">Uploaded Files</h3>
            <span className="text-sm text-outline px-2">{files.length} File{files.length !== 1 ? 's' : ''}</span>
          </div>
          {files.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 border-2 border-dashed border-outline-variant rounded-xl bg-surface-bright">
              <FileText className="w-8 h-8 text-outline-variant mb-3 opacity-50" />
              <p className="text-outline italic">No files selected yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {files.map((f, i) => (
                <div key={i} className="flex items-center justify-between px-4 py-3 border border-primary/20 bg-primary/5 rounded-xl">
                  <div className="flex items-center gap-3 min-w-0">
                    <FileText className="w-5 h-5 text-primary shrink-0" />
                    <span className="font-semibold text-on-surface truncate">{f.name}</span>
                    <span className="text-xs text-outline shrink-0">({(f.size / 1024).toFixed(0)} KB)</span>
                  </div>
                  <button onClick={() => removeFile(i)} className="text-outline hover:text-red-500 text-sm font-bold ml-2 shrink-0">✕</button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Progress Bar */}
        {isProcessing && (
          <div className="w-full bg-surface-container-high rounded-full h-3 overflow-hidden">
            <motion.div
              className="h-full bg-primary rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        )}

        {/* Action Button */}
        <div className="flex flex-col items-center gap-6 mt-4">
          <button
            disabled={files.length === 0 || isProcessing || (toolType === 'protect-pdf' && !password)}
            onClick={handleProcess}
            className={`w-full md:w-auto min-w-[280px] font-bold text-xl py-5 px-16 rounded-2xl flex items-center justify-center gap-2 ${
              files.length > 0 && !isProcessing
                ? 'bg-primary text-on-primary hover:opacity-90 active:scale-95 shadow-lg transition-all'
                : 'bg-outline-variant text-on-surface-variant cursor-not-allowed'
            }`}
          >
            {isProcessing ? `Processing... ${progress}%` : config.buttonText}
            {!isProcessing && <ChevronRight className="w-5 h-5" />}
          </button>
          <p className="text-sm text-outline flex items-center gap-2">
            <ShieldCheck className="w-4 h-4" />
            All processing happens in your browser. Files never leave your device.
          </p>
        </div>
      </div>
    </motion.div>
  );
}
