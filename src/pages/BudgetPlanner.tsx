import { useState } from 'react';
import { Wallet, Users, Calendar, Plane, Train, Car, ArrowRight, PieChart, TrendingUp, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function BudgetPlanner() {
  const [days, setDays] = useState(7);
  const [travelers, setTravelers] = useState(2);
  const [transport, setTransport] = useState<'flight' | 'train' | 'car'>('flight');
  const [showBreakdown, setShowBreakdown] = useState(false);

  const baseCosts = {
    flight: 12000,
    train: 2500,
    car: 1500,
  };

  const dailyFoodCost = 1200;
  const dailyStayCost = 3500;

  const totalCost = (baseCosts[transport] * travelers) + (dailyFoodCost * days * travelers) + (dailyStayCost * days);

  return (
    <div className="space-y-6">
       <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-bold text-slate-900">Trip Budget Calculator</h1>
          <p className="text-sm text-slate-500">Configure your travel parameters to get an instant financial forecast for your journey.</p>
       </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="card p-6 md:p-8 space-y-8">
            {/* Split row for Duration and Travelers */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest text-slate-400">
                  <div className="flex items-center gap-2">
                    <Calendar size={14} className="text-primary-500" />
                    <span>Duration</span>
                  </div>
                  <span className="text-slate-900">{days} Days</span>
                </div>
                <input 
                  type="range" min="1" max="30" value={days} 
                  onChange={(e) => setDays(Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-primary-600"
                />
              </div>

              <div className="space-y-4">
                <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest text-slate-400">
                  <div className="flex items-center gap-2">
                    <Users size={14} className="text-primary-500" />
                    <span>Travelers</span>
                  </div>
                </div>
                <div className="flex bg-slate-100 p-1 rounded-xl">
                  {[1, 2, 4, 6].map((num) => (
                    <button
                      key={num}
                      onClick={() => setTravelers(num)}
                      className={`flex-1 py-2 rounded-lg transition-all text-xs font-bold ${
                        travelers === num 
                          ? 'bg-white text-primary-600 shadow-sm' 
                          : 'text-slate-500 hover:text-slate-700'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Transport Mode */}
            <div className="space-y-4">
              <div className="flex justify-between items-center text-xs font-bold uppercase tracking-widest text-slate-400">
                <div className="flex items-center gap-2">
                  <Plane size={14} className="text-primary-500" />
                  <span>Transport Mode</span>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: 'flight', label: 'Flight', icon: Plane },
                  { id: 'train', label: 'Train', icon: Train },
                  { id: 'car', label: 'Car', icon: Car },
                ].map((mode) => (
                  <button
                    key={mode.id}
                    onClick={() => setTransport(mode.id as any)}
                    className={`flex items-center justify-center gap-3 py-4 rounded-xl border transition-all font-bold ${
                      transport === mode.id 
                        ? 'border-primary-500 bg-primary-50 text-primary-600' 
                        : 'border-slate-100 text-slate-400 bg-slate-50 hover:border-slate-200'
                    }`}
                  >
                    <mode.icon size={18} />
                    <span className="text-xs">{mode.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="card p-6 flex items-center gap-4 bg-primary-50/50 border-primary-100">
             <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center text-primary-600 shrink-0">
                <Info size={20} />
             </div>
             <p className="text-xs text-slate-600 leading-relaxed font-medium">
               Prices reflect current market estimates. We recommend booking at least <span className="text-primary-700 font-bold underline">45 days in advance</span> for the best flight rates.
             </p>
          </div>
        </div>

        <div className="lg:col-span-4">
          <div className="card border border-slate-100 p-8">
            <h2 className="text-lg font-bold mb-6 flex items-center gap-2 text-slate-900">
               <Wallet size={18} className="text-primary-500" />
               Calculation Summary
            </h2>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">Transport</span>
                <span className="font-bold text-slate-900">₹{(baseCosts[transport] * travelers).toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">Stay Cost</span>
                <span className="font-bold text-slate-900">₹{(dailyStayCost * days).toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">Dining/Misc</span>
                <span className="font-bold text-slate-900">₹{(dailyFoodCost * days * travelers).toLocaleString()}</span>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100">
              <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mb-1 block">Total Estimate</span>
              <AnimatePresence mode="wait">
                <motion.div 
                  key={totalCost}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-4xl font-extrabold text-[#059669]"
                >
                  ₹{totalCost.toLocaleString()}
                </motion.div>
              </AnimatePresence>
            </div>

            <button 
              className="w-full mt-8 py-4 bg-primary-500 hover:bg-primary-600 text-white font-bold rounded-xl transition-all active:scale-95 text-xs"
              onClick={() => setShowBreakdown(!showBreakdown)}
            >
              {showBreakdown ? 'Hide Breakdown' : 'Review Full Breakdown'}
            </button>

            {showBreakdown && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }} 
                animate={{ opacity: 1, height: 'auto' }} 
                className="mt-6 pt-4 border-t border-slate-100 space-y-3"
              >
                <div className="flex justify-between items-center text-xs"><span className="text-slate-400">Transport base fee:</span><span className="font-bold text-slate-900">₹{baseCosts[transport].toLocaleString()} / person</span></div>
                <div className="flex justify-between items-center text-xs"><span className="text-slate-400">Food/Misc base fee:</span><span className="font-bold text-slate-900">₹{dailyFoodCost.toLocaleString()} / day</span></div>
                <div className="flex justify-between items-center text-xs"><span className="text-slate-400">Accomodation rate:</span><span className="font-bold text-slate-900">₹{dailyStayCost.toLocaleString()} / night</span></div>
              </motion.div>
            )}
          </div>

          <div className="mt-6 flex items-center gap-2 justify-center text-[11px] text-slate-400 font-medium">
             <TrendingUp size={12} className="text-success-600" />
             Trends: Prices are currently stable
          </div>
        </div>
      </div>
    </div>
  );
}
