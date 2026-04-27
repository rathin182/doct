import { Helmet } from 'react-helmet-async';
import Hero from '@/src/components/Hero';
import ServiceCard from '@/src/components/ServiceCard';
import AppointmentForm from '@/src/components/AppointmentForm';
import { Pill as PillIcon, Heart, UserPlus, FlaskConical, MapPin, Phone, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

const homeServices = [
  {
    title: "Unani Medicine",
    description: "Holistic herbal treatments balancing the four humors based on ancient Greco-Arabic traditions.",
    Icon: PillIcon,
    href: "/services/unani",
  },
  {
    title: "Hijama Therapy",
    description: "Certified clinical cupping therapy for detoxification, pain management, and circulation.",
    Icon: Heart,
    href: "/services/hijama",
  },
  {
    title: "Chronic Management",
    description: "Specialized care for Diabetes, Hypertension, and Gastrointestinal disorders through natural means.",
    Icon: FlaskConical,
    href: "/services/chronic",
  },
  {
    title: "Wellness & Diet",
    description: "Individualized lifestyle regimens and dietary plans rooted in Mizaj (temperament) analysis.",
    Icon: UserPlus,
    href: "/services/diet",
  }
];

export default function Home() {
  return (
    <>
      <Helmet>
        <title>Dr. Md Firdous Alam | Premier Unani Clinic Taltala Kolkata</title>
        <meta name="description" content="Visit Dr. Md Firdous Alam (B.U.M.S) at Alam Clinic, Raza Tower. Top-rated Unani medicine, Hijama therapy, and holistic healing in Taltala, Kolkata." />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Physician",
            "name": "Dr. Md Firdous Alam",
            "image": "https://alamclinic.com/doctor.jpg",
            "medicalSpecialty": "Unani Medicine",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Raza Tower, Taltala",
              "addressLocality": "Kolkata",
              "addressRegion": "WB",
              "postalCode": "700014",
              "addressCountry": "IN"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": "22.5601",
              "longitude": "88.3639"
            },
            "url": "https://alamclinic.com",
            "telephone": "+91-9000000000",
            "openingHoursSpecification": [
              {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
                "opens": "10:00",
                "closes": "20:00"
              }
            ],
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.9",
              "reviewCount": "250"
            }
          })}
        </script>
      </Helmet>

      <Hero />

      {/* Trust Bar */}
      <section className="bg-brand-navy py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-700">
           <span className="text-brand-cream font-serif text-xl">W.B. Unani Medical Council</span>
           <span className="text-brand-cream font-serif text-xl">AYUSH Certified</span>
           <span className="text-brand-cream font-serif text-xl">Hijama Specialists Assoc.</span>
           <span className="text-brand-cream font-serif text-xl">Kolkata Health Trust</span>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 px-6 bg-brand-cream">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-xl">
              <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-navy/40 mb-4 block">Our Specialties</span>
              <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
                Authentic Healing for the <span className="italic font-normal">Modern Soul.</span>
              </h2>
            </div>
            <Link 
              to="/services"
              className="group flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-brand-navy"
            >
              View Archive
              <div className="w-10 h-10 border border-brand-navy/10 rounded-full flex items-center justify-center group-hover:bg-brand-navy group-hover:text-brand-cream transition-all">
                <ArrowRightIcon className="w-4 h-4" />
              </div>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {homeServices.map((service, i) => (
              <ServiceCard key={service.title} {...service} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* About Teaser */}
      <section className="py-24 px-6 bg-brand-navy text-brand-cream overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-sage/5 skew-x-12 translate-x-1/2" />
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative group">
            <div className="aspect-[4/5] overflow-hidden rounded-[3rem] border border-brand-sage/20">
              <img 
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2070&auto=format&fit=crop" 
                alt="Clinic Interior"
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 scale-110 group-hover:scale-100"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-brand-sage p-10 rounded-[2rem] text-brand-navy">
              <div className="text-4xl font-serif font-bold mb-1">B.U.M.S</div>
              <div className="text-xs uppercase tracking-widest font-bold">Credentialed Expert</div>
            </div>
          </div>

          <div>
            <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-sage mb-4 block">The Philosophy</span>
            <h2 className="text-4xl md:text-6xl font-bold mb-8 leading-tight">
              Bridging Ancient <br /> Traditions with <br /> <span className="text-brand-sage">Medical Science.</span>
            </h2>
            <p className="text-brand-cream/70 text-lg mb-10 leading-relaxed max-w-lg">
              Dr. Alam's approach is rooted in the belief that true health is the balance 
              of body, mind, and spirit. We don't just treat symptoms; we identify the 
              root cause through comprehensive pulse diagnosis (Nabz) and modern lab reports.
            </p>
            <Link 
              to="/about"
              className="inline-flex items-center gap-4 group"
            >
              <span className="text-sm font-bold uppercase tracking-widest">Discover our history</span>
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-brand-sage group-hover:text-brand-navy transition-all">
                <ArrowRightIcon className="w-5 h-5" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section id="book" className="py-32 px-6 bg-brand-cream">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-5">
            <h2 className="text-4xl md:text-6xl font-bold mb-10 tracking-tight">
              Start Your <br /> Journey to <br /> <span className="italic font-normal">Holistic Health.</span>
            </h2>
            
            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-brand-navy/5 rounded-2xl">
                  <MapPin className="w-6 h-6 text-brand-navy" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Location</h4>
                  <p className="text-brand-navy/60 text-sm">Raza Tower, 2nd Floor, Taltala Bazar, Kolkata 700014</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-brand-navy/5 rounded-2xl">
                  <Clock className="w-6 h-6 text-brand-navy" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Clinical Hours</h4>
                  <p className="text-brand-navy/60 text-sm">Mon - Sat: 11:00 AM - 08:30 PM</p>
                  <p className="text-brand-navy/60 text-sm italic">Emergency appointments available on Sunday</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 bg-brand-navy/5 rounded-2xl">
                  <Phone className="w-6 h-6 text-brand-navy" />
                </div>
                <div>
                  <h4 className="font-bold mb-1">Direct Line</h4>
                  <p className="text-brand-navy/60 text-sm">+91 90000 00000</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <AppointmentForm />
          </div>
        </div>
      </section>
    </>
  );
}

function ArrowRightIcon({ className }: { className?: string }) {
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
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}
