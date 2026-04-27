import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Menu, X, Pill as PillIcon } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import Magnetic from '@/src/components/Magnetic';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 w-full z-50 transition-all duration-300 px-6 py-4',
        scrolled ? 'bg-white/80 backdrop-blur-md py-3 border-b border-brand-navy/5 shadow-sm' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-brand-navy rounded-full flex items-center justify-center transition-transform group-hover:scale-110">
            <PillIcon className="text-brand-sage w-6 h-6" />
          </div>
          <div className="flex flex-col">
            <span className={cn("font-serif text-xl font-bold leading-none transition-colors", isOpen ? "text-brand-cream" : "text-brand-navy")}>
              Alam Clinic
            </span>
            <span className={cn("text-[10px] uppercase tracking-widest transition-colors", isOpen ? "text-brand-sage" : "text-brand-navy/60")}>
              Dr. Firdous Alam
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.href;
            return (
              <Magnetic key={link.href} strength={0.2}>
                <Link
                  to={link.href}
                  className={cn(
                    'text-sm font-bold tracking-wide transition-all relative py-1 overflow-hidden group',
                    isActive ? 'text-brand-navy' : 'text-brand-navy/60 hover:text-brand-navy'
                  )}
                >
                  {link.name}
                  <span className={cn(
                    "absolute bottom-0 left-0 w-full h-[2px] bg-brand-sage transition-transform duration-300 origin-left",
                    isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  )} />
                </Link>
              </Magnetic>
            );
          })}
          <Magnetic strength={0.2}>
            <Link
              to="/contact"
              className="bg-brand-navy text-brand-sage px-6 py-2.5 rounded-full text-sm font-bold flex items-center gap-2 hover:bg-brand-navy/90 transition-all shadow-lg shadow-brand-navy/10"
            >
              <Phone className="w-4 h-4" />
              Book Now
            </Link>
          </Magnetic>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden z-50 p-2"
        >
          {isOpen ? (
            <X className="w-6 h-6 text-brand-cream" />
          ) : (
            <Menu className="w-6 h-6 text-brand-navy" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-brand-navy z-40 flex flex-col items-center justify-center gap-8"
          >
            {navLinks.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <Link
                  to={link.href}
                  className="font-serif text-4xl text-brand-cream hover:text-brand-sage transition-colors"
                >
                  {link.name}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Link
                to="/contact"
                className="mt-8 bg-brand-sage text-brand-navy px-8 py-3 rounded-full text-xl font-bold"
              >
                Book Appointment
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
