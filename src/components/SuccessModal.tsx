import { motion, AnimatePresence } from 'motion/react';
import { Share2, FileCheck } from 'lucide-react';

export default function SuccessModal({ isOpen, onClose, amount }: { isOpen: boolean, onClose: () => void, amount: number }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[#020D0D]/80 backdrop-blur-md"
            onClick={onClose}
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-md bg-[#020D0D] border border-white/10 rounded-[32px] p-8 shadow-2xl overflow-hidden text-center backdrop-blur-xl"
          >
            {/* Glow effect */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-32 bg-amber-500/20 blur-2xl" />
            
            <div className="w-20 h-20 mx-auto bg-gradient-to-tr from-[#D4AF37] to-amber-400 rounded-2xl flex items-center justify-center text-[#020D0D] mb-6 shadow-xl shadow-amber-900/20">
              <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            
            <h3 className="text-2xl font-serif font-bold text-white mb-2">Terima Kasih!</h3>
            <p className="text-slate-300 mb-6 font-medium">
              Komitmen donasi Anda sebesar <span className="text-emerald-400 font-bold">Rp {amount.toLocaleString()}</span> telah dicatat.
            </p>
            <p className="text-sm text-slate-400 mb-8 border-t border-white/10 pt-6">
              *Simulasi ini ditampilkan untuk memperlihatkan alur konfirmasi donasi.
            </p>

            <div className="flex gap-4">
              <button 
                onClick={onClose}
                className="flex-1 py-3 px-4 rounded-xl font-semibold text-white bg-white/10 hover:bg-white/20 transition-colors border border-white/5"
              >
                Selesai
              </button>
              <button className="flex-1 py-3 px-4 rounded-xl font-bold text-[#020D0D] bg-[#D4AF37] hover:bg-[#C5A028] transition-colors flex items-center justify-center gap-2">
                <Share2 size={18} /> Bagikan
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
