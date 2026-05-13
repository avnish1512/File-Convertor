export default function Footer() {
  return (
    <footer className="bg-inverse-surface text-surface-bright/90 py-16 border-t border-on-background">
      <div className="max-w-7xl mx-auto px-4 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <div className="text-2xl font-black tracking-tighter text-surface-bright">DocConvert Pro</div>
            <p className="text-sm leading-relaxed opacity-60">
              Professional-grade document manipulation tools designed for efficiency and absolute security.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-surface-bright">Services</h4>
            <ul className="space-y-3 text-sm opacity-60">
              <li>PDF to Word</li>
              <li>Word to PDF</li>
              <li>PDF Compressor</li>
              <li>Merge PDF</li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6 text-surface-bright">Company</h4>
            <ul className="space-y-3 text-sm opacity-60">
              <li>About Us</li>
              <li>Careers</li>
              <li>Branding</li>
              <li>Press Kit</li>
            </ul>
          </div>
          <div className="space-y-6 text-center md:text-left">
            <h4 className="text-sm font-bold uppercase tracking-widest mb-2 text-surface-bright">Compliance</h4>
            <p className="text-xs opacity-50">© 2024 DocConvert Pro. All rights reserved. Professional File Manipulation Services.</p>
          </div>
        </div>
        
        <div className="pt-8 border-t border-surface-tint/20 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-wrap justify-center gap-8 text-xs font-bold uppercase tracking-widest opacity-60">
            <a href="#" className="hover:text-surface-bright transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-surface-bright transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-surface-bright transition-colors">Help Center</a>
            <a href="#" className="hover:text-surface-bright transition-colors">Contact Support</a>
            <a href="#" className="hover:text-surface-bright transition-colors">API</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
