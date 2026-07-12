import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import { useQuery, useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import api from '../utils/api';
import { 
  MapPin, 
  Share2, 
  Heart, 
  Flag,
  TrendingUp,
  Users,
  Maximize2,
  Calendar,
  Building,
  CheckCircle2,
  FileText,
  Phone,
  MessageCircle,
  CalendarDays,
  Coffee,
  ChefHat,
  Car
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';

const FINANCIAL_DATA = [
  { month: 'Jan', revenue: 7.2, profit: 2.1 },
  { month: 'Feb', revenue: 7.5, profit: 2.3 },
  { month: 'Mar', revenue: 7.8, profit: 2.5 },
  { month: 'Apr', revenue: 8.1, profit: 2.8 },
  { month: 'May', revenue: 8.4, profit: 3.1 },
  { month: 'Jun', revenue: 8.5, profit: 3.2 },
];

const MOCK_LISTING = {
  id: 1,
  title: "The Rustic Bean",
  city: { name: "Koramangala, Bangalore" },
  price: 4500000,
  monthlyRevenue: 1200000,
  monthlyProfit: 350000,
  areaSqft: 1200,
  seatingCapacity: 45,
  isFranchise: false,
  isPremium: true,
  isVerified: true,
  description: "A well-established, highly profitable artisan cafe located in the bustling heart of Koramangala. The Rustic Bean has built a cult-following over the last 3 years with its premium coffee blends, aesthetic Instagram-worthy interiors, and exceptional food menu. The business is fully turnkey with all licenses, trained staff, and equipment included. Perfect for an investor looking for immediate cash flow.",
  images: [
    "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1000&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1525610553991-2bede1a236e2?q=80&w=800&auto=format&fit=crop"
  ],
  seller: {
    name: "Vasavi Corp",
    memberSince: "2023",
    verified: true
  }
};

const ListingDetails = () => {
  const { id } = useParams();
  const { data: apiListing, isLoading } = useQuery({
    queryKey: ['listing', id],
    queryFn: async () => {
      try {
        const res = await api.get(`/listings/${id}`);
        return res.data;
      } catch (error) {
        return null; // Return null on error so we can fallback to mock
      }
    }
  });

  const listing = apiListing || MOCK_LISTING;

  const [activeTab, setActiveTab] = useState('overview');
  const [leadSuccess, setLeadSuccess] = useState(false);

  const { register, handleSubmit, reset } = useForm();

  const { data: savedListings } = useQuery({
    queryKey: ['saved-listings'],
    queryFn: async () => {
      const res = await api.get('/listings/saved');
      return res.data;
    },
    retry: false
  });

  const isSaved = savedListings?.some((l: any) => l.id === Number(id)) || false;

  const toggleSaveMutation = useMutation({
    mutationFn: async () => {
      await api.post(`/listings/${id}/save`);
    },
    onSuccess: () => {
      // In a real app, we'd invalidate the query here, but state will be stale until refresh.
      // Or we can manage a local state override.
    }
  });

  const [localIsSaved, setLocalIsSaved] = useState<boolean | null>(null);
  
  const displayIsSaved = localIsSaved !== null ? localIsSaved : isSaved;

  const handleToggleSave = () => {
    setLocalIsSaved(!displayIsSaved);
    toggleSaveMutation.mutate();
  };

  const submitLeadMutation = useMutation({
    mutationFn: async (data: any) => {
      const payload = {
        listingId: id,
        ...data
      };
      const res = await api.post('/leads', payload);
      return res.data;
    },
    onSuccess: () => {
      setLeadSuccess(true);
      reset();
      setTimeout(() => setLeadSuccess(false), 5000);
    }
  });

  const onLeadSubmit = (data: any) => {
    submitLeadMutation.mutate(data);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-dark-900 pt-32 pb-20 flex justify-center items-center">
        <div className="animate-spin text-primary">
          <svg className="w-12 h-12" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
        </div>
      </div>
    );
  }

  if (!listing) {
    return (
      <div className="min-h-screen bg-dark-900 pt-32 pb-20 flex justify-center items-center flex-col gap-4">
        <h2 className="text-2xl text-white font-bold">Listing not found</h2>
        <Link to="/" className="text-primary hover:underline">Return to Home</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-900 pt-20 pb-20">
      
      {/* Header Gallery Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              {listing.isPremium && (
                <span className="px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-bold uppercase tracking-wider border border-primary/30">
                  Premium
                </span>
              )}
              {listing.isVerified && (
                <span className="px-3 py-1 rounded-full bg-green-500/20 text-green-400 text-xs font-bold uppercase tracking-wider border border-green-500/30 flex items-center gap-1">
                  <CheckCircle2 size={12} /> Verified
                </span>
              )}
              <span className="text-gray-400 text-sm flex items-center gap-1"><MapPin size={14}/> {listing.city?.name || 'Unknown Location'}</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-display font-bold text-white">{listing.title || 'Untitled Listing'}</h1>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-3 rounded-full bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 transition-colors">
              <Share2 size={20} />
            </button>
            <button 
              onClick={handleToggleSave}
              className={`p-3 rounded-full border transition-colors ${displayIsSaved ? 'bg-primary/20 border-primary/50 text-primary' : 'bg-white/5 border-white/10 text-gray-300 hover:text-white hover:bg-white/10'}`}
            >
              <Heart size={20} className={displayIsSaved ? 'fill-primary' : ''} />
            </button>
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 h-[400px] md:h-[500px]">
          <div className="md:col-span-2 md:row-span-2 rounded-2xl overflow-hidden relative group cursor-pointer">
            <img src={listing.images?.[0] || MOCK_LISTING.images[0]} alt="Main" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
          </div>
          <div className="hidden md:block rounded-2xl overflow-hidden relative group cursor-pointer">
            <img src={listing.images?.[1] || MOCK_LISTING.images[1]} alt="Interior 1" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
          </div>
          <div className="hidden md:block rounded-2xl overflow-hidden relative group cursor-pointer">
            <img src={listing.images?.[2] || MOCK_LISTING.images[2]} alt="Interior 2" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
          </div>
          <div className="hidden md:block rounded-2xl overflow-hidden relative group cursor-pointer">
            <img src={listing.images?.[3] || MOCK_LISTING.images[3]} alt="Kitchen" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
          </div>
          <div className="hidden md:block rounded-2xl overflow-hidden relative group cursor-pointer">
            <img src={listing.images?.[4] || MOCK_LISTING.images[4]} alt="Exterior" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <span className="text-white font-medium flex items-center gap-2">View All 12 Photos</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Left Column (Details) */}
          <div className="flex-1 space-y-8">
            
            {/* Key Highlights Bar */}
            <div className="glass-panel p-6 bg-white/5 flex flex-wrap gap-6 justify-between items-center border border-white/5">
              <div>
                <p className="text-gray-400 text-sm mb-1">Asking Price</p>
                <p className="text-3xl font-display font-bold text-accent">₹{listing.price?.toLocaleString() || 'N/A'}</p>
              </div>
              <div className="w-px h-12 bg-white/10 hidden md:block"></div>
              <div>
                <p className="text-gray-400 text-sm mb-1">Monthly Revenue</p>
                <p className="text-2xl font-bold text-white">₹{listing.monthlyRevenue?.toLocaleString() || 'N/A'}</p>
              </div>
              <div className="w-px h-12 bg-white/10 hidden md:block"></div>
              <div>
                <p className="text-gray-400 text-sm mb-1">Monthly Profit</p>
                <p className="text-2xl font-bold text-green-400">₹{listing.monthlyProfit?.toLocaleString() || 'N/A'}</p>
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: Maximize2, label: 'Area', value: listing.areaSqft ? `${listing.areaSqft} Sq.Ft` : 'N/A' },
                { icon: Users, label: 'Seating', value: listing.seatingCapacity ? `${listing.seatingCapacity} People` : 'N/A' },
                { icon: Building, label: 'Franchise', value: listing.isFranchise ? 'Yes' : 'No' },
                { icon: Calendar, label: 'Age', value: '3 Years' }, // Hardcoded age for now since it's not in schema
              ].map((stat, i) => (
                <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-dark-800 border border-white/5">
                  <div className="p-2 rounded-lg bg-white/5 text-primary">
                    <stat.icon size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 uppercase tracking-wider">{stat.label}</p>
                    <p className="text-sm font-medium text-white">{stat.value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Navigation Tabs */}
            <div className="border-b border-white/10 flex gap-6 overflow-x-auto custom-scrollbar">
              {['overview', 'financials', 'facilities', 'location'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-4 text-sm font-medium transition-colors relative whitespace-nowrap capitalize ${activeTab === tab ? 'text-primary' : 'text-gray-400 hover:text-white'}`}
                >
                  {tab}
                  {activeTab === tab && (
                    <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
                  )}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="min-h-[400px]">
              <AnimatePresence mode="wait">
                
                {activeTab === 'overview' && (
                  <motion.div
                    key="overview"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-8"
                  >
                    <div>
                      <h3 className="text-xl font-bold text-white mb-4">Business Overview</h3>
                      <div className="text-gray-300 leading-relaxed space-y-4 font-light">
                        <p>{listing.description || 'No description provided.'}</p>
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="text-xl font-bold text-white mb-4">Reason for Selling</h3>
                      <p className="text-gray-300 leading-relaxed font-light">The current owner is relocating internationally due to family commitments and is looking for a passionate buyer to take over this turnkey operation.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 rounded-xl bg-dark-800 border border-white/5">
                        <h4 className="text-sm font-medium text-gray-400 mb-2 uppercase tracking-wider">Licenses Included</h4>
                        <ul className="space-y-2 text-white">
                          <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-green-500"/> FSSAI License</li>
                          <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-green-500"/> Trade License</li>
                          <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-green-500"/> Fire NOC</li>
                        </ul>
                      </div>
                      <div className="p-4 rounded-xl bg-dark-800 border border-white/5">
                        <h4 className="text-sm font-medium text-gray-400 mb-2 uppercase tracking-wider">Employees</h4>
                        <ul className="space-y-2 text-white">
                          <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-green-500"/> 2 Head Baristas</li>
                          <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-green-500"/> 1 Head Chef</li>
                          <li className="flex items-center gap-2"><CheckCircle2 size={16} className="text-green-500"/> 5 Service Staff</li>
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                )}

                {activeTab === 'financials' && (
                  <motion.div
                    key="financials"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-8"
                  >
                    <div>
                      <h3 className="text-xl font-bold text-white mb-6">Revenue vs Profit (Last 6 Months)</h3>
                      <div className="h-[300px] w-full glass-panel p-4 bg-white/5">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={FINANCIAL_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                            <defs>
                              <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#C89B3C" stopOpacity={0.3}/>
                                <stop offset="95%" stopColor="#C89B3C" stopOpacity={0}/>
                              </linearGradient>
                              <linearGradient id="colorProf" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#4ade80" stopOpacity={0.3}/>
                                <stop offset="95%" stopColor="#4ade80" stopOpacity={0}/>
                              </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                            <XAxis dataKey="month" stroke="#ffffff50" fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis stroke="#ffffff50" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `₹${v}L`} />
                            <Tooltip contentStyle={{ backgroundColor: '#121212', borderColor: '#ffffff20', borderRadius: '12px' }} />
                            <Area type="monotone" dataKey="revenue" name="Revenue (Lakhs)" stroke="#C89B3C" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                            <Area type="monotone" dataKey="profit" name="Profit (Lakhs)" stroke="#4ade80" strokeWidth={3} fillOpacity={1} fill="url(#colorProf)" />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="glass-panel p-6 bg-white/5 border border-white/5">
                        <h4 className="text-sm font-medium text-gray-400 mb-4 uppercase tracking-wider">Monthly Expenses Breakdown</h4>
                        <div className="space-y-3">
                          <div className="flex justify-between items-center text-sm">
                            <span className="text-gray-300">Rent (Lease)</span>
                            <span className="text-white font-medium">₹1,50,000</span>
                          </div>
                          <div className="flex justify-between items-center text-sm">
                            <span className="text-gray-300">Payroll</span>
                            <span className="text-white font-medium">₹1,80,000</span>
                          </div>
                          <div className="flex justify-between items-center text-sm">
                            <span className="text-gray-300">Raw Materials / COGS</span>
                            <span className="text-white font-medium">₹2,20,000</span>
                          </div>
                          <div className="flex justify-between items-center text-sm">
                            <span className="text-gray-300">Utilities & Misc</span>
                            <span className="text-white font-medium">₹40,000</span>
                          </div>
                          <div className="h-px bg-white/10 my-2"></div>
                          <div className="flex justify-between items-center font-bold">
                            <span className="text-primary">Total Expenses</span>
                            <span className="text-primary">₹5,90,000</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="glass-panel p-6 bg-white/5 border border-white/5">
                        <h4 className="text-sm font-medium text-gray-400 mb-4 uppercase tracking-wider">Lease Details</h4>
                        <div className="space-y-4">
                          <div>
                            <p className="text-xs text-gray-500 uppercase">Current Lease Expiry</p>
                            <p className="text-white font-medium">December 2028</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500 uppercase">Security Deposit (Included in Asking)</p>
                            <p className="text-white font-medium">₹10,00,000</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500 uppercase">Lock-in Period Remaining</p>
                            <p className="text-white font-medium">14 Months</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Additional tabs would be similarly structured */}
                {activeTab === 'facilities' && (
                  <motion.div
                    key="facilities"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <h3 className="text-xl font-bold text-white mb-6">Equipment & Amenities</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                      <div className="flex items-center gap-3"><Coffee className="text-primary" size={24}/> <span className="text-gray-300">La Marzocco Espresso</span></div>
                      <div className="flex items-center gap-3"><ChefHat className="text-primary" size={24}/> <span className="text-gray-300">Commercial Oven</span></div>
                      <div className="flex items-center gap-3"><Car className="text-primary" size={24}/> <span className="text-gray-300">Valet Parking</span></div>
                      <div className="flex items-center gap-3"><FileText className="text-primary" size={24}/> <span className="text-gray-300">POS System</span></div>
                    </div>
                  </motion.div>
                )}

              </AnimatePresence>
            </div>
            
          </div>

          {/* Right Column (Sticky Sidebar Lead Form) */}
          <div className="w-full lg:w-96 shrink-0">
            <div className="sticky top-28 space-y-6">
              
              {/* Lead Form Card */}
              <div className="glass-panel p-6 bg-dark-800/80 border border-primary/20 shadow-glow">
                <h3 className="text-xl font-display font-bold text-white mb-2">Interested?</h3>
                <p className="text-gray-400 text-sm mb-6">Contact the seller directly or book a site visit.</p>
                
                <form onSubmit={handleSubmit(onLeadSubmit)} className="space-y-4">
                  <div>
                    <input {...register('name', { required: true })} type="text" placeholder="Your Name" className="w-full bg-dark-900 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:border-primary/50 outline-none transition-colors" />
                  </div>
                  <div>
                    <input {...register('phone', { required: true })} type="tel" placeholder="Phone Number" className="w-full bg-dark-900 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:border-primary/50 outline-none transition-colors" />
                  </div>
                  <div>
                    <input {...register('email', { required: true })} type="email" placeholder="Email Address" className="w-full bg-dark-900 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:border-primary/50 outline-none transition-colors" />
                  </div>
                  <div>
                    <textarea {...register('message', { required: true })} rows={3} placeholder="Hi, I am interested in this listing. Please contact me." className="w-full bg-dark-900 border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:border-primary/50 outline-none transition-colors resize-none"></textarea>
                  </div>
                  
                  {leadSuccess && (
                    <div className="p-3 rounded-xl bg-green-500/10 border border-green-500/20 text-green-400 text-sm text-center">
                      Inquiry sent successfully!
                    </div>
                  )}

                  <button 
                    type="submit" 
                    disabled={submitLeadMutation.isPending}
                    className="primary-button w-full flex justify-center items-center disabled:opacity-50"
                  >
                    {submitLeadMutation.isPending ? 'Sending...' : 'Send Inquiry'}
                  </button>
                </form>

                <div className="flex items-center gap-4 mt-4">
                  <button className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-[#25D366]/10 text-[#25D366] hover:bg-[#25D366]/20 transition-colors font-medium border border-[#25D366]/20 text-sm">
                    <MessageCircle size={18} /> WhatsApp
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 text-white hover:bg-white/10 transition-colors font-medium border border-white/10 text-sm">
                    <Phone size={18} /> Call
                  </button>
                </div>
                
                <button className="w-full mt-4 flex items-center justify-center gap-2 py-3 rounded-xl border border-primary text-primary hover:bg-primary/10 transition-colors font-medium text-sm">
                  <CalendarDays size={18} /> Book Site Visit
                </button>
              </div>

              {/* Seller Info Mini Card */}
              <div className="glass-panel p-5 bg-white/5 border border-white/5 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xl shrink-0">
                  {listing.seller?.name?.charAt(0) || 'S'}
                </div>
                <div>
                  <p className="text-white font-medium">{listing.seller?.name || 'Seller'}</p>
                  <p className="text-xs text-green-400 flex items-center gap-1">
                    {listing.seller?.verified && <CheckCircle2 size={12}/>} 
                    {listing.seller?.verified ? 'Verified Seller' : 'Unverified Seller'} • Member since {listing.seller?.memberSince || '2023'}
                  </p>
                </div>
              </div>

              {/* Report */}
              <button className="flex items-center gap-2 text-gray-500 hover:text-red-400 text-sm mx-auto transition-colors">
                <Flag size={14} /> Report this listing
              </button>

            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default ListingDetails;
