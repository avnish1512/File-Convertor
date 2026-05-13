import { motion } from "motion/react";
import { 
  FileText, 
  ArrowRight, 
  Rocket, 
  UploadCloud, 
  ShieldCheck, 
  Zap, 
  CloudOff, 
  Award,
  FileBadge2,
  Edit3
} from "lucide-react";

interface LandingProps {
  onNavigate: (view: string) => void;
}

export default function Landing({ onNavigate }: LandingProps) {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="py-16 md:py-24 px-4 md:px-10 max-w-7xl mx-auto w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-1 space-y-8 text-center lg:text-left"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-on-surface leading-tight tracking-tight">
              Convert and Edit PDFs with Ease
            </h1>
            <p className="text-lg md:text-xl text-on-surface-variant max-w-2xl mx-auto lg:mx-0">
              The professional toolset for seamless document manipulation. Secure, fast, and high-quality conversions that preserve your layout every time.
            </p>
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
              <button 
                onClick={() => onNavigate('tool')}
                className="px-8 py-4 bg-secondary text-on-secondary rounded-xl text-xl font-semibold shadow-lg hover:opacity-90 transition-all flex items-center justify-center gap-2 group"
              >
                <Rocket className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                Start Converting
              </button>
              <button 
                onClick={() => {
                  document.getElementById('tools')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-8 py-4 border-2 border-outline-variant text-on-surface rounded-xl text-xl font-semibold hover:bg-surface-container transition-all"
              >
                View All Tools
              </button>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex-1 w-full lg:max-w-[500px]"
          >
            <label 
              className="drop-zone-dashed bg-surface-container-low rounded-2xl p-12 flex flex-col items-center justify-center gap-4 transition-all h-[400px] cursor-pointer hover:bg-surface-container shadow-sm group relative"
            >
              <input 
                type="file" 
                accept=".pdf" 
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                onChange={(e) => {
                  if (e.target.files && e.target.files.length > 0) {
                    onNavigate('tool');
                  }
                }}
              />
              <div className="bg-surface-container-highest p-6 rounded-full group-hover:scale-110 transition-transform">
                <UploadCloud className="w-16 h-16 text-primary" />
              </div>
              <h3 className="text-2xl font-semibold text-on-surface">Drop files here</h3>
              <p className="text-on-surface-variant">or click to browse from device</p>
              <div className="mt-4 flex gap-2">
                <span className="px-3 py-1 bg-surface-container-highest rounded-full text-sm font-medium">
                  PDF
                </span>
              </div>
            </label>
          </motion.div>
        </div>
      </section>

      {/* Tool Grid */}
      <section id="tools" className="bg-surface-container-low py-20">
        <div className="px-4 md:px-10 max-w-7xl mx-auto w-full">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-on-surface">Popular PDF Tools</h2>
            <p className="text-on-surface-variant mt-2">Everything you need to manage your documents professionally.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Main Card */}
            <motion.div 
              whileHover={{ y: -5 }}
              onClick={() => onNavigate('tool')}
              className="md:col-span-8 bg-surface-container-lowest p-8 rounded-2xl shadow-sm border border-outline-variant hover:shadow-md transition-all flex flex-col md:flex-row gap-8 items-center cursor-pointer"
            >
              <div className="flex-1 space-y-4">
                <FileText className="w-10 h-10 text-primary" />
                <h3 className="text-2xl font-semibold">PDF to Word</h3>
                <p className="text-on-surface-variant">
                  Convert any PDF into an editable Word document while maintaining the original formatting and layout integrity.
                </p>
                <button className="flex items-center gap-2 text-secondary font-semibold group">
                  Try Now <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
              <div className="w-full md:w-1/2 aspect-video bg-surface-container-high rounded-xl overflow-hidden shadow-inner">
                <img 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" 
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCoZZNMzI0U5omI2WV83mNxyEVeoog-DHkRWJb0sL-uEmpuqWOwOGY2xc8lKpthdPXKxX84j4UPePaC2pDfT72Q5enrMsIz-iFltnhAwaIl1Oy9VKwISkECmBNAX00ClaEuG78rA9Huu4B3bugsjN1UROVrcx0dut1-JalHT_R_BzkfHZiR9AaYyo5rHOUA_7IaKkmLOfKGP1XQwvST7UC49UZDNfNGyEadQrza0Yzsyj4dB4lylQyMbepl0cZk-T866XAE3YzxiNk" 
                  alt="Professional Workspace"
                />
              </div>
            </motion.div>

            {/* Secondary Cards */}
            <div className="md:col-span-4 flex flex-col gap-6">
              <motion.div 
                whileHover={{ y: -5 }}
                onClick={() => onNavigate('tool')}
                className="flex-1 bg-surface-container-lowest p-8 rounded-2xl shadow-sm border border-outline-variant hover:shadow-md transition-all cursor-pointer group"
              >
                <FileBadge2 className="w-8 h-8 mb-4 group-hover:text-secondary transition-colors" />
                <h3 className="text-xl font-semibold mb-2">Word to PDF</h3>
                <p className="text-sm text-on-surface-variant mb-4">Securely transform Word files to PDF.</p>
                <button className="text-secondary font-semibold flex items-center gap-1 text-sm">
                  Start <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
              <motion.div 
                whileHover={{ y: -5 }}
                onClick={() => onNavigate('editor')}
                className="flex-1 bg-surface-container-lowest p-8 rounded-2xl shadow-sm border border-outline-variant hover:shadow-md transition-all cursor-pointer group"
              >
                <Edit3 className="w-8 h-8 mb-4 group-hover:text-secondary transition-colors" />
                <h3 className="text-xl font-semibold mb-2">PDF Editor</h3>
                <p className="text-sm text-on-surface-variant mb-4">Add text, annotations, and shapes.</p>
                <button className="text-secondary font-semibold flex items-center gap-1 text-sm">
                  Edit <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 md:px-10 max-w-7xl mx-auto w-full text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-on-surface mb-16">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { step: "1. Upload", desc: "Select files from your computer or drag and drop into the tool zone.", icon: UploadCloud, color: "bg-surface-container-highest" },
            { step: "2. Convert", desc: "Our high-speed servers process your document with extreme precision.", icon: Zap, color: "bg-secondary-container" },
            { step: "3. Download", stepTitle: "3. Download", desc: "Save your converted file instantly to your device or cloud storage.", icon: ArrowRight, color: "bg-surface-container-high" }
          ].map((item, i) => (
            <div key={i} className="flex flex-col items-center gap-4 p-6">
              <div className={`w-16 h-16 ${item.color} rounded-full flex items-center justify-center mb-2`}>
                <item.icon className="w-8 h-8 text-primary" />
              </div>
              <h4 className="text-xl font-semibold">{item.step}</h4>
              <p className="text-on-surface-variant leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Trust Section */}
      <section className="bg-inverse-surface py-20 text-inverse-on-surface">
        <div className="px-4 md:px-10 max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold">Enterprise-Grade Security</h2>
              <p className="text-lg opacity-80 leading-relaxed">
                We prioritize your data privacy. All files are encrypted using 256-bit SSL and deleted automatically from our servers after processing.
              </p>
              <div className="grid grid-cols-2 gap-6 pt-4">
                {[
                  { icon: ShieldCheck, label: "Secure & Private" },
                  { icon: Zap, label: "Fast Processing" },
                  { icon: CloudOff, label: "Server Auto-wipe" },
                  { icon: Award, label: "Premium Quality" }
                ].map((feature, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <feature.icon className="w-5 h-5 text-secondary-container" />
                    <span className="font-medium">{feature.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img 
                className="w-full h-auto brightness-75" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCv7-csW8EHMfDJsJt3Y0ApwxEo9VIRycVggdEb951_gr9eV2FXy9f59ATJWo0CiZiB-o5SVy0-bNOKZIS9NjEd49gTrmdMrZE9QZj7iZ-BbS6Gi0WITkJzW0HBCb-GyPAIBSxBPQM97MBJfSENqZ7v2GgmMi43xkrhibhGD-Vqd9EKoI-eZwhd0SseUE9tgJq1S4pLcFXrEKP1HGphyHBsw6jxYqQc3bKjsFPB-_4X5urDeGO391r_5EzP6m59vUe9IXrVoVQdWPo" 
                alt="Secure Servers"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-4">
        <div className="bg-surface-container-high rounded-[3rem] py-20 px-8 max-w-7xl mx-auto flex flex-col items-center gap-8 text-center border border-outline-variant shadow-sm">
          <h2 className="text-4xl md:text-5xl font-bold text-on-surface">Ready to transform your documents?</h2>
          <p className="text-xl text-on-surface-variant max-w-xl">
            Join over 1 million users who trust DocConvert Pro for their daily document needs.
          </p>
          <button 
            onClick={() => onNavigate('tool')}
            className="px-12 py-5 bg-primary text-on-primary rounded-2xl text-xl font-bold shadow-xl hover:opacity-90 active:scale-95 transition-all"
          >
            Get Started Now
          </button>
        </div>
      </section>
    </div>
  );
}
