import { Calendar, Users, Briefcase, ArrowRight, Star, Clock, CheckCircle2, Heart } from 'lucide-react';
import { motion } from 'motion/react';
import { packages } from '../data/mockData';

export default function Packages({ onBook }: { onBook?: (item: any) => void }) {
  return (
    <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
        <div className="text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-4">Curated Travel Packages</h1>
          <p className="text-slate-500 max-w-xl">Save more with our bundled packages. We've optimized every detail for the best possible experience.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {packages.map((pkg, i) => (
          <motion.div
            key={pkg.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: (i % 6) * 0.05 }}
            className="group bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-xl shadow-slate-200/50 flex flex-col"
          >
            <div className="relative h-72">
              <img 
                src={pkg.image} 
                alt={pkg.destinationName} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
              <div className="absolute top-6 right-6">
                <button className="bg-white/20 backdrop-blur rounded-xl p-2 text-white hover:bg-white hover:text-red-500 transition-all border border-white/20">
                  <Heart size={16} />
                </button>
              </div>
              <div className="absolute top-6 left-6 flex gap-2">
                <div className="bg-white/90 backdrop-blur rounded-xl px-3 py-1.5 flex items-center gap-1.5 text-slate-800 text-xs font-bold">
                  <Clock size={14} className="text-primary-600" /> {pkg.duration}
                </div>
              </div>
              <div className="absolute bottom-6 left-6">
                <h3 className="text-2xl font-display font-bold text-white">{pkg.destinationName}</h3>
              </div>
            </div>

            <div className="p-8 flex flex-col flex-1">
              <div className="flex items-center justify-between mb-8 pb-6 border-b border-slate-50">
                <div className="flex flex-col">
                  <span className="text-[10px] text-slate-400 uppercase font-bold tracking-widest mb-1">Price per person</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-display font-bold text-slate-900">₹{pkg.cost}</span>
                  </div>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-primary-100 flex items-center justify-center text-primary-600 group-hover:bg-primary-600 group-hover:text-white transition-all">
                  <Briefcase size={24} />
                </div>
              </div>

              <div className="space-y-4 mb-10 flex-1">
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Highlights</p>
                {pkg.highlights.map((h) => (
                  <div key={h} className="flex items-center gap-3 text-slate-600">
                    <CheckCircle2 size={18} className="text-teal-500 shrink-0" />
                    <span className="text-sm font-medium">{h}</span>
                  </div>
                ))}
              </div>

              <button 
                className="w-full py-4 rounded-2xl border-2 border-slate-900 text-slate-900 font-bold hover:bg-slate-900 hover:text-white transition-all flex items-center justify-center gap-2 mt-auto active:scale-95 shadow-lg shadow-slate-200/50"
                onClick={() => onBook?.(pkg)}
              >
                Book Package <ArrowRight size={18} />
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
