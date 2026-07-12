import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Store, 
  FileEdit, 
  CheckCircle, 
  Heart, 
  MessageSquare, 
  Bell, 
  User, 
  ShieldCheck, 
  CreditCard, 
  FileText, 
  Settings,
  Coffee,
  LogOut,
  Menu,
  X
} from 'lucide-react';

interface SidebarItem {
  label?: string;
  icon?: React.ElementType;
  path?: string;
  type?: 'divider';
}

const SELLER_ITEMS: SidebarItem[] = [
  { label: 'Overview', icon: LayoutDashboard, path: '/dashboard' },
  { label: 'Listings', icon: Store, path: '/dashboard/listings' },
  { label: 'Drafts', icon: FileEdit, path: '/dashboard/drafts' },
  { label: 'Sold Listings', icon: CheckCircle, path: '/dashboard/sold' },
  { label: 'Leads & Messages', icon: MessageSquare, path: '/dashboard/leads' },
  { label: 'Favorites', icon: Heart, path: '/dashboard/favorites' },
  { label: 'Notifications', icon: Bell, path: '/dashboard/notifications' },
  { type: 'divider' },
  { label: 'Profile', icon: User, path: '/dashboard/profile' },
  { label: 'Verification', icon: ShieldCheck, path: '/dashboard/verification' },
  { label: 'Subscription', icon: CreditCard, path: '/dashboard/subscription' },
  { label: 'Invoices', icon: FileText, path: '/dashboard/invoices' },
  { label: 'Settings', icon: Settings, path: '/dashboard/settings' },
];

const BUYER_ITEMS: SidebarItem[] = [
  { label: 'Saved Cafes', icon: Heart, path: '/buyer' },
  { label: 'Visited Listings', icon: Store, path: '/buyer/visited' },
  { label: 'Messages', icon: MessageSquare, path: '/buyer/messages' },
  { label: 'Appointments', icon: CheckCircle, path: '/buyer/appointments' },
  { label: 'Offers', icon: FileText, path: '/buyer/offers' },
  { label: 'Notifications', icon: Bell, path: '/buyer/notifications' },
  { type: 'divider' },
  { label: 'Profile', icon: User, path: '/buyer/profile' },
  { label: 'Settings', icon: Settings, path: '/buyer/settings' },
];

const DashboardLayout = ({ children, role = 'seller' }: { children: React.ReactNode, role?: 'seller' | 'buyer' }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const location = useLocation();
  const sidebarItems = role === 'seller' ? SELLER_ITEMS : BUYER_ITEMS;

  return (
    <div className="min-h-screen bg-dark-900 flex text-gray-100">
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {!isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 z-40 md:hidden backdrop-blur-sm"
            onClick={() => setIsSidebarOpen(true)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside 
        animate={{ width: isSidebarOpen ? 280 : 80 }}
        className="fixed md:sticky top-0 left-0 h-screen z-50 bg-dark-800 border-r border-white/5 flex flex-col transition-all duration-300"
      >
        <div className="h-20 flex items-center justify-between px-6 border-b border-white/5 shrink-0">
          <Link to="/" className="flex items-center gap-2 overflow-hidden">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center text-dark-900 shrink-0 shadow-glow">
              <Coffee size={18} strokeWidth={2.5} />
            </div>
            <AnimatePresence>
              {isSidebarOpen && (
                <motion.span 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  className="text-lg font-display font-bold tracking-tight text-white whitespace-nowrap"
                >
                  CAFE MARKET
                </motion.span>
              )}
            </AnimatePresence>
          </Link>
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="text-gray-400 hover:text-white transition-colors"
          >
            {isSidebarOpen ? <X size={20} className="md:hidden" /> : <Menu size={20} className="hidden md:block" />}
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-6 px-4 custom-scrollbar">
          <div className="space-y-1">
            {sidebarItems.map((item, index) => {
              if (item.type === 'divider') {
                return <div key={`divider-${index}`} className="h-px bg-white/5 my-4 mx-2" />;
              }

              const Icon = item.icon!;
              const isActive = item.path && (location.pathname === item.path || (item.path !== '/dashboard' && location.pathname.startsWith(item.path)));

              return (
                <Link
                  key={item.label}
                  to={item.path!}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group ${
                    isActive 
                      ? 'bg-primary/10 text-primary font-medium' 
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                  title={!isSidebarOpen ? item.label : ''}
                >
                  <Icon size={20} className={`shrink-0 ${isActive ? 'text-primary' : 'text-gray-400 group-hover:text-white'}`} />
                  <AnimatePresence>
                    {isSidebarOpen && (
                      <motion.span
                        initial={{ opacity: 0, width: 0 }}
                        animate={{ opacity: 1, width: 'auto' }}
                        exit={{ opacity: 0, width: 0 }}
                        className="whitespace-nowrap overflow-hidden text-sm"
                      >
                        {item.label}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="p-4 border-t border-white/5 shrink-0">
          <button className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-400 hover:text-red-400 hover:bg-red-400/10 transition-all duration-200 w-full group">
            <LogOut size={20} className="shrink-0 group-hover:text-red-400" />
            <AnimatePresence>
              {isSidebarOpen && (
                <motion.span
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: 'auto' }}
                  exit={{ opacity: 0, width: 0 }}
                  className="whitespace-nowrap overflow-hidden text-sm font-medium"
                >
                  Log out
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 flex flex-col h-screen overflow-hidden">
        {/* Header */}
        <header className="h-20 border-b border-white/5 flex items-center justify-between px-6 lg:px-8 bg-dark-900/80 backdrop-blur-md sticky top-0 z-30 shrink-0">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="text-gray-400 hover:text-white p-2 md:hidden"
            >
              <Menu size={20} />
            </button>
            <h1 className="text-xl font-display font-semibold text-white">
              {role === 'seller' ? 'Seller Dashboard' : 'Buyer Dashboard'}
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all">
              <Bell size={18} />
              <span className="absolute top-2 right-2.5 w-2 h-2 bg-primary rounded-full animate-pulse"></span>
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-white/10 cursor-pointer group">
              <img 
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" 
                alt="Profile" 
                className="w-10 h-10 rounded-full border border-white/20 group-hover:border-primary transition-colors"
              />
              <div className="hidden sm:block">
                <p className="text-sm font-medium text-white group-hover:text-primary transition-colors">Alex Morgan</p>
                <p className="text-xs text-gray-400">Premium Seller</p>
              </div>
            </div>
          </div>
        </header>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto p-6 lg:p-8 custom-scrollbar relative">
          {children}
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
