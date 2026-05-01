import { Heart, Instagram, Twitter, Linkedin, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black/20 backdrop-blur-md pt-24 pb-8 border-t border-white/5 relative overflow-hidden">
      <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 grid grid-cols-1 md:grid-cols-12 gap-10 sm:gap-12 mb-16 relative z-10">
        
        <div className="md:col-span-5">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-emerald-500 to-amber-500 flex items-center justify-center text-white">
              <span className="font-bold">H</span>
            </div>
            <span className="font-serif text-2xl font-bold tracking-wide text-white">
              Harapan <span className="text-amber-400">Peduli</span>
            </span>
          </div>
          <p className="text-slate-400 mb-8 max-w-md leading-relaxed">
            Menghubungkan kepedulian dengan aksi nyata lewat program sosial yang terukur, transparan, dan berdampak.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-300 hover:bg-emerald-500 hover:text-white transition-colors border border-white/10">
              <Instagram size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-300 hover:bg-emerald-500 hover:text-white transition-colors border border-white/10">
              <Twitter size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-300 hover:bg-emerald-500 hover:text-white transition-colors border border-white/10">
              <Linkedin size={18} />
            </a>
          </div>
        </div>

        <div className="md:col-span-3">
          <h4 className="text-white font-bold mb-6 tracking-wider">Navigasi</h4>
          <ul className="space-y-4">
            <li><a href="#about" className="text-[13px] text-slate-400 hover:text-emerald-400 transition-colors uppercase tracking-widest">Tentang Kami</a></li>
            <li><a href="#why-choose-us" className="text-[13px] text-slate-400 hover:text-emerald-400 transition-colors uppercase tracking-widest">Kenapa Kami</a></li>
            <li><a href="#programs" className="text-[13px] text-slate-400 hover:text-emerald-400 transition-colors uppercase tracking-widest">Program Unggulan</a></li>
            <li><a href="#impact" className="text-[13px] text-slate-400 hover:text-emerald-400 transition-colors uppercase tracking-widest">Transparansi Dana</a></li>
            <li><a href="#how-it-works" className="text-[13px] text-slate-400 hover:text-emerald-400 transition-colors uppercase tracking-widest">Cara Kerja</a></li>
            <li><a href="#faq" className="text-[13px] text-slate-400 hover:text-emerald-400 transition-colors uppercase tracking-widest">Pusat Bantuan</a></li>
          </ul>
        </div>

        <div className="md:col-span-4">
          <h4 className="text-white font-bold mb-6 tracking-wider">Hubungi Kami</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-4 text-sm">
              <MapPin size={20} className="text-emerald-400 mt-1 flex-shrink-0" />
              <span className="text-slate-400">Gedung Harmoni Lt 14<br/>Jl. Sudirman Kav 24, Jakarta Selatan 12190</span>
            </li>
            <li className="flex items-center gap-4 text-sm">
              <Phone size={20} className="text-emerald-400 flex-shrink-0" />
              <span className="text-slate-400">+62 21 5550 123</span>
            </li>
            <li className="flex items-center gap-4 text-sm">
              <Mail size={20} className="text-emerald-400 flex-shrink-0" />
              <span className="text-slate-400">halo@harapanpeduli.id</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 relative z-10">
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-[10px] text-slate-500 font-medium">
             &copy; 2026 Harapan Peduli Indonesia. <span className="ml-2 text-slate-400">Membangun dampak dengan desain yang jelas dan tepercaya.</span>
          </div>
          <div className="flex gap-6 items-center">
            <div className="flex gap-4">
              <div className="w-4 h-4 bg-slate-700 rounded-sm opacity-50"></div>
              <div className="w-4 h-4 bg-slate-700 rounded-sm opacity-50"></div>
              <div className="w-4 h-4 bg-slate-700 rounded-sm opacity-50"></div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
