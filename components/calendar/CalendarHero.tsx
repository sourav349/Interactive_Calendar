'use client';

import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

interface CalendarHeroProps {
  imageUrl?: string;
  month?: string;
  year?: number;
}

export function CalendarHero({ 
  imageUrl = '/hero-image.jpg',
  month = 'January',
  year = new Date().getFullYear()
}: CalendarHeroProps) {
  return (
    <div className="relative w-full h-[300px] md:h-[450px] overflow-hidden group">
      {/* Background Image with Breathing Animation */}
      <AnimatePresence mode="wait">
        <motion.div
          key={imageUrl + month}
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 1.05, opacity: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <Image
            src={imageUrl}
            alt={`${month} ${year}`}
            fill
            className="object-cover transition-transform duration-[10s] ease-linear group-hover:scale-110"
            priority
          />
        </motion.div>
      </AnimatePresence>
      
      {/* Sophisticated Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-black/20" />
      <div className="absolute inset-0 bg-gradient-to-r from-background/40 via-transparent to-transparent" />
      
      {/* Large Decorative Year Backdrop */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 select-none pointer-events-none opacity-[0.03]">
        <span className="text-[20rem] font-black tracking-tighter text-white">
          {year}
        </span>
      </div>
      
      {/* Content Overlay */}
      <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-12">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="max-w-2xl"
        >
          <div className="flex items-center gap-4 mb-2">
            <span className="h-px w-12 bg-primary/50" />
            <span className="text-sm font-medium text-primary uppercase tracking-[0.3em]">
              The Collection {year}
            </span>
          </div>
          
          <h2 className="text-6xl md:text-8xl font-black text-white uppercase tracking-tighter leading-[0.8] mb-4">
            {month}
          </h2>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            transition={{ delay: 1, duration: 1 }}
            className="text-white text-sm md:text-base font-medium max-w-md"
          >
            Embrace the essence of time with our curated selection of monthly inspirations.
          </motion.p>
        </motion.div>
      </div>

    </div>
  );
}
