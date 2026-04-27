import { Link } from 'react-router-dom';
import { Pill as PillIcon, Facebook, Instagram, Twitter, Mail, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-brand-cream pt-24 pb-12 px-6 overflow-hidden relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-24 mb-20">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-8">
              <div className="w-10 h-10 bg-brand-sage rounded-full flex items-center justify-center">
                <PillIcon className="text-brand-navy w-6 h-6" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold leading-none">Alam Clinic</span>
                <span className="text-[10px] uppercase tracking-widest text-brand-sage">Dr. Md Firdous Alam</span>
              </div>
            </Link>
            <p className="text-brand-cream/50 max-w-sm mb-8 leading-relaxed">
              Pioneering Unani medicine and clinical hijama therapy in Kolkata. 
              Dr. Alam's mission is to empower health through traditional 
              wisdom and evidence-based herbal sciences.
            </p>
            <div className="flex items-center gap-4">
              {[Facebook, Instagram, Twitter, Mail].map((Icon, i) => (
                <a 
                  key={i} 
                  href="#" 
                  className="w-10 h-10 rounded-full border border-brand-cream/10 flex items-center justify-center hover:bg-brand-sage hover:text-brand-navy hover:border-brand-sage transition-all"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-8 uppercase tracking-widest text-xs text-brand-sage">Navigation</h4>
            <ul className="space-y-4">
              {['Home', 'About', 'Services', 'Contact', 'Privacy Policy'].map((item) => (
                <li key={item}>
                  <Link 
                    to={item === 'Home' ? '/' : `/${item.toLowerCase()}`}
                    className="text-brand-cream/60 hover:text-brand-sage transition-colors text-sm"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-8 uppercase tracking-widest text-xs text-brand-sage">Contact</h4>
            <ul className="space-y-6">
              <li className="flex gap-3 items-start">
                <MapPin className="w-5 h-5 text-brand-sage shrink-0" />
                <span className="text-sm text-brand-cream/60 leading-relaxed">
                  Raza Tower, 2nd Floor, <br />
                  Taltala Bazar, Kolkata, <br />
                  West Bengal 700014
                </span>
              </li>
              <li className="space-y-1">
                <div className="text-xs uppercase tracking-widest text-brand-cream/30">Emergency Booking</div>
                <div className="font-bold">+91 90000 00000</div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-brand-cream/5 pt-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-[10px] uppercase tracking-widest text-brand-cream/30">
            © {new Date().getFullYear()} Alam Clinic. All Rights Reserved. Reg. No. AYU/WB/1234.
          </div>
          <div className="flex items-center gap-8">
            <span className="text-[10px] uppercase tracking-widest text-brand-cream/30">Designed by AI Studio</span>
          </div>
        </div>
      </div>

      {/* Background large text decoration */}
      <div className="absolute -bottom-10 -right-20 opacity-[0.02] text-[15vw] font-serif font-bold pointer-events-none select-none">
        ALAM CLINIC
      </div>
    </footer>
  );
}
