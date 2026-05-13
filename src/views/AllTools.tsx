import { motion } from "motion/react";
import { 
  FileText, FileBadge2, Edit3, Layers, Lock, 
  Image as ImageIcon, SplitSquareHorizontal, Merge
} from "lucide-react";

interface AllToolsProps {
  onNavigate: (view: string) => void;
}

export default function AllTools({ onNavigate }: AllToolsProps) {
  const tools = [
    { id: 'pdf-to-word', title: "PDF to Word", desc: "Convert PDF documents to editable Word files.", icon: FileText },
    { id: 'word-to-pdf', title: "Word to PDF", desc: "Transform Word files to secure PDF documents.", icon: FileBadge2 },
    { id: 'editor', title: "PDF Editor", desc: "Annotate, sign, and modify your PDFs.", icon: Edit3 },
    { id: 'compress-pdf', title: "Compress PDF", desc: "Reduce file size without losing quality.", icon: Layers },
    { id: 'protect-pdf', title: "Protect PDF", desc: "Add password and encryption to files.", icon: Lock },
    { id: 'pdf-to-jpg', title: "PDF to JPG", desc: "Extract images or convert pages to JPG.", icon: ImageIcon },
    { id: 'split-pdf', title: "Split PDF", desc: "Extract pages from your PDF file.", icon: SplitSquareHorizontal },
    { id: 'merge-pdf', title: "Merge PDF", desc: "Combine multiple PDFs into one document.", icon: Merge }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex-grow flex flex-col py-16 px-4 md:px-10 max-w-7xl mx-auto w-full"
    >
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-on-surface mb-4">All PDF Tools</h1>
        <p className="text-lg text-on-surface-variant max-w-2xl mx-auto">
          Everything you need to manage your documents in one place. Fast, secure, and professional.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {tools.map((tool, index) => (
          <motion.div 
            key={index}
            whileHover={{ y: -5 }}
            onClick={() => onNavigate(tool.id)}
            className="bg-surface-container-lowest p-8 rounded-3xl border border-outline-variant hover:shadow-xl transition-all cursor-pointer group"
          >
            <tool.icon className="w-10 h-10 text-primary mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-xl font-bold mb-2 text-on-surface">{tool.title}</h3>
            <p className="text-sm text-on-surface-variant">{tool.desc}</p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
