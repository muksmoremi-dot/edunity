/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Calendar, FileText, School, Download, Award } from 'lucide-react';
import { Paper } from '../types';

interface PaperCardProps {
  paper: Paper;
  index: number;
  key?: React.Key;
}

export function PaperCard({ paper, index }: PaperCardProps) {
  const handleDownload = (type: 'question' | 'memo') => {
    alert(`📥 Downloading ${type === 'question' ? 'Question Paper' : 'Memorandum'} for Grade ${paper.grade} ${paper.subject} ${paper.year} Term ${paper.term}...`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: Math.min(index, 30) * 0.03 }}
      className="group relative bg-white border border-gold/20 rounded-2xl p-5.5 shadow-lg shadow-forest/5 hover:shadow-2xl hover:shadow-forest/15 hover:-translate-y-1 transition-all flex flex-col gap-3.5 overflow-hidden"
    >
      {/* Top Accent Line */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-linear-to-r from-emerald to-gold scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300" />

      <div className="flex justify-between items-start gap-2">
        <span className="bg-forest text-cream text-[11px] font-bold tracking-widest uppercase px-3 py-1 rounded-md">
          Grade {paper.grade}
        </span>
        <span className={`text-[11px] font-semibold tracking-widest uppercase px-3 py-1 rounded-md ${
          paper.term === 2 ? 'bg-emerald/10 text-emerald' : 'bg-gold/10 text-gold'
        }`}>
          Term {paper.term}
        </span>
      </div>

      <div className="flex gap-2.5 items-start">
        <div className="w-2 h-2 rounded-full mt-1.5 shrink-0" style={{ backgroundColor: paper.color }} />
        <h3 className="font-display text-lg font-bold text-forest leading-tight">
          {paper.emoji} {paper.subject}
        </h3>
      </div>

      <div className="flex flex-wrap gap-x-4 gap-y-2">
        <div className="flex items-center gap-1.5 text-[13px] text-muted font-medium">
          <Calendar className="size-3.5" /> {paper.year}
        </div>
        <div className="flex items-center gap-1.5 text-[13px] text-muted font-medium">
          <FileText className="size-3.5" /> Paper {paper.paper}
        </div>
        <div className="flex items-center gap-1.5 text-[13px] text-muted font-medium">
          <School className="size-3.5" /> NSC
        </div>
      </div>

      <div className="mt-auto flex gap-2 pt-2">
        <button
          onClick={() => handleDownload('question')}
          className="flex-1 bg-forest hover:bg-pine text-white py-2.5 rounded-lg text-[13px] font-bold flex items-center justify-center gap-2 transition-colors"
        >
          <Download className="size-3.5" /> Question Paper
        </button>
        <button
          onClick={() => handleDownload('memo')}
          className="flex-1 border-1.5 border-gold text-gold hover:bg-gold hover:text-forest py-2.5 rounded-lg text-[13px] font-bold flex items-center justify-center gap-2 transition-all"
        >
          <Award className="size-3.5" /> Memo
        </button>
      </div>
    </motion.div>
  );
}
