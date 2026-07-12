import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, MapPin, Filter, SlidersHorizontal, ArrowRight,
  Heart, Share2, Repeat, Eye, Star, BadgeCheck, Users, 
  Armchair, Coffee, TrendingUp, Wallet
} from 'lucide-react';
import { Link } from 'react-router-dom';

const MOCK_CAFES = [
  {
    id: 1,
    name: "The Rustic Bean",
    location: "Koramangala, Bangalore",
    city: "Bangalore",
    price: 4500000,
    priceStr: "₹45L",
    revenue: "₹12L/mo",
    profit: "₹3.5L/mo",
    visitors: "4.2K",
    seating: "45",
    cuisine: "Continental",
    rating: 4.8,
    reviews: 124,
    type: "Independent",
    verified: true,
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=600&auto=format&fit=crop",
    tags: ["High Footfall", "Fully Furnished"]
  },
  {
    id: 2,
    name: "Urban Brew Co.",
    location: "Bandra West, Mumbai",
    city: "Mumbai",
    price: 8500000,
    priceStr: "₹85L",
    revenue: "₹25L/mo",
    profit: "₹8.2L/mo",
    visitors: "8.5K",
    seating: "80",
    cuisine: "Artisan Coffee",
    rating: 4.9,
    reviews: 312,
    type: "Franchise",
    verified: true,
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=600&auto=format&fit=crop",
    tags: ["Prime Location", "Established Brand"]
  },
  {
    id: 3,
    name: "Cloud Kitchen Central",
    location: "HSR Layout, Bangalore",
    city: "Bangalore",
    price: 2500000,
    priceStr: "₹25L",
    revenue: "₹8L/mo",
    profit: "₹2.1L/mo",
    visitors: "N/A",
    seating: "0",
    cuisine: "Multi-cuisine",
    rating: 4.2,
    reviews: 89,
    type: "Cloud Kitchen",
    verified: false,
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=600&auto=format&fit=crop",
    tags: ["Delivery Only", "Low Overhead"]
  },
  {
    id: 4,
    name: "Cafe Mocha",
    location: "Connaught Place, Delhi",
    city: "Delhi",
    price: 12000000,
    priceStr: "₹1.2Cr",
    revenue: "₹35L/mo",
    profit: "₹12L/mo",
    visitors: "12K",
    seating: "120",
    cuisine: "Cafe & Desserts",
    rating: 4.7,
    reviews: 450,
    type: "Independent",
    verified: true,
    image: "https://images.unsplash.com/photo-1525610553991-2bede1a236e2?q=80&w=600&auto=format&fit=crop",
    tags: ["Heritage Building", "Premium"]
  },
  {
    id: 5,
    name: "Sunset Roasters",
    location: "Indiranagar, Bangalore",
    city: "Bangalore",
    price: 6000000,
    priceStr: "₹60L",
    revenue: "₹15L/mo",
    profit: "₹4.5L/mo",
    visitors: "5.1K",
    seating: "60",
    cuisine: "Specialty Coffee",
    rating: 4.6,
    reviews: 178,
    type: "Independent",
    verified: true,
    image: "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?q=80&w=600&auto=format&fit=crop",
    tags: ["Artisan", "Loyal Customer Base"]
  },
  {
    id: 6,
    name: "The Daily Grind",
    location: "Andheri West, Mumbai",
    city: "Mumbai",
    price: 5500000,
    priceStr: "₹55L",
    revenue: "₹14L/mo",
    profit: "₹3.8L/mo",
    visitors: "6.2K",
    seating: "40",
    cuisine: "Bistro",
    rating: 4.4,
    reviews: 205,
    type: "Franchise",
    verified: false,
    image: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=600&auto=format&fit=crop",
    tags: ["Turnkey", "High Visibility"]
  }
];

const ExploreListings = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [selectedCity, setSelectedCity] = useState("All");
  const [maxPrice, setMaxPrice] = useState<number>(20000000);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  // Filtering Logic
  const filteredCafes = useMemo(() => {
    let result = MOCK_CAFES;

    if (searchTerm) {
      result = result.filter(cafe => 
        cafe.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        cafe.location.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedType !== "All") {
      result = result.filter(cafe => cafe.type === selectedType);
    }

    if (selectedCity !== "All") {
      result = result.filter(cafe => cafe.city === selectedCity);
    }

    if (maxPrice < 20000000) {
      result = result.filter(cafe => cafe.price <= maxPrice);
    }

    return result;
  }, [searchTerm, selectedType, selectedCity, maxPrice]);

  return (
    <div className="min-h-screen bg-dark-900 pt-24 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="mb-10 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4">
            Explore <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-yellow-200">Premium Cafes</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Find the perfect culinary business to invest in. Filter by location, revenue, and type to discover your next venture.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="bg-dark-800 border border-white/10 rounded-2xl p-4 mb-10 shadow-2xl flex flex-col md:flex-row gap-4 items-center relative z-20">
          
          <div className="flex-1 w-full relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Search cafe name or location..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white focus:outline-none focus:border-primary/50 transition-colors"
            />
          </div>

          <div className="w-full md:w-auto flex gap-4">
            <select 
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="flex-1 md:w-40 bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-primary/50 appearance-none cursor-pointer"
            >
              <option value="All" className="bg-dark-800">All Cities</option>
              <option value="Bangalore" className="bg-dark-800">Bangalore</option>
              <option value="Mumbai" className="bg-dark-800">Mumbai</option>
              <option value="Delhi" className="bg-dark-800">Delhi</option>
            </select>

            <select 
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="flex-1 md:w-48 bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-primary/50 appearance-none cursor-pointer"
            >
              <option value="All" className="bg-dark-800">All Types</option>
              <option value="Independent" className="bg-dark-800">Independent</option>
              <option value="Franchise" className="bg-dark-800">Franchise</option>
              <option value="Cloud Kitchen" className="bg-dark-800">Cloud Kitchen</option>
            </select>

            {/* Price Scroll Bar */}
            <div className="flex-1 md:w-64 bg-white/5 border border-white/10 rounded-xl py-2 px-4 flex flex-col justify-center relative">
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs text-gray-400 font-medium">Max Price</span>
                <span className="text-sm font-bold text-primary">
                  {maxPrice >= 20000000 ? "Any" : `₹${(maxPrice / 100000).toFixed(0)}L`}
                </span>
              </div>
              <input 
                type="range" 
                min="1000000" 
                max="20000000" 
                step="500000"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full h-1.5 bg-dark-900 rounded-lg appearance-none cursor-pointer accent-primary"
              />
            </div>
          </div>
        </div>

        {/* Results Grid - Airbnb / Zillow Style Information Dense Cards */}
        {filteredCafes.length === 0 ? (
          <div className="text-center py-20 bg-white/5 border border-white/10 rounded-2xl">
            <Filter className="mx-auto text-gray-500 mb-4" size={48} />
            <h3 className="text-xl font-semibold text-white mb-2">No cafes found</h3>
            <p className="text-gray-400">Try adjusting your filters or search term.</p>
            <button 
              onClick={() => {
                setSearchTerm("");
                setSelectedCity("All");
                setSelectedType("All");
                setMaxPrice(20000000);
              }}
              className="mt-6 px-6 py-2 bg-primary/20 text-primary rounded-lg font-medium hover:bg-primary/30 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCafes.map((cafe, index) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                key={cafe.id}
                onMouseEnter={() => setHoveredCard(cafe.id)}
                onMouseLeave={() => setHoveredCard(null)}
                className="bg-dark-800 rounded-2xl border border-white/10 overflow-hidden hover:shadow-[0_8px_30px_rgb(0,0,0,0.5)] hover:border-white/20 transition-all duration-300 group flex flex-col h-full"
              >
                {/* Image & Badges Section */}
                <div className="relative h-52 overflow-hidden bg-black cursor-pointer">
                  <img 
                    src={cafe.image} 
                    alt={cafe.name} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                  />
                  
                  {/* Top Left: Verified Badge */}
                  {cafe.verified && (
                    <div className="absolute top-3 left-3 bg-blue-500/90 backdrop-blur-md px-2.5 py-1 rounded shadow flex items-center gap-1.5 text-xs font-bold text-white uppercase tracking-wide">
                      <BadgeCheck size={14} /> Verified
                    </div>
                  )}

                  {/* Top Right: Actions */}
                  <div className="absolute top-3 right-3 flex flex-col gap-2 transition-all duration-300">
                    <button className="p-2 bg-black/40 hover:bg-black/80 backdrop-blur-md rounded-full text-white transition-colors" title="Save to Favorites">
                      <Heart size={16} />
                    </button>
                    <AnimatePresence>
                      {hoveredCard === cafe.id && (
                        <motion.div
                          initial={{ opacity: 0, x: 10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 10 }}
                          className="flex flex-col gap-2"
                        >
                          <button className="p-2 bg-black/40 hover:bg-black/80 backdrop-blur-md rounded-full text-white transition-colors" title="Share">
                            <Share2 size={16} />
                          </button>
                          <button className="p-2 bg-black/40 hover:bg-black/80 backdrop-blur-md rounded-full text-white transition-colors" title="Compare">
                            <Repeat size={16} />
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Center Hover Action: Quick View */}
                  <AnimatePresence>
                    {hoveredCard === cafe.id && (
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-[2px]"
                      >
                        <Link to={`/listing/${cafe.id}`} className="px-5 py-2.5 bg-white text-dark-900 rounded-full font-bold text-sm shadow-xl hover:scale-105 transition-transform flex items-center gap-2">
                          <Eye size={16} /> Quick View
                        </Link>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Bottom Type Badge */}
                  <div className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-md px-2.5 py-1 rounded text-xs font-semibold text-gray-200">
                    {cafe.type}
                  </div>
                  
                  {/* Image counter (mock) */}
                  <div className="absolute bottom-3 right-3 bg-black/70 backdrop-blur-md px-2 py-1 rounded text-xs font-medium text-white flex items-center gap-1">
                    1/5
                  </div>
                </div>
                
                {/* Information Dense Body */}
                <div className="p-4 flex flex-col flex-1">
                  
                  {/* Title & Rating */}
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="text-lg font-bold text-white group-hover:text-primary transition-colors truncate pr-2">{cafe.name}</h3>
                    <div className="flex items-center gap-1 bg-white/5 px-1.5 py-0.5 rounded text-xs shrink-0">
                      <Star size={12} className="text-yellow-400 fill-yellow-400" />
                      <span className="font-bold text-white">{cafe.rating}</span>
                      <span className="text-gray-500">({cafe.reviews})</span>
                    </div>
                  </div>
                  
                  {/* Location & Cuisine */}
                  <div className="flex items-center gap-3 text-gray-400 text-xs mb-4">
                    <div className="flex items-center gap-1 truncate">
                      <MapPin size={12} className="text-primary" />
                      <span className="truncate">{cafe.location}</span>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <Coffee size={12} className="text-primary" />
                      <span>{cafe.cuisine}</span>
                    </div>
                  </div>

                  {/* 4-Point Data Grid */}
                  <div className="grid grid-cols-2 gap-y-3 gap-x-2 mb-4 bg-dark-900/50 p-3 rounded-lg border border-white/5">
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 bg-green-500/10 rounded text-green-400"><TrendingUp size={12} /></div>
                      <div>
                        <p className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold leading-none">Revenue</p>
                        <p className="text-sm font-bold text-white mt-0.5">{cafe.revenue}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 bg-blue-500/10 rounded text-blue-400"><Wallet size={12} /></div>
                      <div>
                        <p className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold leading-none">Profit</p>
                        <p className="text-sm font-bold text-white mt-0.5">{cafe.profit}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 bg-purple-500/10 rounded text-purple-400"><Users size={12} /></div>
                      <div>
                        <p className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold leading-none">Visitors</p>
                        <p className="text-sm font-bold text-white mt-0.5">{cafe.visitors}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="p-1.5 bg-orange-500/10 rounded text-orange-400"><Armchair size={12} /></div>
                      <div>
                        <p className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold leading-none">Seats</p>
                        <p className="text-sm font-bold text-white mt-0.5">{cafe.seating}</p>
                      </div>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4 mt-auto">
                    {cafe.tags.map(tag => (
                      <span key={tag} className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-gray-300 border border-white/10 uppercase tracking-wide">
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Price & Action */}
                  <div className="border-t border-white/10 pt-3 flex justify-between items-end">
                    <div>
                      <p className="text-[10px] text-gray-500 uppercase tracking-wider font-bold mb-0.5">Asking Price</p>
                      <p className="text-xl font-display font-bold text-primary leading-none">{cafe.priceStr}</p>
                    </div>
                    <Link to={`/listing/${cafe.id}`} className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center hover:bg-primary hover:text-dark-900 transition-colors">
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ExploreListings;
