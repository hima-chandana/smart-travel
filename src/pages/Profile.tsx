import { motion } from 'motion/react';
import { User, Mail, Settings, Bell, Lock, MapPin } from 'lucide-react';
import { User as FirebaseUser } from 'firebase/auth';

interface ProfileProps {
  user: FirebaseUser;
  bookings: any[];
}

export default function Profile({ user, bookings }: ProfileProps) {
  const displayName = user?.displayName || user?.email?.split('@')[0] || 'User';
  const displayPhoto = user?.photoURL || `https://ui-avatars.com/api/?name=${displayName}&background=random`;

  return (
    <div className="pt-24 pb-20 px-4 max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold text-slate-900">Profile</h1>
        <p className="text-sm text-slate-500">Manage your account preferences and view your active bookings.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Settings Bar */}
        <div className="lg:col-span-1 space-y-6">
          <div className="card p-6 flex flex-col items-center text-center">
            <div className="w-24 h-24 rounded-full bg-slate-100 border-4 border-white shadow-lg overflow-hidden mb-4">
              <img src={displayPhoto} alt={displayName} className="w-full h-full object-cover" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">{displayName}</h2>
            <p className="text-sm text-slate-500">{user?.email}</p>
          </div>


        </div>

        {/* Bookings & Activity */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card p-6">
            <h3 className="text-lg font-bold text-slate-900 mb-6">Your Bookings</h3>
            
            {bookings.length === 0 ? (
              <div className="text-center py-10 bg-slate-50 rounded-xl border border-dashed border-slate-200">
                <MapPin className="mx-auto text-slate-400 mb-3" size={32} />
                <p className="text-slate-500 font-medium">You haven't booked anything yet.</p>
                <p className="text-sm text-slate-400 mt-1">Explore our destinations and packages to start planning!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {bookings.map((item, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex gap-4 p-4 rounded-xl border border-slate-100 hover:border-primary-200 transition-colors bg-white shadow-sm"
                  >
                    <div className="w-20 h-20 bg-slate-100 rounded-lg overflow-hidden shrink-0">
                      <img src={item.image} alt={item.name || item.destinationName} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 flex flex-col justify-center">
                      <h4 className="font-bold text-slate-900 text-sm">{item.name || item.destinationName}</h4>
                      {item.location && <p className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">{item.location}</p>}
                      {item.duration && <p className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">{item.duration}</p>}
                      <div className="mt-2 flex items-center justify-between">
                        <span className="text-xs font-bold text-success-600">₹{item.price || item.cost}</span>
                        <span className="text-[10px] bg-primary-50 text-primary-600 font-bold px-2 py-0.5 rounded-full">Confirmed</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
