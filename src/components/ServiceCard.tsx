import { motion } from 'motion/react';
import { LucideIcon, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/src/lib/utils';

interface ServiceCardProps {
  title: string;
  description: string;
  Icon: LucideIcon;
  href: string;
  className?: string;
  index: number;
}

export default function ServiceCard({ title, description, Icon, href, className, index }: ServiceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.8, ease: [0.215, 0.61, 0.355, 1] }}
      className={cn(
        "group relative overflow-hidden rounded-3xl bg-white p-8 border border-brand-navy/5 hover:border-brand-sage transition-all",
        className
      )}
    >
      <div className="absolute top-0 right-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity">
        <ArrowUpRight className="w-6 h-6 text-brand-navy" />
      </div>

      <div className="mb-6 w-12 h-12 bg-brand-sage/20 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110 group-hover:rotate-3">
        <Icon className="w-6 h-6 text-brand-navy" />
      </div>

      <h3 className="text-2xl font-serif font-bold mb-3 tracking-tight group-hover:text-brand-navy/80 transition-colors">
        {title}
      </h3>
      <p className="text-brand-navy/60 text-sm leading-relaxed mb-6">
        {description}
      </p>

      <Link 
        to={href}
        className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-brand-navy border-b border-brand-navy/20 pb-1 hover:border-brand-sage transition-all"
      >
        Learn More
      </Link>

      {/* Subtle hover background decoration */}
      <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-brand-sage ring-8 ring-brand-sage/10 rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity" />
    </motion.div>
  );
}
