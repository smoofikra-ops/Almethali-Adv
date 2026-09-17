/**
 * Saudi National Day 96 (2026) Campaign Configuration
 * 
 * Official Reference: General Entertainment Authority (https://www.gea.gov.sa/nd/)
 * Official Phrase: "عزّنا بطبعنا" (Our Pride in Our Nature)
 * 
 * Central feature flag allows instant switching back to standard Al-Mithali branding
 * after the campaign conclusion without destructive code changes.
 */

export const NATIONAL_DAY_96_ENABLED = true;

export const nationalDay96Config = {
  id: "saudi-national-day-96",
  year: "2026",
  edition: "96",
  officialSloganAr: "عزّنا بطبعنا",
  officialSloganEn: "Our Pride in Our Nature",
  campaignTitleAr: "اليوم الوطني السعودي 96",
  campaignTitleEn: "Saudi National Day 96",
  brandCoTitleAr: "المثالي × اليوم الوطني 96",
  brandCoTitleEn: "Al-Mithali × National Day 96",
  
  // Official palette & campaign aesthetic tokens
  colors: {
    emerald: "#006C35",       // Official Saudi Flag & Campaign Green
    deepEmerald: "#014122",   // Royal Deep Emerald
    nightGreen: "#0A2E1E",    // Atmospheric Night Shadow
    mint: "#22C55E",          // Modern vibrant palm highlight
    gold: "#D4AF37",          // Ceremonial Desert Gold
    goldSoft: "#F6E0A4",      // Champagne Sand Highlight
    navyBlend: "#0D1924"      // Seamless fusion with Al-Mithali Corporate Navy (#141438)
  },

  // Campaign announcements & banner messages
  announcementsAr: [
    "عزّنا بطبعنا | اليوم الوطني السعودي 96",
    "المثالي جاهز لتنفيذ تجهيزات وفعاليات وهوية اليوم الوطني 96",
    "حلول متكاملة للطباعة الرقمية والأكشاك والمعارض واللوحات الاحتفالية",
    "تغطية شاملة وتنفيذ دقيق لكافة مدن ومناطق المملكة",
    "احتفالاً بالوطن وفخراً بإنجازاتنا | عزّنا بطبعنا"
  ],

  announcementsEn: [
    "Our Pride in Our Nature | Saudi National Day 96",
    "Al-Mithali is ready for all National Day 96 branding & event productions",
    "Comprehensive solutions for digital printing, booths, exhibitions & signage",
    "High-precision execution across all regions of Saudi Arabia",
    "Celebrating the Kingdom with pride and distinction"
  ],

  // Commercial readiness positioning (preserving Al-Mithali's core business)
  readinessBadgeAr: "جاهزون لتجهيزات وفعاليات اليوم الوطني 96",
  readinessBadgeEn: "Ready for National Day 96 Productions",
  
  heroSubtitleAr: "حلول إعلانية وإنتاجية متكاملة تليق باحتفالات الوطن: اللوحات، تجهيز المعارض والفعاليات، الطباعة الرقمية، والهدايا الترويجية باحترافية استثنائية.",
  heroSubtitleEn: "Integrated advertising and production solutions honoring the Kingdom: Signage, event setups, digital printing, and promotional gifts crafted with excellence.",
};
