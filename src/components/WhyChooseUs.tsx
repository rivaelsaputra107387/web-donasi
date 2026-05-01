import { motion } from 'motion/react';
import { BadgeCheck, Clock3, BarChart3, Handshake, Sparkles, ArrowUpRight } from 'lucide-react';

const reasons = [
  {
    icon: BadgeCheck,
    title: 'Strategi yang jelas',
    description: 'Setiap program punya arah, target, dan narasi dampak yang mudah dipahami oleh audiens.'
  },
  {
    icon: BarChart3,
    title: 'Bukti yang terukur',
    description: 'Dampak tidak berhenti di klaim visual. Kami menampilkan statistik, progress, dan hasil yang bisa dilacak.'
  },
  {
    icon: Clock3,
    title: 'Eksekusi cepat',
    description: 'Alur donasi dan program dirancang singkat, sehingga pengalaman pengguna tetap mulus dan tidak melelahkan.'
  },
  {
    icon: Handshake,
    title: 'Membangun kepercayaan',
    description: 'Konten, nada, dan struktur halaman dibuat untuk menaikkan rasa percaya sebelum pengunjung mengambil aksi.'
  }
];

const outcomes = [
  'Arsitektur informasi lebih meyakinkan',
  'Mudah dipresentasikan ke pemangku kepentingan',
  'Mendorong aksi tanpa tampilan yang ramai',
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-28 relative bg-[#020D0D] border-t border-white/5">
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute left-[6%] top-0 w-80 h-80 rounded-full bg-blue-900/15 blur-[110px]" />
        <div className="absolute right-[0%] bottom-0 w-[26rem] h-[26rem] rounded-full bg-emerald-900/15 blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl text-center md:text-left"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-xs font-semibold uppercase tracking-wider mb-5">
              Kenapa Kami
            </span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-white leading-tight mb-4">
              Kenapa kami <span className="text-gradient">lebih meyakinkan</span>?
            </h2>
            <p className="text-slate-400 text-base sm:text-lg leading-relaxed">
              Kami merangkum alasan utama untuk percaya lewat struktur yang jelas, bukti yang terukur, dan pengalaman yang terasa profesional.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="flex items-center gap-3 text-sm text-slate-400"
          >
            <span className="h-px w-10 bg-gradient-to-r from-emerald-500/0 via-emerald-500/60 to-emerald-500/0" />
            <span className="uppercase tracking-widest text-emerald-300 font-semibold">Pilihan berbasis nilai</span>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-8 items-stretch">
          <div className="grid sm:grid-cols-2 gap-4">
            {reasons.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="group glass-panel p-5 sm:p-6 rounded-3xl border border-white/10 hover:border-emerald-500/25 hover:bg-white/10 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-emerald-400 mb-5 group-hover:scale-105 transition-transform">
                  <item.icon size={22} />
                </div>
                <h3 className="text-white text-base sm:text-lg font-semibold mb-3">{item.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="relative"
          >
            <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-emerald-500/10 via-transparent to-blue-500/10 blur-2xl" />
            <div className="relative h-full rounded-[2rem] border border-white/10 bg-white/5 backdrop-blur-xl p-5 sm:p-7 md:p-8 overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
              <div className="absolute -left-10 bottom-0 w-40 h-40 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

              <div className="flex items-start sm:items-center justify-between gap-4 mb-6 sm:mb-8">
                <div>
                  <p className="text-xs uppercase tracking-[0.25em] text-slate-500 mb-2">Ringkasan Utama</p>
                  <h3 className="text-xl sm:text-2xl md:text-3xl font-serif font-bold text-white">Satu panel, banyak alasan untuk percaya.</h3>
                </div>
                <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-emerald-500 to-amber-500 flex items-center justify-center text-white shadow-lg shadow-emerald-900/20 shrink-0">
                  <ArrowUpRight size={20} />
                </div>
              </div>

              <div className="space-y-3 mb-8">
                {outcomes.map((item, index) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: 14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.45, delay: 0.08 + index * 0.08 }}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#020D0D]/55 px-4 py-4"
                  >
                    <div className="w-9 h-9 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                      <Sparkles size={16} />
                    </div>
                    <span className="text-slate-200 font-medium leading-relaxed">{item}</span>
                  </motion.div>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-xs uppercase tracking-widest text-slate-500 mb-2">Nada</div>
                  <div className="text-white font-medium">Hangat</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-xs uppercase tracking-widest text-slate-500 mb-2">UX</div>
                  <div className="text-white font-medium">Rapi</div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="text-xs uppercase tracking-widest text-slate-500 mb-2">Goal</div>
                  <div className="text-white font-medium">Percaya</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
