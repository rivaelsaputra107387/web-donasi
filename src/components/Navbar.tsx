import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Heart } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Tentang Kami', href: '#about' },
    { name: 'Kenapa Kami', href: '#why-choose-us' },
    { name: 'Program', href: '#programs' },
    { name: 'Dampak', href: '#impact' },
    { name: 'Cara Kerja', href: '#how-it-works' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 backdrop-blur-sm border-b border-white/5 ${
        isScrolled ? 'bg-[#020D0D]/90 py-3 sm:py-4 shadow-lg' : 'bg-transparent py-4 sm:py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 flex justify-between items-center">
        <a href="#" className="flex items-center gap-2 group">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            className="w-8 h-8 rounded-lg bg-gradient-to-tr from-emerald-500 to-amber-500 flex items-center justify-center text-white"
          >
            <span className="font-bold">H</span>
          </motion.div>
          <span className="font-serif text-xl font-semibold tracking-tight text-white">
            Harapan <span className="text-amber-400">Peduli</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400 uppercase tracking-widest">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-amber-400 transition-colors duration-200"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#donate"
            className="px-6 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-full transition-all shadow-lg shadow-emerald-900/20 uppercase tracking-widest"
          >
            Donasi Sekarang
          </a>
        </div>

        {/* Mobile Nav Toggle */}
        <button
          className="md:hidden text-white p-1 -mr-1"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          className="md:hidden glass-panel border-t border-white/10 mt-3"
        >
            <div className="flex flex-col px-4 sm:px-6 py-4 gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-slate-300 hover:text-white font-medium py-2 border-b border-white/5"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#donate"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 text-center py-3 rounded-full bg-white text-slate-900 font-semibold"
              >
                Donasi Sekarang
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
