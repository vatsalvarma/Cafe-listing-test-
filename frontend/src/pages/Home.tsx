import Hero from '../components/home/Hero';
import ShowcaseVideos from '../components/home/ShowcaseVideos';
import ListingCard from '../components/listings/ListingCard';
import { ArrowRight, Loader2, TrendingUp, BarChart3, Building2, MapPin, CheckCircle2, ChevronDown, Download, Star, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import api from '../utils/api';
import { useState } from 'react';

const MOCK_LISTINGS = [
  {
    id: 1, title: "The Artisanal Roastery", location: "Koramangala, Bangalore", price: "45,00,000", revenue: "8,50,000", profit: "2,40,000", roi: "18 Months",
    image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=1000&auto=format&fit=crop", isPremium: true, isVerified: true, rating: 4.9, reviews: 312, tags: ["Specialty Coffee", "Bakery"], sqft: "1800", seats: "60", parking: true, kitchen: true, employees: "12", lease: "5 Years", established: "2019", views: 1205
  },
  {
    id: 2, title: "Urban Cafe & Bistro", location: "Bandra West, Mumbai", price: "85,00,000", revenue: "15,00,000", profit: "4,20,000", roi: "20 Months",
    image: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?q=80&w=1000&auto=format&fit=crop", isPremium: true, isVerified: true, rating: 4.8, reviews: 428, tags: ["Bistro", "Italian"], sqft: "2500", seats: "90", parking: true, kitchen: true, employees: "24", lease: "8 Years", established: "2017", views: 2450
  },
  {
    id: 3, title: "Cloud Kitchen Hub", location: "Hitech City, Hyderabad", price: "25,00,000", revenue: "5,20,000", profit: "1,50,000", roi: "16 Months",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=1000&auto=format&fit=crop", isVerified: true, rating: 4.6, reviews: 156, tags: ["Cloud Kitchen", "Delivery"], sqft: "800", seats: "0", parking: false, kitchen: true, employees: "8", lease: "3 Years", established: "2021", views: 890
  }
];

const FAQS = [
  { q: "How are cafes verified on the platform?", a: "Every listing undergoes a rigorous 4-step verification process including physical inspection, document auditing (FSSAI, GST, Lease), financial verification of P&L statements for the last 12 months, and seller identity checks." },
  { q: "What is the typical ROI for premium cafes?", a: "Depending on the location and operational efficiency, our premium listings generally yield a full Return on Investment within 18 to 28 months. Fast-casual concepts often see quicker returns." },
  { q: "Do you assist with the legal transfer?", a: "Yes. Our premium concierge service includes end-to-end legal support, drafting of transfer deeds, lease reassignment negotiations, and escrow payment protection." },
];

const Home = () => {
  const { data: listings, isLoading } = useQuery({
    queryKey: ['listings'],
    queryFn: async () => {
      const res = await api.get('/listings');
      return res.data;
    }
  });

  const displayListings = listings?.length > 0 ? listings.slice(0,6).map((l: any, idx: number) => ({
    ...l,
    location: l.city?.name ? `${l.city.name}` : "Unknown Location",
    price: l.price?.toString() || "N/A",
    revenue: l.monthlyRevenue?.toString() || "N/A",
    image: idx === 0 ? "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=1000&auto=format&fit=crop" 
         : idx === 1 ? "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?q=80&w=1000&auto=format&fit=crop"
         : "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=1000&auto=format&fit=crop",
  })) : MOCK_LISTINGS;

  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-black text-gray-300 font-sans selection:bg-primary/30">
      <Hero />
      
      {/* Live Marketplace Statistics (Ticker style underneath Hero) */}
      <div className="w-full bg-dark-900 border-b border-white/5 py-3 overflow-hidden flex items-center justify-center gap-8 text-xs font-bold tracking-widest uppercase text-gray-500">
        <span className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" /> Live Metrics</span>
        <span>•</span>
        <span className="text-white">1,240+ Active Listings</span>
        <span>•</span>
        <span className="text-primary">₹520Cr+ Transaction Volume</span>
        <span>•</span>
        <span className="text-white">850+ Deals Closed</span>
        <span>•</span>
        <span className="text-white">Avg. ROI 21 Months</span>
      </div>

      <ShowcaseVideos />

      {/* Market Insights & Categories (Bento Grid) */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-3/4 bg-primary/10 blur-[120px] rounded-full pointer-events-none z-0"></div>
        
        <div className="relative z-10 mb-12">
          <h2 className="text-4xl md:text-5xl font-bold font-display text-white tracking-tight mb-4">Market <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-yellow-200">Intelligence</span></h2>
          <p className="text-gray-400 max-w-xl text-lg">Real-time data and trending categories empowering smarter acquisitions.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 relative z-10">
          {/* Main Insight Card */}
          <motion.div whileHover={{ scale: 0.98 }} className="col-span-1 md:col-span-2 lg:col-span-2 row-span-2 bg-dark-800 rounded-3xl p-8 border border-white/5 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-20 group-hover:opacity-40 transition-opacity"><BarChart3 size={120} /></div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-6">
              <TrendingUp size={14} /> High Demand
            </div>
            <h3 className="text-3xl font-bold text-white mb-2">Cloud Kitchens</h3>
            <p className="text-gray-400 mb-8 max-w-sm">Experiencing a 314% YoY growth in acquisition volume. Average ROI currently tracking at 14 months.</p>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-dark-900/50 p-4 rounded-2xl border border-white/5">
                <p className="text-xs text-gray-500 font-bold uppercase">Avg Valuation</p>
                <p className="text-2xl font-bold text-white mt-1">₹35L</p>
              </div>
              <div className="bg-dark-900/50 p-4 rounded-2xl border border-white/5">
                <p className="text-xs text-gray-500 font-bold uppercase">Market Share</p>
                <p className="text-2xl font-bold text-primary mt-1">42%</p>
              </div>
            </div>
          </motion.div>

          {/* Category Cards */}
          <motion.div whileHover={{ y: -5 }} className="bg-gradient-to-br from-dark-800 to-dark-900 rounded-3xl p-6 border border-white/5 flex flex-col justify-between cursor-pointer hover:border-primary/50 transition-colors">
            <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white mb-4"><Building2 size={24} /></div>
            <div>
              <h4 className="text-xl font-bold text-white">Premium Cafes</h4>
              <p className="text-sm text-gray-400 mt-1">245 Active Listings</p>
            </div>
          </motion.div>

          <motion.div whileHover={{ y: -5 }} className="bg-gradient-to-br from-dark-800 to-dark-900 rounded-3xl p-6 border border-white/5 flex flex-col justify-between cursor-pointer hover:border-primary/50 transition-colors">
            <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white mb-4"><MapPin size={24} /></div>
            <div>
              <h4 className="text-xl font-bold text-white">Drive-Thrus</h4>
              <p className="text-sm text-gray-400 mt-1">89 Active Listings</p>
            </div>
          </motion.div>

          {/* Small Stat Card */}
          <motion.div whileHover={{ y: -5 }} className="col-span-1 md:col-span-2 lg:col-span-2 bg-primary text-dark-900 rounded-3xl p-6 flex items-center justify-between cursor-pointer">
            <div>
              <h4 className="text-2xl font-bold font-display leading-tight mb-1">Franchise Opportunities</h4>
              <p className="text-dark-900/80 font-medium text-sm">Turnkey solutions with established brands.</p>
            </div>
            <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center shadow-xl">
              <ArrowUpRight size={28} />
            </div>
          </motion.div>
        </div>
      </section>
      
      {/* Premium Acquisitions (Grid of dense cards) */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-white/5">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-4">
              <Star size={14} className="fill-primary" /> Verified Assets
            </div>
            <h2 className="text-4xl md:text-5xl font-bold font-display text-white tracking-tight mb-4">
              Premium <span className="text-gray-500">Acquisitions</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-xl">
              Institutional-grade assets pre-vetted for financial performance and compliance.
            </p>
          </div>
          <button className="flex items-center gap-2 text-white bg-white/5 hover:bg-white/10 px-6 py-3 rounded-full transition-colors font-bold text-sm border border-white/10">
            View All Marketplace <ArrowRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading ? (
            Array(3).fill(0).map((_, i) => (
              <div key={i} className="h-[500px] rounded-2xl bg-dark-800 animate-pulse border border-white/5 flex flex-col">
                <div className="h-56 bg-white/5 w-full"></div>
                <div className="p-6 flex-1 flex flex-col gap-4">
                  <div className="h-6 bg-white/5 rounded w-3/4"></div>
                  <div className="h-4 bg-white/5 rounded w-1/2"></div>
                  <div className="h-24 bg-white/5 rounded w-full mt-4"></div>
                </div>
              </div>
            ))
          ) : (
            displayListings.map((listing: any, i: number) => (
              <motion.div
                key={listing.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: "easeOut" }}
                className="h-full"
              >
                <ListingCard {...listing} />
              </motion.div>
            ))
          )}
        </div>
      </section>

      {/* Recently Sold / Success Metrics */}
      <section className="py-20 bg-dark-900 border-y border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold font-display text-white mb-4">Recently Transacted</h2>
            <p className="text-gray-400 max-w-2xl">A glimpse into the velocity of our marketplace. High-quality assets don't stay listed for long.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <motion.div key={i} whileHover={{ y: -5 }} className="bg-dark-800 p-6 rounded-3xl border border-white/5 relative overflow-hidden">
                <div className="absolute top-4 right-4 bg-green-500/20 text-green-400 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider">Sold in 14 Days</div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-white/5 bg-[url('https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=200&h=200&fit=crop')] bg-cover"></div>
                  <div>
                    <h4 className="text-white font-bold text-lg">Boutique Roastery</h4>
                    <p className="text-gray-500 text-xs flex items-center gap-1"><MapPin size={10} /> Delhi NCR</p>
                  </div>
                </div>
                <div className="flex justify-between items-center border-t border-white/5 pt-4">
                  <div>
                    <p className="text-[10px] text-gray-500 uppercase font-bold">Closing Price</p>
                    <p className="text-lg font-bold text-white">₹1.2Cr</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-gray-500 uppercase font-bold">Yield</p>
                    <p className="text-sm font-bold text-primary">32% ARR</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Download App CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-dark-900 to-dark-900 z-0"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="md:w-1/2">
            <h2 className="text-4xl md:text-5xl font-bold font-display text-white leading-tight mb-6">
              Acquire businesses from your pocket.
            </h2>
            <p className="text-gray-300 text-lg mb-8 max-w-md">
              Download the Cafe Market app to get instant push notifications for new verified listings, chat directly with sellers, and manage due diligence securely.
            </p>
            <div className="flex gap-4">
              <button className="bg-white text-dark-900 px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:scale-105 transition-transform shadow-xl">
                <Download size={20} /> App Store
              </button>
              <button className="bg-dark-800 text-white border border-white/10 px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-white/5 transition-colors">
                <Download size={20} /> Google Play
              </button>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center relative">
            <div className="w-64 h-[500px] bg-dark-900 border-[8px] border-dark-800 rounded-[3rem] shadow-2xl relative overflow-hidden transform rotate-12 hover:rotate-0 transition-transform duration-700">
              <div className="absolute top-0 w-full h-6 bg-dark-800 flex justify-center"><div className="w-20 h-4 bg-black rounded-b-xl"></div></div>
              <img src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover opacity-50" alt="App Screen" />
              <div className="absolute inset-0 flex items-center justify-center flex-col p-6 text-center">
                <Star className="text-primary mb-4" size={48} />
                <h3 className="text-white font-bold text-xl">Exclusive App Deals</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold font-display text-white mb-4">Frequently Asked Questions</h2>
          <p className="text-gray-400">Everything you need to know about the acquisition process.</p>
        </div>
        <div className="space-y-4">
          {FAQS.map((faq, i) => (
            <div key={i} className="border border-white/5 bg-dark-800/50 rounded-2xl overflow-hidden transition-colors hover:border-white/10">
              <button 
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
              >
                <span className="font-bold text-white pr-4">{faq.q}</span>
                <ChevronDown className={`shrink-0 text-primary transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`} size={20} />
              </button>
              <AnimatePresence>
                {openFaq === i && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="px-6 pb-5 text-sm text-gray-400 leading-relaxed"
                  >
                    {faq.a}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>
      
      {/* Enterprise Footer */}
      <footer className="bg-dark-900 border-t border-white/5 pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 mb-16">
            <div className="col-span-2 lg:col-span-2">
              <h3 className="text-2xl font-bold font-display text-white mb-4">CAFE <span className="text-primary">MARKET</span></h3>
              <p className="text-sm text-gray-500 max-w-sm mb-6">The premier destination for acquiring and selling high-yield culinary establishments across India. Institutional-grade verification. Seamless transactions.</p>
              <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-wider">
                <ShieldCheck size={16} className="text-primary" /> Bank-grade Security
              </div>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Platform</h4>
              <ul className="space-y-3 text-sm text-gray-500">
                <li><a href="#" className="hover:text-primary transition-colors">Browse Listings</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Sell Your Cafe</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Market Intelligence</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Valuation Tool</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Company</h4>
              <ul className="space-y-3 text-sm text-gray-500">
                <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Concierge Services</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Legal</h4>
              <ul className="space-y-3 text-sm text-gray-500">
                <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Escrow Guidelines</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-600 font-medium">
            <p>&copy; {new Date().getFullYear()} CAFE MARKET ENTERPRISES. ALL RIGHTS RESERVED.</p>
            <div className="flex gap-4">
              <span>DESIGNED FOR PERFORMANCE.</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
