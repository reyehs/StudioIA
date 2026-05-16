import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Menu, X, LogOut, LogIn } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { auth, signIn, logOut } from '../../firebase';
import { onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { playClickSound } from '../../utils/sound';
import { Button } from '../ui/Button';
import { navItems } from '../../data/navigation';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => setUser(u));
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => {
      unsubscribe();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleNavClick = () => {
    playClickSound();
    setIsOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? 'py-3' : 'py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`glass backdrop-blur-xl border border-white/5 rounded-full px-6 py-2 flex items-center justify-between transition-all duration-500 ${
          scrolled ? 'bg-studio-deep/80 shadow-2xl shadow-black' : 'bg-white/[0.02]'
        }`}>
          <Link to="/" onClick={playClickSound} className="flex items-center gap-3 group">
            <div className="w-10 h-10 bg-studio-blue rounded-xl flex items-center justify-center glow-blue group-hover:scale-110 transition-transform duration-300">
              <Cpu className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-display font-black tracking-tighter hidden sm:block">
              Studio<span className="text-rgb">IA</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-2">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                onClick={handleNavClick}
                className={`px-4 py-2 text-sm font-bold rounded-full transition-all duration-300 relative group ${
                  location.pathname === item.href ? 'text-white' : 'text-gray-400 hover:text-white'
                }`}
              >
                {item.name}
                {location.pathname === item.href && (
                  <motion.div
                    layoutId="nav-active"
                    className="absolute inset-0 bg-white/5 rounded-full -z-10"
                    transition={{ type: 'spring', duration: 0.6 }}
                  />
                )}
                <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-studio-blue group-hover:w-1/2 transition-all duration-300" />
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-3 pl-4 border-l border-white/10">
                <div className="relative group">
                  <img 
                    src={user.photoURL || ''} 
                    alt={user.displayName || ''} 
                    className="w-9 h-9 rounded-full border-2 border-studio-blue/20 group-hover:border-studio-blue transition-colors cursor-pointer" 
                  />
                  <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-studio-deep" />
                </div>
                <button
                  onClick={() => { logOut(); playClickSound(); }}
                  className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-400/10 rounded-full transition-all"
                  title="Cerrar sesión"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <Button 
                onClick={() => { signIn(); playClickSound(); }}
                size="sm"
                glow
                leftIcon={<LogIn className="w-4 h-4" />}
                className="hidden sm:flex"
              >
                Conectar
              </Button>
            )}

            <button
              onClick={() => { setIsOpen(!isOpen); playClickSound(); }}
              className="md:hidden text-gray-400 hover:text-white p-2 hover:bg-white/5 rounded-full transition-all"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -20 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -20 }}
            className="md:hidden mt-4 mx-4 overflow-hidden"
          >
            <div className="glass border border-white/10 rounded-3xl p-4 flex flex-col gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`px-4 py-4 rounded-2xl text-lg font-bold transition-all ${
                    location.pathname === item.href 
                      ? 'bg-studio-blue text-white' 
                      : 'text-gray-300 hover:bg-white/5'
                  }`}
                  onClick={handleNavClick}
                >
                  {item.name}
                </Link>
              ))}
              {!user && (
                <Button
                  onClick={() => { signIn(); playClickSound(); }}
                  className="w-full mt-4 py-5 text-lg"
                  leftIcon={<LogIn className="w-5 h-5" />}
                >
                  Conectar cuenta
                </Button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
