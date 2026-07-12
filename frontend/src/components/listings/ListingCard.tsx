import { Heart, MapPin, Users, Maximize2, ShieldCheck, Star, Share2, Repeat, Eye, TrendingUp, Wallet, Clock, Calendar, Eye as EyeIcon, Car, ChefHat } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '../../utils/api';
import { useState } from 'react';

interface ListingProps {
  id: number;
  title: string;
  location: string;
  price: string;
  revenue: string;
  image: string;
  isVerified?: boolean;
  isPremium?: boolean;
  profit?: string;
  roi?: string;
  rating?: number;
  reviews?: number;
  tags?: string[];
  sqft?: string;
  seats?: string;
  parking?: boolean;
  kitchen?: boolean;
  employees?: string;
  lease?: string;
  established?: string;
  lastUpdated?: string;
  views?: number;
}

const ListingCard = ({ 
  id, title, location, price, revenue, image, isVerified, isPremium,
  profit = "₹2.4L/mo",
  roi = "22 Months",
  rating = 4.9,
  reviews = 124,
  tags = ["Italian", "Bakery", "Coffee"],
  sqft = "2000",
  seats = "45",
  parking = true,
  kitchen = true,
  employees = "14",
  lease = "7 Years",
  established = "2018",
  lastUpdated = "2 Days Ago",
  views = 842
}: ListingProps) => {
  const queryClient = useQueryClient();
  const [hovered, setHovered] = useState(false);

  const { data: savedListings } = useQuery({
    queryKey: ['saved-listings'],
    queryFn: async () => {
      try {
        const res = await api.get('/listings/saved');
        return res.data;
      } catch (err) {
        return [];
      }
    },
    retry: false
  });

  const isSaved = savedListings?.some((l: any) => l.id === id) || false;
  const [localIsSaved, setLocalIsSaved] = useState<boolean | null>(null);
  const displayIsSaved = localIsSaved !== null ? localIsSaved : isSaved;

  const toggleSaveMutation = useMutation({
    mutationFn: async () => {
      await api.post(`/listings/${id}/save`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['saved-listings'] });
    }
  });

  const handleToggleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setLocalIsSaved(!displayIsSaved);
    toggleSaveMutation.mutate();
  };

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group bg-dark-800 rounded-2xl overflow-hidden border border-white/5 hover:border-white/20 transition-all duration-300 shadow-[0_4px_20px_rgb(0,0,0,0.3)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.5)] flex flex-col h-full relative"
    >
      <Link to={`/listing/${id}`} className="flex flex-col h-full cursor-pointer relative z-10">
        
        {/* Image & Badges Container */}
        <div className="relative h-56 overflow-hidden bg-black">
          <img 
            src={image} 
            alt={title} 
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 opacity-90 group-hover:opacity-100"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark-900/90 via-dark-900/20 to-transparent"></div>
          
          {/* Top Left: Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {isPremium && (
              <div className="bg-gradient-to-r from-primary to-yellow-200 text-dark-900 text-[10px] font-bold px-2.5 py-1 rounded shadow-lg uppercase tracking-wider flex items-center gap-1 w-fit">
                <Star size={10} className="fill-dark-900" /> Premium
              </div>
            )}
            {isVerified && (
              <div className="bg-blue-500/90 text-white text-[10px] font-bold px-2.5 py-1 rounded shadow-lg uppercase tracking-wider flex items-center gap-1 w-fit backdrop-blur-md">
                <ShieldCheck size={10} /> Verified
              </div>
            )}
          </div>

          {/* Top Right: Compare & Share */}
          <div className="absolute top-3 right-3 flex flex-col gap-2 z-20">
            <AnimatePresence>
              {hovered && (
                <motion.div
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  className="flex flex-col gap-2"
                >
                  <button 
                    onClick={(e) => { e.preventDefault(); e.stopPropagation(); }} 
                    className="w-8 h-8 rounded-full bg-black/40 hover:bg-black/80 backdrop-blur-md flex items-center justify-center text-white transition-colors shadow-lg"
                    title="Compare"
                  >
                    <Repeat size={14} />
                  </button>
                  <button 
                    onClick={(e) => { e.preventDefault(); e.stopPropagation(); }} 
                    className="w-8 h-8 rounded-full bg-black/40 hover:bg-black/80 backdrop-blur-md flex items-center justify-center text-white transition-colors shadow-lg"
                    title="Share"
                  >
                    <Share2 size={14} />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Quick View Overlay (Center) */}
          <AnimatePresence>
            {hovered && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-[2px] z-10"
              >
                <button 
                  onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
                  className="px-5 py-2.5 bg-white text-dark-900 rounded-full font-bold text-sm shadow-xl hover:scale-105 transition-transform flex items-center gap-2"
                >
                  <Eye size={16} /> Quick View
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bottom Left: Tags */}
          <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end">
            <div className="flex gap-1.5 flex-wrap">
              {tags.map((tag, i) => (
                <span key={i} className="text-[9px] bg-black/50 border border-white/10 backdrop-blur-md text-white px-2 py-0.5 rounded tracking-wide">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Highly Dense Information Body */}
        <div className="p-4 flex-1 flex flex-col bg-dark-800">
          
          {/* Header Row: Title & Rating */}
          <div className="flex justify-between items-start mb-1">
            <h3 className="text-lg font-bold font-display text-white group-hover:text-primary transition-colors truncate pr-2 leading-tight">{title}</h3>
            <div className="flex flex-col items-end shrink-0">
              <div className="flex items-center gap-0.5 text-yellow-400">
                <Star size={12} className="fill-yellow-400" />
                <span className="text-xs font-bold">{rating}</span>
              </div>
              <span className="text-[9px] text-gray-500">({reviews} Reviews)</span>
            </div>
          </div>
          
          {/* Location */}
          <div className="flex items-center gap-1 text-[11px] text-gray-400 mb-4">
            <MapPin size={10} className="text-primary" />
            <span className="truncate">{location}</span>
          </div>

          {/* Financials Grid */}
          <div className="grid grid-cols-2 gap-3 mb-4 bg-dark-900/50 rounded-lg p-3 border border-white/5">
            <div className="col-span-2 border-b border-white/5 pb-2 mb-1 flex justify-between items-end">
              <div>
                <p className="text-[9px] text-gray-500 uppercase tracking-widest font-bold mb-0.5">Investment Required</p>
                <p className="text-xl font-display font-bold text-primary leading-none">₹{price}</p>
              </div>
              <div className="text-right">
                <p className="text-[9px] text-gray-500 uppercase tracking-widest font-bold mb-0.5">ROI</p>
                <p className="text-sm font-bold text-green-400 leading-none">{roi}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-white/5 rounded text-gray-300"><TrendingUp size={10} /></div>
              <div>
                <p className="text-[9px] text-gray-500 font-bold leading-none">Revenue</p>
                <p className="text-[11px] font-bold text-white mt-0.5">₹{revenue}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-white/5 rounded text-gray-300"><Wallet size={10} /></div>
              <div>
                <p className="text-[9px] text-gray-500 font-bold leading-none">Profit</p>
                <p className="text-[11px] font-bold text-white mt-0.5">{profit}</p>
              </div>
            </div>
          </div>

          {/* Features Grid (6 items) */}
          <div className="grid grid-cols-3 gap-y-3 gap-x-2 text-[10px] text-gray-300 mb-4 font-medium">
            <div className="flex items-center gap-1.5"><Maximize2 size={12} className="text-primary/70" /> {sqft} sqft</div>
            <div className="flex items-center gap-1.5"><Users size={12} className="text-primary/70" /> {seats} Seats</div>
            <div className="flex items-center gap-1.5"><Users size={12} className="text-primary/70" /> Emp: {employees}</div>
            <div className="flex items-center gap-1.5"><Clock size={12} className="text-primary/70" /> Lease: {lease}</div>
            {parking && <div className="flex items-center gap-1.5"><Car size={12} className="text-primary/70" /> Parking</div>}
            {kitchen && <div className="flex items-center gap-1.5"><ChefHat size={12} className="text-primary/70" /> Eqp. Kitchen</div>}
          </div>

          <div className="border-t border-white/5 pt-3 mb-4 flex justify-between items-center text-[9px] text-gray-500 font-medium">
            <div className="flex items-center gap-1"><Calendar size={10} /> Est. {established}</div>
            <div className="flex items-center gap-1"><Clock size={10} /> {lastUpdated}</div>
            <div className="flex items-center gap-1"><EyeIcon size={10} /> {views} Views</div>
          </div>

          {/* Footer Actions */}
          <div className="mt-auto flex gap-2 pt-1 relative z-20">
            <button 
              onClick={handleToggleSave}
              className={`w-10 h-10 rounded-lg flex items-center justify-center border transition-all ${
                displayIsSaved 
                  ? 'bg-primary/20 border-primary/50 text-primary' 
                  : 'bg-white/5 border-white/10 text-white hover:border-primary/50 hover:text-primary'
              }`}
              title="Save"
            >
              <Heart size={16} className={displayIsSaved ? 'fill-primary' : ''} />
            </button>
            <button 
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
              className="flex-1 rounded-lg bg-primary text-dark-900 font-bold text-sm hover:bg-yellow-400 transition-colors shadow-[0_0_15px_rgba(255,184,0,0.3)] hover:shadow-[0_0_20px_rgba(255,184,0,0.5)] flex items-center justify-center"
            >
              Contact Seller
            </button>
          </div>
        </div>

      </Link>
    </motion.div>
  );
};

export default ListingCard;
