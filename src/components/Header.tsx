interface HeaderProps {
  onNavigate: (view: string) => void;
  activeView: string;
}

export default function Header({ onNavigate, activeView }: HeaderProps) {
  return (
    <header className="bg-surface-container-lowest shadow-sm sticky top-0 z-50 border-b border-outline-variant">
      <nav className="flex justify-between items-center w-full px-4 md:px-10 py-4 max-w-7xl mx-auto">
        <div 
          className="text-2xl font-black text-on-surface cursor-pointer tracking-tighter"
          onClick={() => onNavigate('landing')}
        >
          DocConvert Pro
        </div>
        <div className="hidden md:flex gap-10 items-center">
          {[
            { id: 'all', label: 'All Tools' },
            { id: 'pdf-to-word', label: 'PDF to Word' },
            { id: 'word-to-pdf', label: 'Word to PDF' },
            { id: 'editor', label: 'PDF Editor' }
          ].map((item) => (
            <button 
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`text-sm font-semibold transition-all relative ${
                activeView === item.id 
                ? 'text-primary' 
                : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              {item.label}
              {activeView === item.id && (
                <span className="absolute -bottom-5 left-0 w-full h-[3px] bg-primary rounded-full"></span>
              )}
            </button>
          ))}
        </div>

      </nav>
    </header>
  );
}
