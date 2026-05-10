/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

const stats = [
  { label: 'Years of Papers', value: '16' },
  { label: 'Grade Levels', value: '3' },
  { label: 'Subjects', value: '11' },
  { label: 'Terms Covered', value: '2' },
];

export function Hero() {
  return (
    <section className="bg-forest relative overflow-hidden pt-20 pb-24 px-6 text-center">
      {/* Background patterns */}
      <div className="absolute inset-0 pointer-events-none">
        <div 
          className="absolute inset-0" 
          style={{ 
            background: `radial-gradient(ellipse 800px 400px at 50% 120%, rgba(45,122,82,0.35) 0%, transparent 70%)` 
          }} 
        />
        <div 
          className="absolute inset-0 opacity-[0.03]" 
          style={{ 
            backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 40px, #c8923a 40px, #c8923a 41px)` 
          }} 
        />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10"
      >
        <div className="inline-flex items-center gap-2 bg-gold/15 border border-gold/35 text-gold-light text-[11px] tracking-widest uppercase font-semibold px-4 py-1.5 rounded-full mb-6">
          ✦ South African Curriculum · NSC Aligned
        </div>
        
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-cream leading-[1.1] max-w-3xl mx-auto mb-5">
          Past Question Papers<br />
          <span className="text-gold-light">Made For Every Learner</span>
        </h1>
        
        <p className="text-mint text-base md:text-lg max-w-xl mx-auto mb-12 font-light leading-relaxed">
          Access official past exam papers for Grades 10 – 12, Terms 2 & 4, from 2010 to 2025 — all in one place.
        </p>

        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
          {stats.map((stat, i) => (
            <div key={stat.label} className="flex items-center">
              <div className="text-center">
                <span className="block font-display text-3xl md:text-4xl font-bold text-gold-light mb-1">
                  {stat.value}
                </span>
                <span className="text-[10px] md:text-[11px] text-sage tracking-widest uppercase font-medium">
                  {stat.label}
                </span>
              </div>
              {i < stats.length - 1 && (
                <div className="hidden md:block w-px h-12 bg-gold/25 ml-12" />
              )}
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
