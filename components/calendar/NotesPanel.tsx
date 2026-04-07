'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDateRange } from './DateRangeContext';
import { formatDate } from '@/lib/calendar-utils';
import { PenTool, CheckCircle2, Info, ScrollText } from 'lucide-react';

interface NotesPanelProps {
  currentDate: Date;
}

export function NotesPanel({ currentDate }: NotesPanelProps) {
  const { startDate, endDate } = useDateRange();
  const [notes, setNotes] = useState('');

  const hasSelection = startDate && endDate;
  const selectionText = hasSelection
    ? `${formatDate(startDate, 'MMM dd')} — ${formatDate(endDate, 'MMM dd')}`
    : 'Select a range to activate memo';

  return (
    <div className="flex flex-col h-full h-min-[400px]">
      {/* Sidebar Header */}
      <div className="p-8 pb-4 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 group">
            <div className="p-2 bg-primary/10 rounded-lg text-primary group-hover:bg-primary group-hover:text-white transition-all duration-300">
              <PenTool className="h-4 w-4" />
            </div>
            <h3 className="text-xl font-black tracking-tighter uppercase text-white/90">Journal</h3>
          </div>
          <div className="flex gap-1">
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-1.5 h-1.5 rounded-full bg-white/10" />
            ))}
          </div>
        </div>

        <motion.div
          key={selectionText}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className={`flex items-start gap-3 p-4 rounded-2xl border transition-all duration-300 ${
            hasSelection 
              ? 'bg-primary/5 border-primary/20 text-primary' 
              : 'bg-white/5 border-white/5 text-muted-foreground'
          }`}
        >
          {hasSelection ? (
            <CheckCircle2 className="h-4 w-4 mt-0.5 shrink-0" />
          ) : (
            <Info className="h-4 w-4 mt-0.5 shrink-0" />
          )}
          <span className="text-xs font-semibold uppercase tracking-widest leading-relaxed">
            {selectionText}
          </span>
        </motion.div>
      </div>

      {/* Editor Area */}
      <div className="flex-1 px-8 pb-8 flex flex-col gap-6">
        <div className="flex-1 relative group">
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Capture your thoughts for this period..."
            disabled={!hasSelection}
            className={`
              w-full h-full min-h-[250px] bg-transparent text-sm font-medium leading-relaxed
              placeholder-white/20 text-white/80 resize-none outline-none
              disabled:opacity-20 disabled:cursor-not-allowed
              transition-all duration-500
            `}
          />
          
          {/* Decorative lines like a notepad */}
          <div className="absolute inset-x-0 bottom-0 top-[2.4rem] pointer-events-none opacity-5">
            {[...Array(10)].map((_, i) => (
              <div key={i} className="w-full h-px bg-white mt-[1.6rem]" />
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-white/30">
            <ScrollText className="h-3 w-3" />
            <span>{notes.length} Characters</span>
          </div>
          
          <AnimatePresence>
            {notes.length > 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="text-[10px] font-black uppercase tracking-[0.2em] text-accent"
              >
                Draft Saved
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Aesthetic Bottom Edge */}
      <div className="h-1 bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
    </div>
  );
}
