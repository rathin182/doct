import { Helmet } from 'react-helmet-async';
import { Shield, Award, Users, Stethoscope, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <>
      <Helmet>
        <title>About Dr. Md Firdous Alam | Alam Clinic Taltala</title>
        <meta name="description" content="Learn about Dr. Alam's vision for Unani medicine. B.U.M.S graduate with decades of experience in clinical hijama and herbal healing." />
      </Helmet>

      {/* Hero Header */}
      <section className="pt-40 pb-20 px-6 bg-brand-navy text-brand-cream relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-sage/5 -skew-x-12 translate-x-1/4" />
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[10px] uppercase tracking-[0.4em] font-bold text-brand-sage mb-6 block"
          >
            The Practitioner
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl font-bold leading-none mb-8 tracking-tight"
          >
            Legacy of <br /> <span className="text-brand-sage font-normal italic">Healing.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl md:text-2xl text-brand-cream/70 max-w-2xl leading-relaxed"
          >
            Dr. Md Firdous Alam (B.U.M.S) has dedicated his life to bridging the gap 
            between ancestral Arabian medical wisdom and contemporary diagnostic precision.
          </motion.p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 px-6 bg-brand-cream">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold font-serif">A Vision for Holistic Restoration</h2>
            <div className="space-y-6 text-brand-navy/70 leading-relaxed text-lg">
              <p>
                Founded in the historic district of Taltala, Alam Clinic was born out of a 
                necessity to provide high-quality, side-effect-free treatments to the local 
                community. Dr. Alam's practice isn't just a clinic; it's a sanctuary for 
                those seeking answers that traditional allopathy often overlooks.
              </p>
              <p>
                With a Bachelor of Unani Medicine and Surgery (B.U.M.S) degree, Dr. Alam 
                specializes in the analysis of the four humors (Akhlat) to determine systemic 
                imbalances. His clinic at Raza Tower has become a beacon for patients 
                suffering from chronic ailments, ranging from metabolic disorders to 
                neurological stress.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-8 pt-8">
              <div className="flex flex-col gap-2">
                <div className="w-12 h-12 bg-brand-navy rounded-2xl flex items-center justify-center">
                  <Award className="text-brand-sage w-6 h-6" />
                </div>
                <h4 className="font-bold text-sm uppercase tracking-widest mt-2">Certified Excellence</h4>
                <p className="text-xs text-brand-navy/50">W.B. Unani Medical Council Registered Practitioner.</p>
              </div>
              <div className="flex flex-col gap-2">
                <div className="w-12 h-12 bg-brand-navy rounded-2xl flex items-center justify-center">
                  <Shield className="text-brand-sage w-6 h-6" />
                </div>
                <h4 className="font-bold text-sm uppercase tracking-widest mt-2">Trusted Care</h4>
                <p className="text-xs text-brand-navy/50">Over 10,000 successful case closures in Taltala.</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl skew-y-2">
              <img 
                src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2080&auto=format&fit=crop" 
                alt="Medical Practitioner"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Overlay badge */}
            <div className="absolute -bottom-8 -right-8 bg-brand-navy text-brand-cream p-8 rounded-[2rem] max-w-xs">
              <p className="italic text-sm font-serif">
                "Our medicine comes from the earth, but our healing comes from within."
              </p>
              <div className="mt-4 text-xs font-bold uppercase tracking-widest text-brand-sage">
                — Dr. Md Firdous Alam
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 px-6 bg-brand-navy text-brand-cream">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-6xl font-bold mb-6">The Three Pillars</h2>
            <div className="w-20 h-1 bg-brand-sage mx-auto" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                title: "Mizaj Analysis",
                desc: "We analyze your unique temperament to provide treatments that resonate with your biological makeup.",
                Icon: Stethoscope
              },
              {
                title: "Humoral Balance",
                desc: "Focusing on the restoration of blood, phlegm, yellow bile, and black bile for systemic harmony.",
                Icon: FlaskIcon
              },
              {
                title: "Patient Advocacy",
                desc: "Empowering you with the knowledge to maintain your own health through lifestyle modification.",
                Icon: Users
              }
            ].map((value, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-10 rounded-[2.5rem] bg-white/5 border border-white/10 hover:border-brand-sage/40 transition-all text-center group"
              >
                <div className="w-16 h-16 bg-brand-sage/10 rounded-full flex items-center justify-center mx-auto mb-8 group-hover:bg-brand-sage group-hover:scale-110 transition-all">
                  <value.Icon className="w-8 h-8 text-brand-sage group-hover:text-brand-navy transition-all" />
                </div>
                <h3 className="text-2xl font-serif font-bold mb-4">{value.title}</h3>
                <p className="text-brand-cream/60 leading-relaxed text-sm">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 bg-brand-sage text-brand-navy text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-bold mb-8">Ready to experience <br /> a new path to health?</h2>
          <Link 
            to="/contact"
            className="inline-flex items-center gap-4 bg-brand-navy text-brand-cream px-10 py-5 rounded-full font-bold text-lg hover:scale-105 transition-all shadow-xl"
          >
            Start Your Consultation
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  );
}

function FlaskIcon({ className }: { className?: string }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M10 2v8L4.72 20.55a1 1 0 0 0 .9 1.45h12.76a1 1 0 0 0 .9-1.45L14 10V2" />
      <path d="M8.5 2h7" />
      <path d="M7 16h10" />
    </svg>
  );
}
