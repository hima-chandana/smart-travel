import { MapPin, Hotel, Wallet, Package as PackageIcon, Home, Compass, Settings, LogOut, Search, Bookmark } from 'lucide-react';
import { Page } from '../types';
import { auth } from '../firebase';
import { signOut, User } from 'firebase/auth';

interface NavigationProps {
  currentPage: Page;
  setPage: (page: Page) => void;
}

export default function Navigation({ currentPage, setPage }: NavigationProps) {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'destinations', label: 'Destinations', icon: Compass },
    { id: 'hotels', label: 'Hotels', icon: Hotel },
    { id: 'packages', label: 'Packages', icon: PackageIcon },
    { id: 'budget', label: 'Budget', icon: Wallet },
    { id: 'saved', label: 'Saved Trips', icon: Bookmark },
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col h-screen sticky top-0 shrink-0">
      <div className="p-8">
        <div 
          className="flex items-center gap-3 cursor-pointer group mb-10"
          onClick={() => setPage('home')}
        >
          <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center text-white">
            <Compass size={24} />
          </div>
          <span className="text-xl font-bold text-primary-500 tracking-tight">Smart Travel</span>
        </div>

        <nav>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setPage(item.id as Page)}
              className={`sidebar-nav-item w-full ${
                currentPage === item.id ? 'active' : ''
              }`}
            >
              <item.icon size={18} />
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      <div className="mt-auto p-8 border-t border-slate-100">
        <div 
          className="sidebar-nav-item cursor-pointer"
          onClick={() => setPage('profile')}
        >
          <Settings size={18} />
          Profile
        </div>
        <div 
          className="sidebar-nav-item !text-red-500 cursor-pointer"
          onClick={() => signOut(auth)}
        >
          <LogOut size={18} />
          Logout
        </div>
      </div>
    </aside>
  );
}

export function TopHeader({ user }: { user?: User | null }) {
  // Get initials or default name
  const displayName = user?.displayName || user?.email?.split('@')[0] || 'User';
  const displayPhoto = user?.photoURL || `https://ui-avatars.com/api/?name=${displayName}&background=random`;

  return (
    <header className="flex justify-end items-center bg-white border border-slate-200 px-6 py-4 rounded-xl mb-6">
      <div className="flex items-center gap-4">
        <div className="text-right">
          <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Welcome back</div>
          <div className="text-sm font-bold text-slate-900">{displayName}</div>
        </div>
        <div className="w-10 h-10 rounded-full bg-slate-100 border-2 border-primary-500 overflow-hidden flex items-center justify-center">
          <img src={displayPhoto} alt={displayName} className="w-full h-full object-cover" />
        </div>
      </div>
    </header>
  );
}
