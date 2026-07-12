import { Heart } from 'lucide-react';
import { motion } from 'framer-motion';

const MOCK_FAVORITES = [
  { id: 1, title: 'The Artisanal Roastery', price: '₹45L', location: 'Koramangala, Bangalore', image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=400&auto=format&fit=crop' },
  { id: 2, title: 'Urban Cafe & Bakery', price: '₹85L', location: 'Bandra West, Mumbai', image: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?q=80&w=400&auto=format&fit=crop' }
];

const Favorites = () => {
  return (
    <div className="space-y-6">
      <div className="mb-8">
        <h2 className="text-2xl font-display font-bold text-white">Saved Favorites</h2>
        <p className="text-gray-400 text-sm">Cafes and listings you have bookmarked.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_FAVORITES.map((listing, i) => (
          <motion.div 
            key={listing.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="bg-dark-800 rounded-xl overflow-hidden border border-white/5 hover:border-white/20 transition-all flex flex-col group"
          >
            <div className="h-48 w-full overflow-hidden relative">
              <img src={listing.image} alt={listing.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <button className="absolute top-3 right-3 p-2 bg-black/50 backdrop-blur-md rounded-full text-primary hover:bg-primary/20 transition-colors">
                <Heart size={18} className="fill-primary" />
              </button>
            </div>
            <div className="p-5 flex flex-col flex-1">
              <h4 className="text-white font-bold text-lg mb-1 truncate">{listing.title}</h4>
              <p className="text-gray-400 text-sm mb-3">{listing.location}</p>
              <p className="text-primary font-bold text-lg mb-4">{listing.price}</p>
              
              <div className="mt-auto flex gap-2">
                <button className="flex-1 py-2 rounded-lg bg-primary/20 text-primary font-medium text-sm hover:bg-primary/30 transition-colors">
                  View Details
                </button>
                <button className="flex-1 py-2 rounded-lg bg-white/5 text-white font-medium text-sm hover:bg-white/10 transition-colors">
                  Contact
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Favorites;
