// Adds site-wide settings, FAQPage JSON-LD and llms.txt to seo/routes.json.
// Re-runnable: strips its own appended FAQ block first. Run after extract-routes (npm run seo:extract does both).
// Facts source (nothing invented): src/config/contact.ts, src/config/social.ts,
// src/config/services.ts, src/config/faq.ts and the rendered homepage.
// The LocalBusiness + WebSite JSON-LD stays hand-written in index.html (kept on every page by
// seo-static-routes), so jsonLdGlobal is empty here to avoid a duplicate entity.
// Routing is hash-based (#/catalog, #/policies/*), so "/" is the only crawlable URL.
import fs from "node:fs";
const f = "seo/routes.json";
const cfg = JSON.parse(fs.readFileSync(f, "utf8"));
const site = "https://www.almethaliadv.com";

cfg.site = site;
cfg.lang = "ar"; cfg.dir = "rtl"; cfg.locale = "ar_SA";
cfg.siteName = "المثالي للدعاية والإعلان";
cfg.ogImage = "https://nmolabs-cdn.b-cdn.net/almithali-assets/01-brand/01-logos/d%20without%20n.png";
cfg.robots = "default";
cfg.jsonLdGlobal = [];
cfg.fallbackStyle = "max-width:1100px;margin:0 auto;padding:24px;line-height:1.9";

const read = (p) => fs.readFileSync(p, "utf8");
const unq = (s) => s.replace(/\\n/g, " ").replace(/\\"/g, '"');

// FAQ — every Q&A is rendered in the homepage FAQ accordion (src/components/sections/FAQ.tsx).
const faqs = [...read("src/config/faq.ts").matchAll(/question:\s*"((?:[^"\\]|\\.)*)"[\s\S]*?answer:\s*"((?:[^"\\]|\\.)*)"/g)]
  .map((m) => ({ q: unq(m[1]), a: unq(m[2]) }));

// Service categories (enabled ones are rendered in the Services section).
const services = [...read("src/config/services.ts").matchAll(/arTitle:\s*"([^"]+)"[\s\S]*?arDesc:\s*"([^"]+)"[\s\S]*?enabled:\s*(true|false)/g)]
  .filter((m) => m[3] === "true").map((m) => ({ t: m[1], d: m[2] }));

const home = cfg.routes.find((r) => r.path === "/");
if (home) {
  home.html = home.html.replace(/<section id="faq-more">[\s\S]*?<\/section>/, "");
  home.priority = 1.0; home.changefreq = "weekly";
  const ld = [];
  if (faqs.length) {
    ld.push({ "@context": "https://schema.org", "@type": "FAQPage", "@id": `${site}/#faq`, mainEntity: faqs.map((x) => ({ "@type": "Question", name: x.q, acceptedAnswer: { "@type": "Answer", text: x.a } })) });
    const missing = faqs.filter((x) => !home.html.includes(x.a.slice(0, 30)));
    // The accordion shows 4 questions and reveals the rest with "show more"; make sure every
    // visible-on-click Q&A is in the static copy too (same wording as src/config/faq.ts).
    if (missing.length) home.html += `<section id="faq-more"><h2>المزيد من الأسئلة الشائعة</h2>${missing.map((x) => `<h3>${x.q}</h3><p>${x.a}</p>`).join("")}</section>`;
  }
  home.jsonLd = ld;
}

cfg.llms = `# المثالي للدعاية والإعلان (Al-Mithali Advertising)

> المثالي للدعاية والإعلان مؤسسة متخصصة في حلول الدعاية والإعلان والطباعة في الرياض، المملكة العربية السعودية: اللوحات الإعلانية، الطباعة الرقمية، تجهيز المعارض والأكشاك، الفعاليات والمؤتمرات، الاستاندات والهدايا الدعائية.

- الموقع: ${site}/
- العنوان: شارع الفرزدق، الملز، الرياض 12629
- الهاتف / واتساب: +966509020257
- البريد: Info@almethaliadv.com
- إنستغرام: https://www.instagram.com/al_methali.adv/
- تيك توك: https://www.tiktok.com/@almethali1
- ثريدز: https://www.threads.com/@al_methali.adv
- إكس: https://x.com/almethaliadv

## الخدمات
${services.map((s) => `- ${s.t}: ${s.d}`).join("\n")}

## الأسئلة الشائعة
${faqs.map((x) => `- ${x.q}\n  ${x.a}`).join("\n")}
`;

fs.writeFileSync(f, JSON.stringify(cfg, null, 2) + "\n");
console.log(`[enrich] ${cfg.routes.length} route(s), ${faqs.length} FAQs, ${services.length} services`);
