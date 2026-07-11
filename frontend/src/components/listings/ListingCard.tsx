import { Heart, MapPin, Users, Maximize2, ShieldCheck, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

interface ListingProps {
  id: number;
  title: string;
  location: string;
  price: string;
  revenue: string;
  image: string;
  isVerified?: boolean;
  isPremium?: boolean;
}

const ListingCard = ({ id, title, location, price, revenue, image, isVerified, isPremium }: ListingProps) => {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="group bg-dark-800 rounded-2xl overflow-hidden border border-white/5 hover:border-primary/30 transition-all duration-300 shadow-lg hover:shadow-glow flex flex-col h-full"
    >
      <Link to={`/listing/${id}`} className="flex flex-col h-full cursor-pointer">
      <div className="relative h-64 overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 to-transparent opacity-80"></div>
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {isPremium && (
            <div className="bg-gradient-to-r from-primary to-accent text-dark-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1">
              <Star size={12} fill="currentColor" /> Premium
            </div>
          )}
          {isVerified && (
            <div className="bg-green-500/20 text-green-400 border border-green-500/30 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1 backdrop-blur-md">
              <ShieldCheck size={12} /> Verified
            </div>
          )}
        </div>

        <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-dark-900/40 backdrop-blur-md flex items-center justify-center border border-white/10 text-white hover:text-primary hover:bg-white/10 transition-colors">
          <Heart size={20} />
        </button>

        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-xl font-bold font-display text-white mb-1 group-hover:text-primary transition-colors">{title}</h3>
          <div className="flex items-center gap-2 text-sm text-gray-300">
            <MapPin size={14} className="text-primary" />
            {location}
          </div>
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col">
        <div className="flex justify-between items-center mb-6 pb-6 border-b border-white/5">
          <div>
            <p className="text-sm text-gray-400 mb-1 font-medium">Asking Price</p>
            <p className="text-2xl font-bold text-white">₹{price}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-400 mb-1 font-medium">Monthly Rev.</p>
            <p className="text-lg font-bold text-accent">₹{revenue}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 text-sm text-gray-400 mb-6">
          <div className="flex items-center gap-2">
            <Maximize2 size={16} className="text-primary" />
            1,200 Sq.Ft
          </div>
          <div className="flex items-center gap-2">
            <Users size={16} className="text-primary" />
            45 Seating
          </div>
        </div>

        <button className="w-full mt-auto py-3 rounded-xl border border-white/10 bg-white/5 hover:bg-primary text-white font-semibold transition-all duration-300 group-hover:shadow-glow">
          View Details
        </button>
      </div>
      </Link>
    </motion.div>
  );
};

export default ListingCard;
