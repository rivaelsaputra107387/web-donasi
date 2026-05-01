import { motion } from 'motion/react';
import { MousePointerClick, HeartHandshake, Sprout } from 'lucide-react';

const steps = [
  {
    icon: MousePointerClick,
    title: 'Pilih Program',
    description: 'Telusuri program yang paling sesuai dengan fokus kepedulian Anda, dari pendidikan sampai kesehatan.'
  },
  {
    icon: HeartHandshake,
    title: 'Salurkan Donasi',
    description: 'Lakukan donasi dengan cepat melalui metode pembayaran yang aman dan nyaman.'
  },
  {
    icon: Sprout,
    title: 'Lihat Dampak',
    description: 'Ikuti perkembangan program lewat laporan berkala yang menunjukkan hasil di lapangan.'
  }
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 bg-transparent relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-sm font-semibold tracking-widest text-emerald-400 uppercase mb-3">Cara Kerja</h2>
          <h3 className="text-3xl md:text-5xl font-serif font-bold text-white mb-6">
            Alur Sederhana, <span className="text-gradient">Dampak Bermakna</span>
          </h3>
        </div>

        <div className="grid md:grid-cols-3 gap-12 relative">
          {/* Connector Line */}
          <div className="hidden md:block absolute top-[45px] left-[15%] right-[15%] h-px bg-gradient-to-r from-emerald-500/0 via-emerald-500/30 to-emerald-500/0" />

          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.2 }}
              className="relative flex flex-col items-center text-center"
            >
              <div className="w-24 h-24 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mb-6 shadow-xl relative z-10 backdrop-blur-md">
                <div className="absolute inset-0 rounded-full bg-emerald-500/10 blur-md" />
                <step.icon size={36} className="text-emerald-400 relative z-10" />
              </div>
              <h4 className="text-xl font-bold text-white mb-3">{step.title}</h4>
              <p className="text-slate-400 leading-relaxed max-w-sm">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
