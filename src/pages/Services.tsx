import { Helmet } from 'react-helmet-async';
import { Pill as PillIcon, Heart, UserPlus, FlaskConical, Stethoscope, Droplet, Brain, Wind } from 'lucide-react';
import ServiceCard from '@/src/components/ServiceCard';
import { motion } from 'motion/react';

const allServices = [
  {
    title: "Unani Medicine",
    description: "Personalized herbal formulas targeting the root cause of ailments by balancing the body's humors.",
    Icon: PillIcon,
    href: "/services/unani",
    className: "md:col-span-2 lg:col-span-2"
  },
  {
    title: "Hijama (Cupping)",
    description: "Clinical wet and dry cupping for detoxification, immunity, and chronic pain management.",
    Icon: Droplet,
    href: "/services/hijama",
  },
  {
    title: "Mizaj Analysis",
    description: "In-depth temperament assessment to understand your unique physiological signature.",
    Icon: Brain,
    href: "/services/mizaj",
  },
  {
    title: "Chronic Care",
    description: "Specialized management for Diabetes (Ziabetus), BP, and Liver disorders.",
    Icon: FlaskConical,
    href: "/services/chronic",
    className: "lg:col-span-2"
  },
  {
    title: "Nabz Diagnosis",
    description: "Traditional pulse reading techniques to identify internal organ state and imbalances.",
    Icon: Stethoscope,
    href: "/services/nabz",
  },
  {
    title: "Respiratory Care",
    description: "Natural remedies for Asthma, Sinusitis, and persistent Bronchitis.",
    Icon: Wind,
    href: "/services/respiratory",
  },
  {
    title: "Wellness & Lifestyle",
    description: "Preventative regimens and seasonal detox (Musaffi-e-Dam) for long-term health.",
    Icon: UserPlus,
    href: "/services/wellness",
    className: "md:col-span-2"
  }
];

export default function Services() {
  return (
    <>
      <Helmet>
        <title>Treatment Archive | Unani & Hijama Services Kolkata</title>
        <meta name="description" content="Explore our complete archive of Unani medicine treatments, Hijama therapy, and chronic disease management at Alam Clinic." />
      </Helmet>

      <section className="pt-40 pb-24 px-6 bg-brand-cream">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-16 px-4">
            <motion.span 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-[10px] uppercase tracking-[0.4em] font-bold text-brand-navy/40 mb-6 block"
            >
              Treatment Archive
            </motion.span>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold font-serif mb-8 leading-[0.9] tracking-tight"
            >
              Exhaustive <span className="italic font-normal">Healing</span> <br /> Capabilities.
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-brand-navy/60 leading-relaxed"
            >
              From acute respiratory issues to long-term metabolic correction, we utilize 
              the full spectrum of Unani pharmacopoeia to facilitate your recovery.
            </motion.p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {allServices.map((service, i) => (
              <ServiceCard key={service.title} {...service} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Specialty Banner */}
      <section className="py-24 px-6 bg-brand-navy text-brand-cream text-center overflow-hidden">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex py-1 px-4 rounded-full border border-brand-sage/20 text-[10px] uppercase tracking-widest text-brand-sage mb-8">
            Expert Certification
          </div>
          <h2 className="text-3xl md:text-5xl font-bold font-serif mb-8 leading-snug">
            All treatments are performed or supervised directly by 
            <span className="text-brand-sage"> Dr. Md Firdous Alam</span> (B.U.M.S) 
            ensuring clinical safety and authentic results.
          </h2>
          <div className="w-16 h-1 px-1 bg-brand-sage/20 mx-auto" />
        </div>
      </section>
    </>
  );
}
