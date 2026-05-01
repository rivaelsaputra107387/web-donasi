import { motion } from 'motion/react';
import { HeartHandshake, ShieldCheck, MapPin, ArrowUpRight } from 'lucide-react';

const pillars = [
  {
    icon: HeartHandshake,
    title: 'Berangkat dari empati',
    description: 'Kami merancang program dari kebutuhan nyata di lapangan, bukan sekadar angka di atas kertas.'
  },
  {
    icon: ShieldCheck,
    title: 'Transparan sejak awal',
    description: 'Alur dana, laporan, dan dampak dibuat jelas supaya kepercayaan terasa aman bagi donatur.'
  },
  {
    icon: MapPin,
    title: 'Fokus pada wilayah prioritas',
    description: 'Kami mengutamakan daerah yang paling butuh akses terhadap pendidikan, kesehatan, dan air bersih.'
  }
];

const highlights = [
  { label: 'Program aktif', value: '24+' },
  { label: 'Wilayah dampak', value: '12 Provinsi' },
  { label: 'Laporan', value: 'Bulanan' },
];

export default function About() {
  return (
    <section id="about" className="py-28 relative bg-[#040D0D]">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute left-[-8%] top-10 w-[28rem] h-[28rem] rounded-full bg-emerald-900/20 blur-[120px]" />
        <div className="absolute right-[-6%] bottom-0 w-[22rem] h-[22rem] rounded-full bg-amber-900/10 blur-[110px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid lg:grid-cols-[1.08fr_0.92fr] gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl text-center lg:text-left"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-5">
              Tentang Kami
            </span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-white leading-tight mb-5">
              Membangun kepercayaan, <span className="text-gradient">bukan hanya kampanye</span>.
            </h2>
            <p className="text-slate-400 text-base sm:text-lg leading-relaxed mb-8">
              Harapan Peduli adalah platform filantropi yang dirancang untuk menghubungkan donatur dengan program sosial yang jelas, terukur, dan mudah dipantau. Tujuan kami sederhana: membuat kebaikan terasa dekat, aman, dan berdampak.
            </p>

            <div className="space-y-4 text-left">
              {pillars.map((pillar, index) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, x: -18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                  className="glass-panel p-5 rounded-2xl border border-white/10 hover:border-emerald-500/25 transition-colors"
                >
                  <div className="flex gap-4 items-start">
                    <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                      <pillar.icon size={20} />
                    </div>
                    <div>
                      <h3 className="text-white font-semibold mb-1">{pillar.title}</h3>
                      <p className="text-slate-400 text-sm leading-relaxed">{pillar.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.05 }}
            className="relative"
          >
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-emerald-500/10 via-transparent to-amber-500/10 blur-2xl" />
            <div className="relative glass-panel p-5 sm:p-6 md:p-8 rounded-[2rem] border border-white/10 overflow-hidden">
              <div className="absolute top-0 right-0 w-44 h-44 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -left-8 bottom-0 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

              <div className="flex items-start sm:items-center justify-between gap-4 mb-6 sm:mb-8">
                <div>
                  <p className="text-xs uppercase tracking-[0.25em] text-slate-500 mb-2">Ringkasan Merek</p>
                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-white">Ringkas, jelas, meyakinkan.</h3>
                </div>
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-emerald-500 to-amber-500 flex items-center justify-center text-white shadow-lg shadow-emerald-900/20">
                  <ArrowUpRight size={20} />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                {highlights.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.45, delay: 0.12 + index * 0.08 }}
                    className="rounded-2xl border border-white/10 bg-white/5 p-4"
                  >
                    <div className="text-xl sm:text-2xl font-serif font-bold text-white mb-1">{item.value}</div>
                    <div className="text-xs uppercase tracking-widest text-slate-500">{item.label}</div>
                  </motion.div>
                ))}
              </div>

              <div className="rounded-[1.5rem] border border-white/10 bg-[#020D0D]/60 p-5 sm:p-6 md:p-7">
                <div className="flex items-start gap-4 mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-emerald-500/20 to-amber-500/20 border border-white/10 flex items-center justify-center text-emerald-300 font-serif text-xl font-bold shrink-0">
                    H
                  </div>
                  <div>
                    <p className="text-white font-semibold mb-1 text-sm sm:text-base">Dirancang untuk pengalaman yang meyakinkan</p>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      Visualnya tenang, fokus, dan mudah dipahami sehingga pengunjung cepat menangkap nilai merek tanpa merasa tata letaknya terlalu ramai.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
                    <div className="text-xs uppercase tracking-widest text-slate-500 mb-2">Nada Komunikasi</div>
                    <div className="text-white font-medium">Hangat, profesional, tepercaya</div>
                  </div>
                  <div className="rounded-2xl bg-white/5 border border-white/10 p-4">
                    <div className="text-xs uppercase tracking-widest text-slate-500 mb-2">Fokus</div>
                    <div className="text-white font-medium">Dampak, kepercayaan, dan aksi</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
