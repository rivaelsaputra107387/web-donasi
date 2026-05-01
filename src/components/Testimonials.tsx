import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    quote: "Melihat langsung dampak program pendidikan membuat saya semakin yakin menyalurkan dukungan di sini. Prosesnya jelas dan komunikasinya rapi.",
    name: "Dr. Amanda Wijaya",
    role: "Donatur Rutin",
    image: "https://i.pravatar.cc/150?img=32"
  },
  {
    id: 2,
    quote: "Kini desa kami punya akses air bersih yang jauh lebih layak. Bantuan ini benar-benar terasa di kehidupan sehari-hari warga.",
    name: "Bapak Sudirman",
    role: "Kepala Desa, NTT",
    image: "https://i.pravatar.cc/150?img=11"
  },
  {
    id: 3,
    quote: "Tampilan yang rapi, alur yang sederhana, dan laporan berkala membuat saya nyaman menyalurkan zakat dan sedekah di sini.",
    name: "Reza Pahlevi",
    role: "Pengusaha",
    image: "https://i.pravatar.cc/150?img=68"
  }
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-32 bg-transparent relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <h2 className="text-sm font-semibold tracking-widest text-emerald-400 uppercase mb-3">Kisah Nyata</h2>
        <h3 className="text-3xl md:text-5xl font-serif font-bold text-white mb-16">
          Suara <span className="text-gradient">Harapan</span>
        </h3>

        <div className="relative max-w-4xl mx-auto">
          {/* Quote Icon */}
          <div className="absolute -top-10 -left-6 md:-left-12 opacity-10 text-white">
            <Quote size={120} />
          </div>

          <div className="min-h-[250px] relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.5 }}
                className="flex flex-col items-center"
              >
                <p className="text-xl md:text-3xl font-serif text-slate-200 leading-relaxed italic mb-8 items-center text-center">
                  "{testimonials[currentIndex].quote}"
                </p>
                <div className="flex items-center gap-4">
                  <img 
                    src={testimonials[currentIndex].image} 
                    alt={testimonials[currentIndex].name}
                    className="w-14 h-14 rounded-full border-2 border-emerald-400 object-cover"
                  />
                  <div className="text-left">
                    <h4 className="text-white font-bold">{testimonials[currentIndex].name}</h4>
                    <p className="text-slate-400 text-sm">{testimonials[currentIndex].role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex justify-center gap-4 mt-12">
            <button 
              onClick={prev}
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-emerald-500 hover:border-emerald-500 transition-all shadow-lg"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={next}
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-emerald-500 hover:border-emerald-500 transition-all shadow-lg"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
