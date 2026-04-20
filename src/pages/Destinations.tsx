import { useState } from 'react';
import { MapPin, Search, Star, Filter, ArrowRight, Heart } from 'lucide-react';
import { motion } from 'motion/react';
import { destinations } from '../data/mockData';

export default function Destinations({ onBook }: { onBook?: (item: any) => void }) {
  return (
    <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-4">Discover Destinations</h1>
          <p className="text-slate-500 max-w-xl">Explore our handpicked selection of 50+ breathtaking locations across the globe. From serene beaches to snowy mountains.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {destinations.map((dest, i) => (
          <motion.div
            key={dest.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: (i % 8) * 0.05 }}
            className="card group hover:border-primary-300 transition-all flex flex-col h-full"
          >
            <div className="relative h-40 overflow-hidden">
              <img 
                src={dest.image} 
                alt={dest.name} 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute top-2 right-2 flex flex-col gap-2">
                <div className="bg-white/90 backdrop-blur rounded-lg px-2 py-0.5 flex items-center gap-1 text-slate-800 text-[10px] font-bold">
                  <Star size={10} className="text-amber-400 fill-amber-400" /> {dest.rating.toFixed(1)}
                </div>
                <button className="bg-white/90 backdrop-blur rounded-lg p-1.5 text-slate-400 hover:text-red-500 transition-colors">
                  <Heart size={10} />
                </button>
              </div>
            </div>

            <div className="p-4 flex flex-col flex-1">
              <h3 className="text-sm font-bold text-slate-900 truncate group-hover:text-primary-600 transition-colors">{dest.name}</h3>
              <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-3">{dest.location}</div>
              
              <div className="flex items-center justify-between pt-3 border-t border-slate-50 mt-auto">
                <div className="text-sm font-bold text-primary-500">₹{dest.cost}</div>
                <button 
                  className="flex items-center gap-1 text-slate-400 font-bold text-[10px] uppercase hover:text-primary-500 transition-colors"
                  onClick={() => onBook?.(dest)}
                >
                  Book <ArrowRight size={12} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
