import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Loader2, Send } from 'lucide-react';

const formSchema = z.object({
  name: z.string().min(2, 'Name is too short'),
  email: z.string().email('Invalid email'),
  phone: z.string().min(10, 'Invalid phone number'),
  service: z.string().min(1, 'Please select a service'),
  message: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

export default function AppointmentForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    console.log('Submission:', data);
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  return (
    <div className="bg-white rounded-[2.5rem] p-8 md:p-12 border border-brand-navy/5 shadow-2xl shadow-brand-navy/5">
      <AnimatePresence mode="wait">
        {!isSuccess ? (
          <motion.form 
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-brand-navy/50 px-1">Full Name</label>
                <input
                  {...register('name')}
                  placeholder="Dr. John Doe"
                  className="w-full bg-brand-cream/50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-sage transition-all placeholder:text-brand-navy/20"
                />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-brand-navy/50 px-1">Email Address</label>
                <input
                  {...register('email')}
                  type="email"
                  placeholder="john@example.com"
                  className="w-full bg-brand-cream/50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-sage transition-all placeholder:text-brand-navy/20"
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-brand-navy/50 px-1">Phone Number</label>
                <input
                  {...register('phone')}
                  type="tel"
                  placeholder="+91 98300 00000"
                  className="w-full bg-brand-cream/50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-sage transition-all placeholder:text-brand-navy/20"
                />
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-brand-navy/50 px-1">Preferred Treatment</label>
                <select
                  {...register('service')}
                  className="w-full bg-brand-cream/50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-sage transition-all"
                >
                  <option value="">Select Service</option>
                  <option value="unani">Unani Consultation</option>
                  <option value="hijama">Hijama/Cupping Therapy</option>
                  <option value="chronic">Chronic Disease MGMT</option>
                  <option value="diet">Diet & Lifestyle</option>
                </select>
                {errors.service && <p className="text-red-500 text-xs mt-1">{errors.service.message}</p>}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest font-bold text-brand-navy/50 px-1">How can we help?</label>
              <textarea
                {...register('message')}
                rows={4}
                placeholder="Describe your symptoms or health goals..."
                className="w-full bg-brand-cream/50 border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-sage transition-all placeholder:text-brand-navy/20"
              />
            </div>

            <button
              disabled={isSubmitting}
              className="w-full group bg-brand-navy text-brand-cream py-5 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-70"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Processing...
                </>
              ) : (
                <>
                  Book Appointment Now
                  <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </>
              )}
            </button>
          </motion.form>
        ) : (
          <motion.div 
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <div className="w-20 h-20 bg-brand-sage rounded-full flex items-center justify-center mb-6">
              <CheckCircle2 className="w-10 h-10 text-brand-navy" />
            </div>
            <h3 className="text-3xl font-serif font-bold mb-2">Request Received.</h3>
            <p className="text-brand-navy/60 max-w-sm">
              Dr. Alam's team will contact you within 24 hours to confirm your slot at Raza Tower.
            </p>
            <button 
              onClick={() => setIsSuccess(false)}
              className="mt-8 text-sm font-bold uppercase tracking-widest text-brand-navy border-b border-brand-navy/20 pb-1"
            >
              Send another request
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
