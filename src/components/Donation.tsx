import { useState, ChangeEvent, FormEvent } from 'react';
import { motion } from 'motion/react';
import SuccessModal from './SuccessModal';

const presetAmounts = [50000, 100000, 250000, 500000, 1000000];

export default function Donation() {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(100000);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAmountClick = (amount: number) => {
    setSelectedAmount(amount);
    setCustomAmount('');
  };

  const handleCustomAmountChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '');
    setCustomAmount(value);
    if (value) {
      setSelectedAmount(null);
    }
  };

  const getActiveAmount = () => {
    if (customAmount) return parseInt(customAmount, 10);
    return selectedAmount || 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (getActiveAmount() > 0) {
      setIsModalOpen(true);
    }
  };

  return (
    <section id="donate" className="py-24 relative overflow-hidden bg-transparent">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1593113563332-9cda954ccdfb?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center opacity-10 mix-blend-overlay" />
      <div className="absolute top-0 w-full h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent" />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-10 sm:mb-12">
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-4">
            Berikan Bantuan <span className="text-gradient">Hari Ini</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg max-w-xl mx-auto">Pilih nominal donasi Anda. Setiap rupiah membantu merajut kembali harapan.</p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-white/5 border border-white/10 p-6 sm:p-8 md:p-12 rounded-[32px] backdrop-blur-xl relative overflow-hidden"
        >
          {/* Subtle inner glow */}
          <div className="absolute -top-3 -right-3 w-32 h-32 bg-amber-500/20 blur-2xl rounded-full pointer-events-none" />
          
          <form onSubmit={handleSubmit}>
            <div className="mb-8">
              <label className="block text-xs uppercase tracking-widest text-slate-500 font-bold mb-4">Pilih Nominal</label>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-6">
                {presetAmounts.map((amount) => (
                  <button
                    key={amount}
                    type="button"
                    onClick={() => handleAmountClick(amount)}
                    className={`py-3 rounded-xl font-bold text-sm transition-all duration-300 min-h-12 ${
                      selectedAmount === amount 
                        ? 'border border-emerald-500/50 bg-emerald-500/10 text-white shadow-inner shadow-emerald-500/20'
                        : 'border border-white/10 bg-white/5 text-slate-300 hover:border-emerald-500/50 hover:bg-white/10'
                    }`}
                  >
                    {amount >= 1000000 
                      ? `${amount / 1000000} Jt` 
                      : `${amount / 1000} rb`}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-10 mt-6 relative">
              <label className="text-[10px] uppercase tracking-widest text-slate-500 absolute -top-2 left-4 bg-[#122424] px-2 z-10 rounded-sm">Nominal Lainnya</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium z-10 font-bold text-lg">Rp</span>
                <input
                  type="text"
                  value={customAmount}
                  onChange={handleCustomAmountChange}
                  placeholder="0"
                  className="w-full bg-transparent border border-white/20 rounded-xl py-4 pl-12 pr-4 text-xl font-bold text-white outline-none focus:border-amber-400 transition-colors"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={getActiveAmount() <= 0}
              className="w-full py-5 bg-[#D4AF37] hover:bg-[#C5A028] text-[#020D0D] font-black text-base sm:text-lg rounded-2xl transition-all shadow-xl shadow-amber-900/10 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Kirim Donasi Rp {getActiveAmount().toLocaleString()}
            </button>
            <p className="text-center text-[11px] text-slate-500 mt-6">
              Pembayaran aman dan transparan melalui transfer bank, dompet digital, dan kartu kredit.
            </p>
          </form>
        </motion.div>
      </div>
      
      <SuccessModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        amount={getActiveAmount()} 
      />
    </section>
  );
}
