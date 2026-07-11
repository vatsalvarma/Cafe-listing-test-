import Hero from '../components/home/Hero';
import ListingCard from '../components/listings/ListingCard';
import { ArrowRight, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import api from '../utils/api';

const MOCK_LISTINGS = [
  {
    id: 1,
    title: "The Artisanal Roastery",
    location: "Koramangala, Bangalore",
    price: "45,00,000",
    revenue: "8,50,000",
    image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=1000&auto=format&fit=crop",
    isPremium: true,
    isVerified: true
  },
  {
    id: 2,
    title: "Urban Cafe & Bakery",
    location: "Bandra West, Mumbai",
    price: "85,00,000",
    revenue: "15,00,000",
    image: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?q=80&w=1000&auto=format&fit=crop",
    isPremium: true,
    isVerified: true
  },
  {
    id: 3,
    title: "Cloud Kitchen Hub",
    location: "Hitech City, Hyderabad",
    price: "25,00,000",
    revenue: "5,20,000",
    image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=1000&auto=format&fit=crop",
    isVerified: true
  }
];

const Home = () => {
  const { data: listings, isLoading } = useQuery({
    queryKey: ['listings'],
    queryFn: async () => {
      const res = await api.get('/listings');
      return res.data;
    }
  });

  // Use real listings if available, otherwise fallback to mock for display
  const displayListings = listings?.length > 0 ? listings.map((l: any, idx: number) => ({
    id: l.id,
    title: l.title,
    location: l.city?.name ? `${l.city.name}` : "Unknown Location",
    price: l.price?.toString() || "N/A",
    revenue: l.monthlyRevenue?.toString() || "N/A",
    image: idx === 0 ? "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=1000&auto=format&fit=crop" 
         : idx === 1 ? "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?q=80&w=1000&auto=format&fit=crop"
         : "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=1000&auto=format&fit=crop",
    isPremium: l.isPremium,
    isVerified: l.isVerified
  })) : MOCK_LISTINGS;

  return (
    <div className="min-h-screen bg-dark-900">
      <Hero />
      
      {/* Featured Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-bold font-display text-white mb-4"
            >
              Premium <span className="text-primary">Acquisitions</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-gray-400 text-lg max-w-xl"
            >
              Discover hand-picked, highly profitable cafe and restaurant businesses available for immediate acquisition.
            </motion.p>
          </div>
          
          <button className="hidden md:flex items-center gap-2 text-primary hover:text-white transition-colors font-medium pb-2 border-b border-primary/30 hover:border-white">
            View All Listings <ArrowRight size={18} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {isLoading ? (
            <div className="col-span-1 md:col-span-2 lg:col-span-3 flex justify-center py-20">
              <Loader2 className="animate-spin text-primary" size={48} />
            </div>
          ) : (
            displayListings.map((listing: any, i: number) => (
              <motion.div
                key={listing.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.8, ease: "easeOut" }}
              >
                <ListingCard {...listing} />
              </motion.div>
            ))
          )}
        </div>
        
        <div className="mt-12 flex justify-center md:hidden">
          <button className="flex items-center gap-2 text-primary font-medium py-3 px-6 rounded-full border border-primary/30">
            View All Listings <ArrowRight size={18} />
          </button>
        </div>
      </section>

      {/* Stats/Marquee Section */}
      <section className="py-20 border-y border-white/5 bg-dark-800 overflow-hidden relative">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { label: 'Active Listings', value: '1,240+' },
              { label: 'Total Value', value: '₹500Cr+' },
              { label: 'Successful Deals', value: '850+' },
              { label: 'Verified Buyers', value: '12k+' }
            ].map((stat, i) => (
              <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm">
                <div className="text-3xl md:text-4xl font-bold text-accent mb-2">{stat.value}</div>
                <div className="text-sm text-gray-400 font-medium uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Footer minimal */}
      <footer className="py-12 border-t border-white/5 text-center text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} CAFE MARKET. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Home;
