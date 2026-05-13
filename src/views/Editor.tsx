import { motion } from "motion/react";
import { 
  Type, 
  Highlighter, 
  History, 
  MousePointer2 as Gesture, 
  Image as ImageIcon, 
  ZoomOut, 
  ZoomIn, 
  Undo2, 
  Redo2, 
  Save, 
  Plus,
  CheckCircle,
  X
} from "lucide-react";
import { useState } from "react";

export default function Editor() {
  const [showToast, setShowToast] = useState(true);
  const [zoom, setZoom] = useState(100);

  return (
    <div className="flex-grow flex flex-col h-full bg-surface-dim">
      {/* Editor Toolbar */}
      <section className="bg-surface-container-low border-b border-outline-variant px-6 py-3 flex-shrink-0">
        <div className="max-w-screen-2xl mx-auto flex flex-wrap justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            {[
              { icon: Type, label: "Add Text" },
              { icon: Highlighter, label: "Highlight" },
              { icon: History, label: "Signature" },
              { icon: Gesture, label: "Draw" },
              { icon: ImageIcon, label: "Add Image" }
            ].map((tool, i) => (
              <button 
                key={i} 
                onClick={() => alert(`Activated ${tool.label} tool`)}
                className="flex flex-col items-center gap-1 p-2.5 rounded-lg hover:bg-surface-container-high transition-colors text-on-surface-variant group min-w-[64px]"
              >
                <tool.icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span className="text-[10px] font-bold uppercase tracking-tighter">{tool.label}</span>
              </button>
            ))}
            
            <div className="h-10 w-[1px] bg-outline-variant mx-2"></div>
            
            <div className="flex items-center bg-surface-container-lowest border border-outline-variant rounded-xl px-4 py-2 gap-4 shadow-sm">
              <button 
                onClick={() => setZoom(z => Math.max(z - 10, 10))}
                className="text-on-surface-variant hover:text-primary transition-colors"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="text-sm font-bold w-12 text-center">{zoom}%</span>
              <button 
                onClick={() => setZoom(z => Math.min(z + 10, 200))}
                className="text-on-surface-variant hover:text-primary transition-colors"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <button 
                onClick={() => alert("Undo clicked")}
                className="p-2.5 text-on-surface hover:bg-surface-container-high rounded-xl transition-all"
              >
                <Undo2 className="w-5 h-5" />
              </button>
              <button 
                onClick={() => alert("Redo clicked")}
                className="p-2.5 text-on-surface hover:bg-surface-container-high rounded-xl transition-all"
              >
                <Redo2 className="w-5 h-5" />
              </button>
            </div>
            <button 
              onClick={() => setShowToast(true)}
              className="flex items-center gap-2 bg-secondary text-on-secondary px-8 py-3 rounded-2xl shadow-lg hover:opacity-95 active:scale-95 transition-all font-bold"
            >
              <Save className="w-5 h-5" />
              Save and Export
            </button>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <aside className="w-72 bg-surface-container-lowest border-r border-outline-variant overflow-y-auto hidden lg:flex flex-col gap-6 p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-outline uppercase tracking-[0.2em]">Pages</h3>
            <span className="text-[10px] font-bold bg-surface-container px-2 py-1 rounded-full border border-outline-variant">3 PAGES</span>
          </div>
          
          <div className="space-y-6">
            {[1, 2, 3].map((page) => (
              <div key={page} className="group cursor-pointer">
                <div className={`aspect-[1/1.41] rounded-xl border-2 transition-all relative overflow-hidden shadow-sm hover:shadow-md ${page === 1 ? 'border-primary ring-4 ring-primary/5 shadow-xl scale-102' : 'border-outline-variant hover:border-primary opacity-60 hover:opacity-100'}`}>
                   <div className="w-full h-full bg-white p-4">
                      <div className="w-full h-4 bg-surface-container rounded mb-2"></div>
                      <div className="w-3/4 h-2 bg-surface-container-low rounded mb-1"></div>
                      <div className="w-1/2 h-2 bg-surface-container-low rounded mb-4"></div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="aspect-square bg-surface-container rounded-lg"></div>
                        <div className="aspect-square bg-surface-container rounded-lg"></div>
                      </div>
                   </div>
                  <div className={`absolute bottom-2 right-2 text-[10px] font-bold w-6 h-6 flex items-center justify-center rounded-full shadow-lg ${page === 1 ? 'bg-primary text-on-primary' : 'bg-surface-container-highest text-on-surface'}`}>
                    {page}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button 
            onClick={() => alert("Add Page clicked")}
            className="mt-4 flex items-center justify-center gap-2 w-full py-4 border-2 border-dashed border-outline-variant rounded-2xl text-outline-variant hover:text-primary hover:border-primary transition-all group font-bold"
          >
            <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" />
            Add Page
          </button>
        </aside>

        {/* Document Preview Area */}
        <section className="flex-1 bg-surface-dim p-10 overflow-y-auto custom-scrollbar">
          <div className="max-w-[850px] mx-auto space-y-10">
            {/* Page 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] rounded-sm aspect-[1/1.414] w-full relative p-20 select-none cursor-default"
            >
              <div className="border-b-4 border-primary pb-8 mb-12">
                <h1 className="text-5xl font-bold text-primary tracking-tight">Quarterly Strategy Report</h1>
                <p className="text-xl text-on-surface-variant font-medium mt-2">Fiscal Year 2024 • Q3 Performance Analysis</p>
              </div>

              <div className="grid grid-cols-2 gap-16">
                <div className="space-y-6">
                  <h3 className="text-sm font-black text-outline tracking-[0.1em]">EXECUTIVE SUMMARY</h3>
                  <p className="text-lg leading-relaxed text-on-surface/80">
                    The current market trajectory indicates a significant shift towards automated document management systems. Our core focus remains on high-density file manipulation and seamless cross-platform compatibility.
                  </p>
                </div>
                <div className="space-y-6">
                  <h3 className="text-sm font-black text-outline tracking-[0.1em]">KEY METRICS</h3>
                  <div className="h-40 bg-surface-container rounded-2xl flex items-end p-6 gap-3">
                    {[40, 65, 90, 75].map((h, i) => (
                      <div key={i} className="flex-1 bg-primary rounded-t-lg transition-all hover:opacity-80" style={{ height: `${h}%` }}></div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Mock Overlay Elements */}
              <div className="absolute top-[25%] left-[8%] bg-yellow-200/40 border-2 border-yellow-400 p-1 rounded-sm cursor-move rotate-1 group">
                <div className="bg-yellow-400 text-[8px] font-bold px-1.5 py-0.5 rounded-sm absolute -top-3 left-0">HIGHLIGHT</div>
                <div className="w-48 h-8 rounded-sm"></div>
              </div>

              <div className="absolute bottom-[10%] right-[10%] border-4 border-dashed border-primary/20 p-8 bg-white/40 backdrop-blur-md rounded-2xl cursor-pointer hover:border-primary/40 transition-all text-center group">
                <p className="text-lg text-primary italic font-serif mb-4 group-hover:scale-105 transition-transform">Sign here</p>
                <div className="h-24 w-64 border-b-2 border-primary/20"></div>
              </div>
            </motion.div>

            {/* Page 2 (Scrolled) */}
            <div className="bg-white shadow-2xl rounded-sm aspect-[1/1.414] w-full p-20 opacity-40 blur-[1px]">
              <h2 className="text-3xl font-bold mb-8">Market Trends</h2>
              <div className="space-y-8">
                <div className="h-6 w-3/4 bg-surface-container rounded-full"></div>
                <div className="h-6 w-full bg-surface-container rounded-full"></div>
                <div className="h-6 w-5/6 bg-surface-container rounded-full"></div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Floating Success Toast */}
      {showToast && (
        <motion.div 
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          className="fixed bottom-10 right-10 bg-inverse-surface text-surface-bright px-8 py-5 rounded-[2rem] shadow-2xl flex items-center gap-6 z-[100] border border-outline-variant backdrop-blur-md bg-opacity-95"
        >
          <div className="w-10 h-10 bg-secondary-fixed rounded-full flex items-center justify-center shadow-inner">
            <CheckCircle className="text-on-secondary-fixed w-6 h-6 stroke-[3px]" />
          </div>
          <div className="flex flex-col">
            <span className="text-md font-bold tracking-tight">File Saved Successfully</span>
            <span className="text-xs text-outline-variant font-medium">Changes synced to secure cloud storage</span>
          </div>
          <button 
            onClick={() => setShowToast(false)}
            className="ml-4 p-2 hover:bg-surface-tint/20 rounded-full transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </motion.div>
      )}
    </div>
  );
}
