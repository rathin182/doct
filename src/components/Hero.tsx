import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance Animation
      const tl = gsap.timeline({ defaults: { ease: 'power4.out', duration: 1.5 } });
      
      tl.from(titleRef.current, {
        y: 100,
        opacity: 0,
        skewY: 7,
      }, 0.2)
      .from(subtitleRef.current, {
        y: 50,
        opacity: 0,
      }, 0.5)
      .from(ctaRef.current, {
        y: 30,
        opacity: 0,
      }, 0.8);

      // Scroll Animation
      gsap.to(containerRef.current, {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
        backgroundColor: '#0F172A',
        color: '#F8FAFC',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center px-6 pt-20 overflow-hidden bg-brand-cream"
    >
      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 -left-20 w-80 h-80 bg-brand-sage/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-brand-navy/5 rounded-full blur-3xl" />

      <div className="max-w-5xl mx-auto text-center z-10">
        <div className="inline-flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full bg-brand-navy/5 border border-brand-navy/10">
          <Star className="w-4 h-4 text-brand-navy fill-brand-navy" />
          <span className="text-xs font-bold uppercase tracking-wider text-brand-navy">
            Traditional Wisdom • Modern Diagnostics
          </span>
        </div>

        <h1 
          ref={titleRef}
          className="text-6xl md:text-8xl lg:text-9xl font-bold leading-[0.9] tracking-tight mb-8"
        >
          Reclaim Your <br />
          <span className="text-brand-navy italic">Vitality.</span>
        </h1>

        <p 
          ref={subtitleRef}
          className="text-lg md:text-xl text-brand-navy/70 max-w-2xl mx-auto mb-10 leading-relaxed font-sans"
        >
          Dr. Md Firdous Alam (B.U.M.S) combines centuries-old Unani medicine with 
          precision diagnostics at the heart of Kolkata.
        </p>

        <div ref={ctaRef} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/contact"
            className="group bg-brand-navy text-brand-cream px-8 py-4 rounded-full font-bold flex items-center gap-3 transition-all hover:scale-105 active:scale-95"
          >
            Schedule Consultation
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            to="/services"
            className="px-8 py-4 rounded-full font-bold text-brand-navy hover:bg-brand-sage transition-all"
          >
            Explore Treatments
          </Link>
        </div>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-brand-navy/10 pt-10">
          {[
            { label: 'Success Rate', value: '98%' },
            { label: 'Patient Rating', value: '4.9/5' },
            { label: 'Experience', value: '15+ Yrs' },
            { label: 'Treatments', value: '50+' },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-3xl font-serif font-bold mb-1">{stat.value}</div>
              <div className="text-[10px] uppercase tracking-widest text-brand-navy/50">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
