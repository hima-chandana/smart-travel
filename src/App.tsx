import { useState, useEffect } from 'react';
import Navigation, { TopHeader } from './components/Navigation';
import Footer from './components/Footer';
import Home from './pages/Home';
import Destinations from './pages/Destinations';
import Hotels from './pages/Hotels';
import Packages from './pages/Packages';
import BudgetPlanner from './pages/BudgetPlanner';
import SavedTrips from './pages/SavedTrips';
import Login from './pages/Login';
import Profile from './pages/Profile';
import { Page } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { auth } from './firebase';
import { onAuthStateChanged, User } from 'firebase/auth';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [user, setUser] = useState<User | null>(null);
  const [loadingAuth, setLoadingAuth] = useState(true);
  const [bookings, setBookings] = useState<any[]>([]);

  const handleBookItem = (item: any) => {
    setBookings(prev => [...prev, item]);
    setCurrentPage('profile');
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoadingAuth(false);
    });
    return () => unsubscribe();
  }, []);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onPlanTrip={() => setCurrentPage('destinations')} onNavigate={setCurrentPage} onBook={handleBookItem} />;
      case 'destinations':
        return <Destinations onBook={handleBookItem} />;
      case 'hotels':
        return <Hotels onBook={handleBookItem} />;
      case 'packages':
        return <Packages onBook={handleBookItem} />;
      case 'budget':
        return <BudgetPlanner />;
      case 'saved':
        return <SavedTrips onBook={handleBookItem} onNavigate={setCurrentPage} />;
      case 'profile':
        return <Profile user={user!} bookings={bookings} />;
      default:
        return <Home onPlanTrip={() => setCurrentPage('destinations')} onNavigate={setCurrentPage} onBook={handleBookItem} />;
    }
  };

  if (loadingAuth) {
    return (
      <div className="h-screen w-screen flex items-center justify-center bg-slate-50">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-slate-200 border-t-primary-500"></div>
      </div>
    );
  }

  if (!user) {
    return <Login />;
  }

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <Navigation currentPage={currentPage} setPage={setCurrentPage} />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="p-6 overflow-y-auto w-full max-w-[1400px] mx-auto">
          <TopHeader user={user} />
          
          <main className="pb-20">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPage}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {renderPage()}
              </motion.div>
            </AnimatePresence>
          </main>
          
          <Footer />
        </div>
      </div>
    </div>
  );
}
