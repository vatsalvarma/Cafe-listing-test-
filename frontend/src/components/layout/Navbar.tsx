import { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Coffee, Search, Bell, Heart, User, Menu, X, Plus, LogOut } from 'lucide-react';
import AuthModal from '../auth/AuthModal';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollY } = useScroll();
  const navigate = useNavigate();
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/');
  };
  
  const navBackground = useTransform(
    scrollY,
    [0, 50],
    ['rgba(10, 10, 10, 0)', 'rgba(10, 10, 10, 0.8)']
  );

  const navBorder = useTransform(
    scrollY,
    [0, 50],
    ['rgba(255, 255, 255, 0)', 'rgba(255, 255, 255, 0.1)']
  );

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.nav 
        style={{ 
          backgroundColor: navBackground,
          borderColor: navBorder,
          borderBottomWidth: '1px'
        }}
        className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl transition-all duration-300"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-dark-900 group-hover:scale-105 transition-transform duration-300 shadow-glow">
                <Coffee size={24} strokeWidth={2.5} />
              </div>
              <span className="text-xl font-display font-bold tracking-tight text-white group-hover:text-primary transition-colors">
                CAFE MARKET
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <Link to="/explore" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Buy</Link>
              <Link to="/franchise" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Franchise</Link>
              <Link to="/invest" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Invest</Link>
              
              <div className="h-6 w-px bg-white/10 mx-2"></div>
              
              <div className="flex items-center gap-4">
                <button className="text-gray-400 hover:text-white transition-colors">
                  <Search size={20} />
                </button>
                <button className="text-gray-400 hover:text-white transition-colors">
                  <Heart size={20} />
                </button>
                <button className="text-gray-400 hover:text-white transition-colors relative">
                  <Bell size={20} />
                  <span className="absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full"></span>
                </button>
                
                {user ? (
                  <div className="flex items-center gap-4">
                    <Link to="/dashboard" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors border border-white/5">
                      <User size={18} />
                    </Link>
                    <button onClick={handleLogout} className="text-gray-400 hover:text-red-400 transition-colors" title="Logout">
                      <LogOut size={18} />
                    </button>
                  </div>
                ) : (
                  <button 
                    onClick={() => setIsAuthOpen(true)}
                    className="text-sm font-medium text-white hover:text-primary transition-colors ml-2"
                  >
                    Sign In
                  </button>
                )}
              </div>

              <Link to="/sell" className="primary-button flex items-center gap-2 text-sm ml-2">
                <Plus size={18} />
                Sell Cafe
              </Link>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-gray-400 hover:text-white p-2"
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-dark-900/95 backdrop-blur-xl md:hidden pt-24 px-6 pb-6 flex flex-col h-screen">
          <div className="flex flex-col gap-6 text-lg font-medium flex-1">
            <Link to="/explore" className="text-white hover:text-primary transition-colors py-2 border-b border-white/10" onClick={() => setMobileMenuOpen(false)}>Buy a Cafe</Link>
            <Link to="/franchise" className="text-white hover:text-primary transition-colors py-2 border-b border-white/10" onClick={() => setMobileMenuOpen(false)}>Franchise Opportunities</Link>
            <Link to="/invest" className="text-white hover:text-primary transition-colors py-2 border-b border-white/10" onClick={() => setMobileMenuOpen(false)}>Investments</Link>
            <Link to="/dashboard" className="text-white hover:text-primary transition-colors py-2 border-b border-white/10" onClick={() => setMobileMenuOpen(false)}>Dashboard</Link>
          </div>
          <Link to="/sell" className="primary-button flex items-center justify-center gap-2 w-full mt-auto" onClick={() => setMobileMenuOpen(false)}>
            <Plus size={20} />
            Sell Your Business
          </Link>
        </div>
      )}

      <AuthModal 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
        onSuccess={(userData) => setUser(userData)} 
      />
    </>
  );
};

export default Navbar;
