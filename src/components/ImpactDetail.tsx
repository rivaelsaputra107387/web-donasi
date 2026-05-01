import { motion } from 'motion/react';
import { PieChart, Activity, Droplets, BookOpen, ShieldCheck } from 'lucide-react';

export default function ImpactDetail() {
  const allocations = [
    { label: 'Pendidikan', percentage: 45, icon: BookOpen, color: 'bg-cyan-400' },
    { label: 'Kesehatan Dasar', percentage: 25, icon: Activity, color: 'bg-emerald-400' },
    { label: 'Air Bersih', percentage: 20, icon: Droplets, color: 'bg-blue-400' },
    { label: 'Operasional & Pelaporan', percentage: 10, icon: ShieldCheck, color: 'bg-slate-400' },
  ];

  return (
    <section id="impact" className="py-32 bg-[#040D0D] relative border-t border-white/5">
      <div className="absolute left-0 top-1/4 w-96 h-96 bg-blue-900/20 blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider mb-6">
            <PieChart size={14} /> 
            <span>Transparansi Dana</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-6 leading-tight">
            Bagaimana Dana Anda <span className="text-gradient hover:animate-pulse">Disalurkan?</span>
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed mb-8">
            Kami menjaga integritas di setiap tahap. Setiap rupiah yang Anda titipkan dilacak dan disalurkan sesuai prioritas program, lalu dirangkum dalam laporan yang mudah dipahami.
          </p>
          
          <div className="space-y-6">
            {allocations.map((item, idx) => (
              <div key={idx}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <item.icon size={18} className="text-slate-300" />
                    <span className="text-white font-medium">{item.label}</span>
                  </div>
                  <span className="text-slate-300 font-bold">{item.percentage}%</span>
                </div>
                <div className="h-2 w-full bg-[#020D0D] rounded-full overflow-hidden border border-white/5">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${item.percentage}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, delay: 0.2 + (idx * 0.1), ease: "easeOut" }}
                    className={`h-full rounded-full ${item.color} shadow-[0_0_10px_rgba(255,255,255,0.2)]`}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="aspect-square max-w-md mx-auto rounded-full bg-white/5 border border-white/10 p-8 relative flex items-center justify-center shadow-xl backdrop-blur-md">
            {/* Spinning Dashed Ring */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 rounded-full border border-dashed border-emerald-500/30"
            />
            {/* Content inside circle */}
            <div className="text-center z-10 glass-panel p-8 rounded-full aspect-square flex flex-col items-center justify-center border-t border-t-white/20">
              <span className="text-emerald-400 font-bold text-6xl mb-2 font-serif">100%</span>
            <span className="text-white text-sm font-medium tracking-wide uppercase">Laporan Tervalidasi</span>
            <span className="text-slate-400 text-xs mt-2">Verifikasi Independen 2026</span>
          </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
