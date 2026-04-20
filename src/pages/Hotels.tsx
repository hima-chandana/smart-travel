import { Star, MapPin, Wifi, Waves, Coffee, Dumbbell, ShieldCheck, ArrowRight, Heart } from 'lucide-react';
import { motion } from 'motion/react';
import { hotels } from '../data/mockData';

const amenityIcons: Record<string, any> = {
  WiFi: Wifi,
  Pool: Waves,
  Breakfast: Coffee,
  Gym: Dumbbell,
  Spa: ShieldCheck,
};

export default function Hotels({ onBook }: { onBook?: (item: any) => void }) {
  return (
    <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto">
      <div className="mb-12 text-center max-w-2xl mx-auto">
        <h1 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-4">Luxury Stays</h1>
        <p className="text-slate-500">Pick from our curated list of world-class hotels. We prioritize comfort, safety, and unforgettable experiences.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {hotels.map((hotel, i) => (
          <motion.div
            key={hotel.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: (i % 6) * 0.05 }}
            className="card group hover:border-primary-100 transition-all flex flex-col"
          >
            <div className="relative h-40 overflow-hidden">
              <img 
                src={hotel.image} 
                alt={hotel.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-2 right-2 flex flex-col gap-2">
                <div className="bg-white rounded-lg px-2 py-0.5 flex items-center gap-1 shadow-sm text-[10px] font-bold border border-slate-100">
                  <Star size={10} className="text-amber-400 fill-amber-400" /> {hotel.rating.toFixed(1)}
                </div>
                <button className="bg-white rounded-lg p-1.5 shadow-sm text-slate-400 hover:text-red-500 border border-slate-100 transition-colors">
                  <Heart size={10} />
                </button>
              </div>
            </div>

            <div className="p-4 flex flex-col flex-1">
              <h3 className="text-sm font-bold text-slate-900 truncate group-hover:text-primary-600 transition-colors">{hotel.name}</h3>
              <div className="flex items-center gap-1 text-slate-400 text-[10px] mb-4">
                <MapPin size={10} />
                <span>{hotel.location}</span>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-50 mt-auto">
                <div className="text-sm font-bold text-success-600">₹{hotel.price}<span className="text-[8px] text-slate-400 uppercase ml-0.5">/night</span></div>
                <button 
                  className="btn-ghost !p-1.5 !h-8 text-[10px] uppercase font-bold"
                  onClick={() => onBook?.(hotel)}
                >
                  Book
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
