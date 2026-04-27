import { Helmet } from 'react-helmet-async';
import { motion } from 'motion/react';
import AppointmentForm from '@/src/components/AppointmentForm';
import { MapPin, Phone, Clock, Mail } from 'lucide-react';

export default function Contact() {
  return (
    <>
      <Helmet>
        <title>Contact & Book | Alam Clinic Raza Tower Taltala</title>
        <meta name="description" content="Reach out to Alam Clinic at Raza Tower, Taltala. Book your Unani consultation or Hijama session. Clinic hours and directions provided." />
      </Helmet>

      <section className="pt-40 pb-20 px-6 bg-brand-cream border-b border-brand-navy/5">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="text-[10px] uppercase tracking-[0.4em] font-bold text-brand-navy/40 mb-6 block">Get in Touch</span>
            <h1 className="text-5xl md:text-8xl font-bold font-serif mb-8 tracking-tighter leading-none">
              Start Your <span className="italic font-normal">Transformation.</span>
            </h1>
            <p className="text-lg text-brand-navy/60 leading-relaxed">
              Experience the restorative power of Unani medicine. Our team is ready to 
              assist you in scheduling your visit to Raza Tower.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 px-6 bg-brand-cream">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          <div className="lg:col-span-4 space-y-12">
            <div>
              <h3 className="text-2xl font-serif font-bold mb-8">Clinical HeadQuarters</h3>
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center border border-brand-navy/5 shrink-0">
                    <MapPin className="text-brand-navy w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-sm uppercase tracking-widest text-brand-navy/40 mb-1">Address</h5>
                    <p className="text-brand-navy font-medium">Raza Tower, 2nd Floor, <br />Taltala Bazar, Kolkata, <br />West Bengal 700014</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center border border-brand-navy/5 shrink-0">
                    <Phone className="text-brand-navy w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-sm uppercase tracking-widest text-brand-navy/40 mb-1">Direct Line</h5>
                    <p className="text-brand-navy font-medium">+91 90000 00000</p>
                    <p className="text-xs text-brand-navy/40">Available 11 AM - 8 PM</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center border border-brand-navy/5 shrink-0">
                    <Clock className="text-brand-navy w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-sm uppercase tracking-widest text-brand-navy/40 mb-1">Timing</h5>
                    <p className="text-brand-navy font-medium">Monday — Saturday</p>
                    <p className="text-brand-navy font-medium">11:00 AM — 08:30 PM</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center border border-brand-navy/5 shrink-0">
                    <Mail className="text-brand-navy w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-sm uppercase tracking-widest text-brand-navy/40 mb-1">Email</h5>
                    <p className="text-brand-navy font-medium">care@alamclinic.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-brand-navy rounded-3xl p-8 text-brand-cream relative overflow-hidden group">
               <h4 className="text-xl font-serif font-bold mb-4 relative z-10">House Calls</h4>
               <p className="text-brand-cream/60 text-sm relative z-10 leading-relaxed mb-6">
                 Special arrangements can be made for elderly patients unable to visit 
                 the clinic. Please call for availability.
               </p>
               <div className="absolute top-0 right-0 w-32 h-32 bg-brand-sage/10 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-125 transition-transform" />
            </div>
          </div>

          <div className="lg:col-span-8">
            <AppointmentForm />
          </div>
        </div>
      </section>

      {/* Map Embed Section */}
      <section className="h-[500px] w-full bg-brand-navy/5 overflow-hidden">
        <iframe 
          title="Google Maps Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3684.212351234567!2d88.3639!3d22.5601!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a0276a6a6a6a6a6%3A0x1234567890abcdef!2sTaltala%2C%20Kolkata%2C%20West%20Bengal!5e0!3m2!1sen!2sin!4v1714200000000!5m2!1sen!2sin" 
          width="100%" 
          height="100%" 
          style={{ border: 0, filter: 'grayscale(1) contrast(1.2) invert(0.9) border-radius: 2rem' }} 
          allowFullScreen={true} 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </>
  );
}
