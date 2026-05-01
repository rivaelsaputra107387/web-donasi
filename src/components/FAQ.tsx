import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: "Apakah sumbangan saya disalurkan sepenuhnya?",
    answer: "Donasi yang ditujukan untuk program tertentu akan disalurkan sesuai peruntukannya. Untuk donasi umum, sebagian kecil dialokasikan ke operasional, verifikasi, dan pelaporan."
  },
  {
    question: "Bagaimana cara saya melacak dampak donasi saya?",
    answer: "Setelah berdonasi, Anda akan menerima bukti transaksi. Secara berkala, kami juga mengirimkan laporan dampak berisi ringkasan progres, dokumentasi lapangan, dan cerita penerima manfaat."
  },
  {
    question: "Apakah saya bisa berdonasi secara anonim?",
    answer: "Tentu. Saat mengisi formulir donasi, Anda bisa memilih untuk menyembunyikan nama dari daftar donatur publik."
  },
  {
    question: "Metode pembayaran apa saja yang didukung?",
    answer: "Kami mendukung transfer bank lokal, dompet digital, kartu kredit, dan virtual account agar proses donasi tetap nyaman."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 bg-[#040D0D]">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-6">
            Pertanyaan <span className="text-gradient">yang Sering Diajukan</span>
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div 
                key={index} 
                className="glass-panel border-white/10 rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="text-lg font-semibold text-white">{faq.question}</span>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="flex-shrink-0 text-emerald-400"
                  >
                    <ChevronDown size={24} />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-6 text-slate-400 leading-relaxed border-t border-white/5 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
