import { motion } from 'motion/react';
import { ArrowRight, Star, Heart } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-24 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute w-[500px] h-[500px] bg-emerald-900/20 rounded-full blur-[120px] top-[-10%] right-[-10%]" />
        <div className="absolute w-[400px] h-[400px] bg-blue-900/10 rounded-full blur-[100px] bottom-[-10%] left-[-10%]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 grid md:grid-cols-12 gap-8 items-center relative z-10 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="md:col-span-7 flex flex-col gap-6 sm:gap-8"
        >
          <div className="space-y-4 text-center md:text-left">
            <span className="inline-block px-3 py-1 bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[10px] font-bold uppercase tracking-[0.2em] rounded-md">
              Platform Filantropi
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif leading-[1.05] text-white font-medium">
              Dari Harapan <br/> Menjadi <span className="text-emerald-400 italic">Dampak Nyata.</span>
            </h1>
            <p className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-lg mx-auto md:mx-0 mb-8 sm:mb-10">
              Didukung oleh 1.200+ donatur, kami menyalurkan bantuan melalui program yang terukur, transparan, dan mudah dipantau.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-4 sm:mb-8">
            <a 
              href="#donate"
              className="inline-flex justify-center items-center gap-2 px-6 sm:px-8 py-4 rounded-full bg-[#D4AF37] hover:bg-[#C5A028] text-[#020D0D] font-black text-base sm:text-lg shadow-xl shadow-amber-900/10 active:scale-[0.98] transition-all w-full sm:w-auto"
            >
              Mulai Berdonasi <ArrowRight size={20} />
            </a>
            <a 
              href="#programs"
              className="inline-flex justify-center items-center px-6 sm:px-8 py-4 rounded-full border border-white/20 bg-white/5 text-slate-300 font-semibold text-sm hover:border-emerald-500/50 transition-all uppercase tracking-widest w-full sm:w-auto"
            >
              Lihat Program
            </a>
          </div>

          <div className="flex flex-col sm:flex-row items-center sm:items-center gap-3 sm:gap-6 justify-center md:justify-start">
            <div className="flex -space-x-2 shrink-0">
              {[1, 2, 3, 4].map((i) => (
                <img 
                  key={i} 
                  src={`https://i.pravatar.cc/100?img=${i + 10}`} 
                  alt="Donatur" 
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2 border-[#020D0D] relative z-10 object-cover"
                />
              ))}
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2 border-[#020D0D] bg-slate-800 flex items-center justify-center text-[10px] sm:text-xs font-medium text-slate-300 relative z-0">
                +1.2K
              </div>
            </div>
            <p className="text-[11px] sm:text-[12px] text-slate-400 max-w-xs text-center sm:text-left leading-snug">
              Bergabung bersama <strong className="text-white">1,200+</strong> donatur yang percaya pada dampak berkelanjutan.
            </p>
          </div>
        </motion.div>

        {/* Hero Image/Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: 'easeOut' }}
          className="relative hidden md:block md:col-span-5"
        >
          <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative">
            <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent z-10" />
            <img 
              src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2670&auto=format&fit=crop" 
              alt="Anak-anak tersenyum" 
              className="w-full h-full object-cover"
            />
            
            {/* Floating badge */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="absolute bottom-8 left-8 z-20 glass-panel p-4 rounded-2xl flex items-center gap-4 border-l-4 border-l-emerald-400"
            >
              <div className="flex justify-center items-center w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400">
                <Heart size={24} fill="currentColor" />
              </div>
              <div>
                <p className="text-xs text-slate-300 uppercase tracking-wider mb-1">Target Tahun Ini</p>
                <p className="text-white font-bold leading-none">Rp 5.000.000.000</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
