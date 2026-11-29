import SocialLinks from '../ui/SocialLinks';
import React, { useState } from 'react';
import { Globe2, Phone, Mail, MapPin, ChevronDown } from 'lucide-react';
import { contactConfig } from '../../config/contact';
import { servicesConfig } from '../../config/services';
import { useLanguage } from '../../context/LanguageContext';

import { images } from '../../config/images';

const SocialIconWrapper = ({ children, href }: { children: React.ReactNode, href: string }) => (
  <a aria-label="WhatsApp" href={href} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-brand-teal-deep/30 rounded-xl flex items-center justify-center hover:scale-110 transition-transform shadow-sm hover:shadow-md text-white hover:bg-brand-teal-deep/60 border border-brand-teal-deep/50">
    {children}
  </a>
);

// Helper for Mobile Accordion
const FooterAccordion = ({ title, children, isOpen, onToggle }: { title: string, children: React.ReactNode, isOpen: boolean, onToggle: () => void }) => {
  return (
    <div className="border-b border-brand-teal-deep/50 md:border-none md:pb-0 pb-3">
      <button 
        onClick={onToggle} 
        className="w-full flex items-center justify-between md:cursor-default py-3 md:py-0 text-start focus:outline-none"
      >
        <h4 className="text-white font-bold text-lg">{title}</h4>
        <ChevronDown className={`w-5 h-5 text-white/50 md:hidden transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      <div className={`overflow-hidden transition-all duration-300 ease-in-out md:max-h-none md:opacity-100 ${isOpen ? 'max-h-96 opacity-100 mt-2' : 'max-h-0 opacity-0 md:mt-4'}`}>
        {children}
      </div>
    </div>
  );
};

export default function Footer() {
  const [theme, setTheme] = useState(document.documentElement.getAttribute('data-theme') || 'light');
  
  React.useEffect(() => {
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === 'data-theme') {
          setTheme(document.documentElement.getAttribute('data-theme') || 'light');
        }
      });
    });
    observer.observe(document.documentElement, { attributes: true });
    return () => observer.disconnect();
  }, []);

  const [openAccordion, setOpenAccordion] = useState<string | null>('contact');
  const { language, t } = useLanguage();
  const isRtl = language === 'ar';

  const toggleAccordion = (id: string) => {
    setOpenAccordion(prev => prev === id ? null : id);
  };

  return (
    <footer id="contact" className="relative z-10 text-white/80 bg-corporate-navy border-t border-brand-teal-deep">
      <div className="absolute inset-0 bg-corporate-navy/90 backdrop-blur-lg z-0"></div>
      <div className="pt-16 pb-10 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 md:gap-12 mb-16">
          
            {/* Brand Col */}
            <div className="lg:col-span-4 md:col-span-2">
              <div className="mb-6 flex items-center justify-start">
                <a href="/#hero" className="inline-block transition-opacity hover:opacity-80">
                  {images.brand.logoFooter ? (
                   <img src={images.brand.logoFooter} alt={contactConfig.tradeNameAr} className="w-[180px] md:w-[220px] h-auto object-contain" />
                ) : (
                     <div className="flex items-center gap-2">
                       <div className="w-10 h-10 bg-brand-teal-deep/30 border border-brand-teal-deep/50 rounded-lg flex items-center justify-center font-display font-bold text-xl text-white shadow-sm">
                         {isRtl ? "م" : "M"}
                       </div>
                       <span className="text-2xl font-display font-bold text-white">
                         {isRtl ? contactConfig.tradeNameAr : contactConfig.tradeNameEn}
                       </span>
                     </div>
                  )}
                </a>
              </div>
              <p className="text-sm leading-relaxed mb-6 text-white/80">
                {isRtl ? contactConfig.description : contactConfig.descriptionEn || "Integrated advertising solutions."}
              </p>
              
              {/* Social Icons */}
              <div className="flex flex-wrap gap-3 mt-6">
                <SocialLinks />
                <SocialIconWrapper href={`https://wa.me/${contactConfig.whatsappNumber}`}>
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="22" height="22">
                    <path fill="currentColor" d="M12.012 2c5.506 0 9.99 4.475 9.99 9.972 0 2.753-1.121 5.342-3.064 7.288A9.92 9.92 0 0111.996 22c-1.745 0-3.46-.453-5.01-1.312L2 22l1.34-4.885A9.878 9.878 0 012.02 11.972c0-5.497 4.484-9.972 9.992-9.972zm0 1.66c-4.593 0-8.332 3.731-8.332 8.312 0 1.543.418 3.036 1.196 4.341l.24.404-.793 2.894 2.964-.777.394.234c1.28.761 2.775 1.163 4.316 1.163 4.594 0 8.332-3.73 8.332-8.312 0-2.22-.865-4.307-2.435-5.877-1.57-1.571-3.657-2.436-5.882-2.436v.054zm4.498 10.978c-.247-.123-1.46-.72-1.687-.803-.227-.083-.393-.123-.558.124-.165.247-.64 .802-.784.966-.145.164-.29.185-.536.061-.248-.123-1.043-.385-1.988-1.23-.736-.657-1.232-1.47-1.377-1.716-.144-.247-.015-.38.108-.503.111-.11.247-.287.371-.432.124-.144.165-.246.248-.411.082-.164.041-.308-.02-.431-.062-.123-.557-1.346-.763-1.84-.2-.482-.403-.418-.557-.425-.145-.008-.31-.01-.475-.01-.165 0-.433.061-.66.308-.227.246-.867.846-.867 2.062 0 1.216.888 2.392 1.011 2.556.124.164 1.745 2.664 4.225 3.735.59.255 1.05.408 1.408.523.593.188 1.134.162 1.56.098.476-.071 1.46-.597 1.666-1.173.206-.576.206-1.07.145-1.173-.062-.103-.227-.164-.474-.287z"/>
                  </svg>
                </SocialIconWrapper>
              </div>
            </div>

            {/* Quick Links Col */}
            <div className="lg:col-span-2">
              <FooterAccordion 
                title={t.footer.quickLinks}
                isOpen={openAccordion === 'links'}
                onToggle={() => toggleAccordion('links')}
              >
                <ul className="space-y-3 pt-2 md:pt-0">
                  <li><a href="#about" className="hover:text-brand-cyan transition-colors text-sm">{t.nav.about}</a></li>
                  <li><a href="#services" className="hover:text-brand-cyan transition-colors text-sm">{t.nav.services}</a></li>
                  <li><a href="#services" className="hover:text-brand-cyan transition-colors text-sm">{t.nav.portfolio}</a></li>
                  <li><a href="#quote" className="hover:text-brand-cyan transition-colors text-sm">{t.nav.quote}</a></li>
                  <li><a href="#/catalog" className="hover:text-brand-cyan transition-colors text-sm">{isRtl ? 'كتالوج المثالي' : 'Catalog'}</a></li>
                </ul>
              </FooterAccordion>
            </div>

            {/* Services Col */}
            <div className="lg:col-span-2">
              <FooterAccordion 
                title={t.footer.mainServices}
                isOpen={openAccordion === 'services'}
                onToggle={() => toggleAccordion('services')}
              >
                <ul className="space-y-3 pt-2 md:pt-0">
                  {servicesConfig.categories.filter(c => c.enabled).sort((a, b) => a.order - b.order).map((cat, idx) => (
                    <li key={idx}>
                      <a href={`#service-${cat.id}`} className="hover:text-brand-cyan transition-colors text-sm block">
                        {isRtl ? cat.arTitle : cat.enTitle}
                      </a>
                    </li>
                  ))}
                </ul>
              </FooterAccordion>
            </div>

            {/* Policies Col */}
            <div className="lg:col-span-2">
              <FooterAccordion 
                title={t.footer.policies}
                isOpen={openAccordion === 'policies'}
                onToggle={() => toggleAccordion('policies')}
              >
                <ul className="space-y-3 pt-2 md:pt-0">
                  <li><a href="#/policies/privacy" className="hover:text-brand-cyan transition-colors text-sm">{t.footer.privacy}</a></li>
                  <li><a href="#/policies/terms" className="hover:text-brand-cyan transition-colors text-sm">{t.footer.terms}</a></li>
                  <li><a href="#/policies/usage" className="hover:text-brand-cyan transition-colors text-sm">{t.footer.usage}</a></li>
                  <li><a href="#/policies/warranty" className="hover:text-brand-cyan transition-colors text-sm">{t.footer.warranty}</a></li>
                </ul>
              </FooterAccordion>
            </div>

            {/* Contact Col */}
            <div id="footer-contact" className="lg:col-span-2">
              <FooterAccordion 
                title={t.footer.contact} 
                isOpen={openAccordion === 'contact'}
                onToggle={() => toggleAccordion('contact')}
              >
                <ul className="space-y-4 pt-2 md:pt-0">
                  <li className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-brand-teal-soft shrink-0 mt-0.5" />
                    <span className="text-sm leading-relaxed text-white/80">
                      {isRtl ? contactConfig.address : contactConfig.addressEn || contactConfig.address}<br/>
                      {isRtl ? contactConfig.city : contactConfig.cityEn || contactConfig.city}
                    </span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-brand-teal-soft shrink-0" />
                    <a href={`tel:${contactConfig.phone}`} className="text-sm text-white/80 hover:text-brand-cyan" dir="ltr">{contactConfig.phone}</a>
                  </li>
                  <li className="flex items-center gap-3" style={{ marginBottom: '10px', marginRight: '-29px', marginLeft: '0px', marginTop: '-1px', paddingBottom: '2px', paddingRight: '0px', paddingLeft: '-2px', fontSize: '13px', lineHeight: '23px' }}>
                    <Mail className="w-5 h-5 text-brand-teal-soft shrink-0" />
                    <a href={`mailto:${contactConfig.email}`} className="text-[13px] text-white/80 hover:text-brand-cyan">{contactConfig.email}</a>
                  </li>
                  <li className="pt-2">
                    <a 
                      href={`https://wa.me/${contactConfig.whatsappNumber}?text=${encodeURIComponent(isRtl ? contactConfig.whatsappMessages.ar : contactConfig.whatsappMessages.en)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent-deep transition-colors text-sm font-bold"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18">
                        <path fill="currentColor" d="M12.012 2c5.506 0 9.99 4.475 9.99 9.972 0 2.753-1.121 5.342-3.064 7.288A9.92 9.92 0 0111.996 22c-1.745 0-3.46-.453-5.01-1.312L2 22l1.34-4.885A9.878 9.878 0 012.02 11.972c0-5.497 4.484-9.972 9.992-9.972zm0 1.66c-4.593 0-8.332 3.731-8.332 8.312 0 1.543.418 3.036 1.196 4.341l.24.404-.793 2.894 2.964-.777.394.234c1.28.761 2.775 1.163 4.316 1.163 4.594 0 8.332-3.73 8.332-8.312 0-2.22-.865-4.307-2.435-5.877-1.57-1.571-3.657-2.436-5.882-2.436v.054zm4.498 10.978c-.247-.123-1.46-.72-1.687-.803-.227-.083-.393-.123-.558.124-.165.247-.64 .802-.784.966-.145.164-.29.185-.536.061-.248-.123-1.043-.385-1.988-1.23-.736-.657-1.232-1.47-1.377-1.716-.144-.247-.015-.38.108-.503.111-.11.247-.287.371-.432.124-.144.165-.246.248-.411.082-.164.041-.308-.02-.431-.062-.123-.557-1.346-.763-1.84-.2-.482-.403-.418-.557-.425-.145-.008-.31-.01-.475-.01-.165 0-.433.061-.66.308-.227.246-.867.846-.867 2.062 0 1.216.888 2.392 1.011 2.556.124.164 1.745 2.664 4.225 3.735.59.255 1.05.408 1.408.523.593.188 1.134.162 1.56.098.476-.071 1.46-.597 1.666-1.173.206-.576.206-1.07.145-1.173-.062-.103-.227-.164-.474-.287z"/>
                      </svg>
                      {isRtl ? 'تواصل معنا عبر واتساب' : 'Contact Us on WhatsApp'}
                    </a>
                  </li>
                </ul>
              </FooterAccordion>
            </div>
          </div>

          <div className="border-t border-brand-teal-deep/50 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-start">
              <p className="text-sm text-white/50">{t.footer.rights} &copy; {new Date().getFullYear()} {isRtl ? contactConfig.tradeNameAr : contactConfig.tradeNameEn}.</p>
            </div>
            
            <div className="flex gap-4 items-center">
               <a 
                 href="https://nmolabs.com" 
                 target="_blank" 
                 rel="noopener noreferrer" 
                 className="text-xs text-white/40 hover:text-brand-cyan/60 transition-colors flex items-center gap-1"
               >
                 {t.footer.madeWith} <span className="text-brand-teal-soft">❤</span> NmoLabs
               </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
