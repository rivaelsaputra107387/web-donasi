import { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Clock3,
  MapPin,
  Target,
  X
} from 'lucide-react';

type ProgramItem = {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  raised: number;
  target: number;
  location: string;
  duration: string;
  details: string;
  highlights: string[];
  metricLabel: string;
  metricValue: string;
};

const programs: ProgramItem[] = [
  {
    id: 1,
    title: 'Pendidikan untuk Pelosok',
    category: 'Pendidikan',
    description: 'Mendukung akses belajar bagi anak-anak di wilayah terpencil melalui sekolah layak, buku, dan perlengkapan pendidikan.',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=1600&auto=format&fit=crop',
    raised: 850000000,
    target: 1000000000,
    location: 'NTT & Maluku',
    duration: 'Berjalan sejak 2024',
    details:
      'Program ini membantu anak-anak di wilayah terpencil mendapatkan ruang belajar yang layak, bahan ajar yang cukup, dan dukungan untuk guru di lapangan. Fokus utamanya adalah membuka akses pendidikan dasar yang konsisten dan berkelanjutan.',
    highlights: ['Ruang belajar layak', 'Buku dan modul pelajaran', 'Dukungan perlengkapan guru'],
    metricLabel: 'Siswa terbantu',
    metricValue: '1.800+',
  },
  {
    id: 2,
    title: 'Air Bersih Impian',
    category: 'Infrastruktur',
    description: 'Menyediakan sumur bor dan sistem penyaringan air untuk desa-desa yang mengalami krisis air berkepanjangan.',
    image: '/program-air.svg',
    raised: 420000000,
    target: 500000000,
    location: 'NTB & NTT',
    duration: 'Target rampung 2026',
    details:
      'Program ini menghadirkan akses air bersih melalui sumur bor, instalasi penyaringan, dan sistem distribusi sederhana yang bisa dirawat warga. Tujuannya adalah mengurangi beban harian keluarga yang selama ini bergantung pada sumber air terbatas.',
    highlights: ['Sumur bor dan filtrasi', 'Distribusi ke titik desa', 'Pelatihan perawatan warga'],
    metricLabel: 'Desa ditargetkan',
    metricValue: '12',
  },
  {
    id: 3,
    title: 'Gizi Cukup Balita',
    category: 'Kesehatan',
    description: 'Menyalurkan makanan bergizi dan vitamin untuk mendukung tumbuh kembang balita secara optimal.',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1600&auto=format&fit=crop',
    raised: 150000000,
    target: 300000000,
    location: 'Jawa Barat & Jawa Tengah',
    duration: 'Program bulanan',
    details:
      'Inisiatif ini mendukung keluarga dengan paket gizi, edukasi nutrisi, dan pendampingan tumbuh kembang balita. Pendekatannya dirancang agar manfaatnya terasa langsung di rumah dan posyandu setempat.',
    highlights: ['Paket makanan bergizi', 'Vitamin dan edukasi', 'Pendampingan posyandu'],
    metricLabel: 'Balita sasaran',
    metricValue: '2.400+',
  },
  {
    id: 4,
    title: 'Klinik Bergerak',
    category: 'Kesehatan',
    description: 'Membawa layanan pemeriksaan dasar dan edukasi kesehatan ke wilayah yang jauh dari fasilitas medis.',
    image: 'https://images.unsplash.com/photo-1576765607924-3f7b8410a787?q=80&w=1600&auto=format&fit=crop',
    raised: 260000000,
    target: 400000000,
    location: 'Kalimantan & Sulawesi',
    duration: 'Operasional triwulan',
    details:
      'Klinik bergerak menjangkau warga di area yang sulit mengakses fasilitas kesehatan. Tim medis membawa pemeriksaan dasar, rujukan awal, dan edukasi kesehatan agar penanganan lebih cepat dan dekat dengan masyarakat.',
    highlights: ['Pemeriksaan dasar', 'Rujukan awal', 'Edukasi kesehatan keluarga'],
    metricLabel: 'Lokasi kunjungan',
    metricValue: '28 titik',
  },
  {
    id: 5,
    title: 'Rumah Layak Huni',
    category: 'Perumahan',
    description: 'Merenovasi hunian keluarga rentan agar lebih aman, sehat, dan layak untuk ditinggali.',
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=1600&auto=format&fit=crop',
    raised: 310000000,
    target: 450000000,
    location: 'Aceh & Sumatera Utara',
    duration: 'Batch 2026',
    details:
      'Program ini menargetkan keluarga rentan yang tinggal di rumah tidak layak huni. Perbaikan dilakukan pada struktur dasar, atap, ventilasi, dan sanitasi agar lingkungan rumah menjadi lebih aman dan sehat.',
    highlights: ['Perbaikan struktur rumah', 'Ventilasi dan sanitasi', 'Fokus pada keluarga rentan'],
    metricLabel: 'Hunian ditargetkan',
    metricValue: '36',
  },
  {
    id: 6,
    title: 'UMKM Tumbuh',
    category: 'Ekonomi',
    description: 'Mendampingi pelaku usaha kecil lewat peralatan usaha, pelatihan, dan akses pasar yang lebih luas.',
    image: '/program-umkm.svg',
    raised: 190000000,
    target: 350000000,
    location: 'Jabodetabek & Jawa Timur',
    duration: 'Pendampingan 6 bulan',
    details:
      'Program ini membantu pelaku UMKM memperkuat usaha lewat pelatihan bisnis, bantuan alat produksi, dan pengenalan kanal pemasaran baru. Fokusnya bukan hanya menaikkan omzet, tetapi juga membangun usaha yang lebih tahan lama.',
    highlights: ['Peralatan usaha', 'Pelatihan bisnis dasar', 'Akses pasar digital'],
    metricLabel: 'UMKM didampingi',
    metricValue: '120+',
  }
];

function formatRupiah(value: number) {
  return `Rp ${(value / 1000000).toLocaleString()} Juta`;
}

function ProgramModal({
  program,
  onClose,
}: {
  program: ProgramItem | null;
  onClose: () => void;
}) {
  const progress = program ? (program.raised / program.target) * 100 : 0;

  return (
    <AnimatePresence>
      {program && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[#020D0D]/80 backdrop-blur-md"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="relative w-full max-w-5xl max-h-[90vh] overflow-y-auto overflow-x-hidden rounded-[28px] border border-white/10 bg-[#020D0D] shadow-2xl lg:overflow-hidden"
          >
            <div className="grid lg:h-[90vh] lg:grid-cols-[0.95fr_1.05fr]">
              <div className="relative min-h-[320px] overflow-hidden lg:h-full">
                <img
                  src={program.image}
                  alt={program.title}
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020D0D] via-[#020D0D]/25 to-transparent" />

                <button
                  onClick={onClose}
                  className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-[#020D0D]/80 text-white backdrop-blur-md transition-colors hover:bg-white/10"
                  aria-label="Tutup detail program"
                >
                  <X size={18} />
                </button>

                <div className="absolute bottom-5 left-5 right-5 z-10">
                  <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#020D0D]/75 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-300 backdrop-blur-md">
                    {program.category}
                  </div>
                  <h3 className="mt-4 max-w-md text-3xl font-serif font-bold leading-tight text-white">
                    {program.title}
                  </h3>
                </div>
              </div>

              <div className="min-h-0 p-6 md:p-8 lg:flex lg:h-full lg:flex-col lg:overflow-y-auto">
                <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.22em] text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin size={13} /> {program.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock3 size={13} /> {program.duration}
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="text-xs uppercase tracking-widest text-slate-500 mb-1">Dana terkumpul</div>
                    <div className="text-lg font-semibold text-white">{formatRupiah(program.raised)}</div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="text-xs uppercase tracking-widest text-slate-500 mb-1">Target program</div>
                    <div className="text-lg font-semibold text-white">{formatRupiah(program.target)}</div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="text-xs uppercase tracking-widest text-slate-500 mb-1">Progres</div>
                    <div className="text-lg font-semibold text-emerald-400">{progress.toFixed(0)}%</div>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <div className="text-xs uppercase tracking-widest text-slate-500 mb-1">{program.metricLabel}</div>
                    <div className="text-lg font-semibold text-white">{program.metricValue}</div>
                  </div>
                </div>

                <div className="mt-6 space-y-4 pb-6">
                  <p className="text-slate-300 leading-relaxed">
                    {program.details}
                  </p>

                  <div className="rounded-2xl border border-white/10 bg-[#020D0D]/70 p-5">
                    <div className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-emerald-300">
                      <BadgeCheck size={16} />
                      Fokus Program
                    </div>
                    <div className="space-y-2">
                      {program.highlights.map((item) => (
                        <div key={item} className="flex items-center gap-3 text-sm text-slate-300">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                          {item}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/10 p-5">
                    <div className="flex items-start gap-3">
                      <Target className="mt-0.5 text-emerald-300" size={18} />
                      <div>
                        <p className="font-semibold text-white">Mengapa program ini penting</p>
                        <p className="mt-1 text-sm leading-relaxed text-slate-300">
                          Program ini dibuat untuk menjawab kebutuhan yang paling terasa di lapangan, dengan alur yang mudah dipahami dan hasil yang bisa dilihat lewat laporan berkala.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export default function Programs() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeProgram, setActiveProgram] = useState<ProgramItem | null>(null);

  const progressData = useMemo(
    () =>
      programs.map((program) => ({
        ...program,
        progress: (program.raised / program.target) * 100,
      })),
    []
  );

  const scrollCarousel = (direction: 'left' | 'right') => {
    const container = carouselRef.current;
    if (!container) return;

    const amount = direction === 'left' ? -container.clientWidth * 0.82 : container.clientWidth * 0.82;
    container.scrollBy({ left: amount, behavior: 'smooth' });
  };

  return (
    <>
      <section id="programs" className="relative bg-[#040D0D] py-24 sm:py-28 lg:py-32">
        <div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-emerald-900/10 to-transparent pointer-events-none" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="max-w-2xl"
            >
              <h2 className="mb-3 text-sm font-semibold uppercase tracking-widest text-emerald-400">
                Program Unggulan
              </h2>
              <h3 className="text-3xl sm:text-4xl font-serif font-bold leading-tight text-white md:text-5xl">
                Program yang dirancang<br />
                untuk <span className="text-gradient">dampak yang terukur</span>
              </h3>
            </motion.div>

            <div className="flex items-center gap-3 self-start md:self-auto">
              <button
                type="button"
                onClick={() => scrollCarousel('left')}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-colors hover:bg-white/10"
                aria-label="Geser ke kiri"
              >
                <ArrowLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel('right')}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition-colors hover:bg-white/10"
                aria-label="Geser ke kanan"
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </div>

          <div className="mb-5 flex items-center justify-between text-[11px] sm:text-xs uppercase tracking-[0.22em] text-slate-500">
            <span>Geser untuk melihat program lainnya</span>
            <span>{programs.length} program</span>
          </div>

          <div
            ref={carouselRef}
            className="flex gap-6 overflow-x-auto pb-4 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {progressData.map((program, idx) => (
              <motion.button
                key={program.id}
                type="button"
                onClick={() => setActiveProgram(program)}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.55, delay: idx * 0.05 }}
                className="group min-w-[88%] overflow-hidden rounded-3xl border border-white/10 bg-white/5 text-left transition-all duration-300 hover:border-emerald-500/30 hover:bg-white/10 sm:min-w-[58%] lg:min-w-[32%] snap-start"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <div className="absolute left-4 top-4 z-10 rounded-md border border-emerald-500/20 bg-[#020D0D]/80 px-3 py-1 text-xs font-medium text-emerald-300 backdrop-blur-md">
                    {program.category}
                  </div>
                  <img
                    src={program.image}
                    alt={program.title}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#020D0D] via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-4 right-4 flex items-center gap-2 rounded-full border border-white/10 bg-[#020D0D]/80 px-3 py-1.5 text-[11px] sm:text-xs text-slate-200 backdrop-blur-md">
                    <ArrowUpRight size={14} />
                    Buka detail
                  </div>
                </div>

                <div className="p-5 sm:p-6">
                  <h4 className="mb-2 text-lg sm:text-xl font-bold text-white transition-colors group-hover:text-emerald-300">
                    {program.title}
                  </h4>
                  <p className="mb-5 text-sm leading-relaxed text-slate-400 line-clamp-2">
                    {program.description}
                  </p>

                  <div className="space-y-3">
                    <div className="flex justify-between text-sm font-medium">
                      <span className="text-emerald-400">{formatRupiah(program.raised)}</span>
                      <span className="text-slate-500">Terkumpul</span>
                    </div>

                    <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${program.progress}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.35 + idx * 0.05 }}
                        className="h-full w-full bg-gradient-to-r from-emerald-600 to-amber-500"
                      />
                    </div>

                    <div className="flex justify-between text-xs text-slate-400">
                      <span>{program.progress.toFixed(0)}%</span>
                      <span>Target: {formatRupiah(program.target)}</span>
                    </div>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      <ProgramModal program={activeProgram} onClose={() => setActiveProgram(null)} />
    </>
  );
}
