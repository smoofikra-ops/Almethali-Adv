import React from 'react';
import { motion } from 'motion/react';
import { NationalDay96Emblem } from './NationalDayMotifs';
import { nationalDay96Config, NATIONAL_DAY_96_ENABLED } from './config';
import { Sparkles } from 'lucide-react';

interface NationalDayHeroBadgeProps {
  isRtl: boolean;
}

export default function NationalDayHeroBadge({ isRtl }: NationalDayHeroBadgeProps) {
  if (!NATIONAL_DAY_96_ENABLED) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: -12, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="inline-flex items-center gap-3 bg-gradient-to-r from-nd96-emerald-deep/90 via-corporate-navy/85 to-nd96-emerald-deep/90 backdrop-blur-xl border border-nd96-gold/40 shadow-[0_4px_24px_rgba(0,108,53,0.25)] rounded-full px-4 sm:px-6 py-2 mb-6 max-w-full"
    >
      {/* 96 Vector Emblem */}
      <NationalDay96Emblem className="w-8 h-8 sm:w-9 sm:h-9 shrink-0" />

      {/* Slogan & Edition Details */}
      <div className="flex items-center gap-2 sm:gap-3 text-start">
        <div className="flex flex-col">
          <div className="flex items-center gap-1.5">
            <span className="text-xs sm:text-sm font-display font-black text-nd96-gold-soft tracking-wide">
              {isRtl ? nationalDay96Config.officialSloganAr : nationalDay96Config.officialSloganEn}
            </span>
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-nd96-mint animate-pulse" />
          </div>
          <span className="text-[10px] sm:text-xs font-bold text-white/80">
            {isRtl ? nationalDay96Config.campaignTitleAr : nationalDay96Config.campaignTitleEn}
          </span>
        </div>

        {/* Separator */}
        <div className="w-[1px] h-6 bg-white/20 hidden sm:block" />

        {/* Commercial Production Readiness Cue */}
        <div className="hidden md:flex items-center gap-1 text-[11px] font-semibold text-emerald-200/90">
          <Sparkles className="w-3 h-3 text-nd96-gold" />
          <span>{isRtl ? nationalDay96Config.readinessBadgeAr : nationalDay96Config.readinessBadgeEn}</span>
        </div>
      </div>
    </motion.div>
  );
}
