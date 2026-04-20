import { Bookmark, MapPin, Calendar, ArrowRight, Trash2, Heart } from 'lucide-react';
import { motion } from 'motion/react';
import { destinations, packages } from '../data/mockData';

export default function SavedTrips({ onBook, onNavigate }: { onBook?: (item: any) => void; onNavigate?: (page: any) => void }) {
  // Simulating saved items by picking a few from mock data
  const savedDestinations = destinations.slice(0, 3);
  const savedPackages = packages.slice(0, 2);

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl font-bold text-slate-900">Your Saved Trips</h1>
        <p className="text-sm text-slate-500">Manage your dream destinations and curated packages in one place.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-3 space-y-6">
          <section className="space-y-4">
            <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <MapPin size={14} />
              Saved Destinations
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {savedDestinations.map((dest) => (
                <motion.div 
                  key={dest.id}
                  layout
                  className="card group hover:border-primary-200 transition-all flex h-32 overflow-hidden"
                >
                  <div className="w-32 shrink-0 overflow-hidden">
                    <img src={dest.image} alt={dest.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">{dest.name}</h3>
                      <p className="text-[10px] text-slate-400 font-bold uppercase">{dest.location}</p>
                    </div>
                    <div className="flex items-center justify-between mt-auto">
                      <span className="text-xs font-bold text-primary-600">₹{dest.cost}</span>
                      <div className="flex gap-2">
                        <button className="p-1.5 text-slate-300 hover:text-red-500 transition-colors">
                          <Trash2 size={14} />
                        </button>
                        <button 
                          className="text-[10px] font-bold text-slate-900 uppercase flex items-center gap-1 hover:text-primary-600"
                          onClick={() => onBook?.(dest)}
                        >
                          Book <ArrowRight size={10} />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
              <Bookmark size={14} />
              Wishlisted Packages
            </h2>
            <div className="space-y-3">
              {savedPackages.map((pkg) => (
                <div key={pkg.id} className="card p-4 flex items-center gap-4 hover:border-primary-100 transition-all">
                  <div className="w-16 h-16 rounded-xl overflow-hidden bg-slate-100 italic">
                    <img src={pkg.image} alt={pkg.destinationName} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm font-bold text-slate-900">{pkg.destinationName} Package</h3>
                    <div className="flex items-center gap-3 mt-1 text-[10px] text-slate-400 font-bold uppercase">
                      <span className="flex items-center gap-1"><Calendar size={10} /> {pkg.duration}</span>
                      <span className="text-success-600 tracking-normal text-xs">₹{pkg.cost}</span>
                    </div>
                  </div>
                  <button 
                    className="btn-primary !py-2 !px-4 !text-[10px] uppercase"
                    onClick={() => onNavigate?.('packages')}
                  >
                    View
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
