import { useEffect, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { useRef } from 'react';

function Counter({ from = 0, to, duration = 2, formattingFn = (val: number) => val.toString() }: { from?: number, to: number, duration?: number, formattingFn?: (val: number) => string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const [count, setCount] = useState(from);

  useEffect(() => {
    if (!inView) return;
    
    let startTime: number;
    let animationFrame: number;

    const updateCounter = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      
      // Easing out quint
      const easeOut = 1 - Math.pow(1 - progress, 5);
      const current = Math.floor(from + easeOut * (to - from));
      
      setCount(current);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(updateCounter);
      } else {
        setCount(to);
      }
    };

    animationFrame = requestAnimationFrame(updateCounter);
    
    return () => cancelAnimationFrame(animationFrame);
  }, [inView, from, to, duration]);

  return <span ref={ref}>{formattingFn(count)}</span>;
}

export default function Stats() {
  const stats = [
    {
      label: 'Total Dana Tersalurkan',
      value: 2450000000,
      format: (val: number) => `Rp ${(val / 1000000000).toFixed(2)}M`,
    },
    {
      label: 'Keluarga Terbantu',
      value: 12450,
      format: (val: number) => `${val.toLocaleString()}+`,
    },
    {
      label: 'Relawan Aktif',
      value: 850,
      format: (val: number) => `${val}+`,
    },
    {
      label: 'Program Selesai',
      value: 124,
      format: (val: number) => `${val}`,
    }
  ];

  return (
    <section className="py-20 bg-transparent relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-x divide-white/10">
          {stats.map((stat, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="flex flex-col items-center justify-center text-center px-4"
            >
              <h3 className="text-3xl md:text-5xl font-serif font-bold text-white mb-3">
                <Counter to={stat.value} formattingFn={stat.format} />
              </h3>
              <p className="text-sm md:text-base text-slate-400 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
