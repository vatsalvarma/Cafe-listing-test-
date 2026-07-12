import { useEffect, useRef } from 'react';
import { Search, MapPin, Star, Coffee, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-anim', {
        y: 20,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 0.2
      });
      
      gsap.from('.search-bar', {
        scale: 0.95,
        opacity: 0,
        duration: 0.8,
        ease: 'elastic.out(1, 0.5)',
        delay: 0.6
      });
    }, heroRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <div ref={heroRef} className="relative h-screen flex flex-col items-center justify-center overflow-hidden pt-16">
      
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-dark-900/70 z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/60 to-dark-900/30 z-10"></div>
        <video 
          src={`${import.meta.env.BASE_URL}cafe.mp4`} 
          autoPlay 
          loop 
          muted 
          playsInline
          className="w-full h-full object-cover pointer-events-none"
        />        
      </div>

      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center h-full justify-center">
        
        {/* Top Badge */}
        <div className="hero-anim flex flex-col items-center mb-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/20 mb-2">
            <Star size={12} className="text-yellow-400 fill-yellow-400" />
            <span className="text-[10px] sm:text-xs font-bold text-yellow-400 uppercase tracking-wider">Premium Marketplace</span>
          </div>
          <p className="text-xs text-gray-300 font-medium">4.9 Rating • Trusted by 18,000+ Investors</p>
        </div>

        {/* Title */}
        <div ref={textRef} className="hero-anim mb-6 perspective-1000">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold font-display tracking-tighter text-white drop-shadow-2xl leading-[1.05]">
            <div className="overflow-hidden">BUY & SELL</div>
            <div className="overflow-hidden text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary">
              Premium Cafes
            </div>
          </h1>
        </div>

        {/* Premium Search Bar */}
        <div className="search-bar w-full max-w-3xl glass-panel p-1.5 flex flex-col md:flex-row gap-1.5 mb-6 mx-auto">
          <div className="flex-1 flex items-center gap-2 px-3 py-2 bg-white/5 rounded-xl border border-white/5">
            <Search className="text-gray-400" size={16} />
            <input 
              type="text" 
              placeholder="Search city, brand..." 
              className="bg-transparent border-none outline-none text-white w-full placeholder:text-gray-500 font-medium text-sm"
            />
          </div>
          <div className="w-px bg-white/10 hidden md:block"></div>
          <div className="w-full md:w-40 flex items-center gap-2 px-3 py-2 bg-white/5 rounded-xl border border-white/5">
            <MapPin className="text-gray-400" size={16} />
            <select className="bg-transparent border-none outline-none text-white w-full appearance-none font-medium cursor-pointer text-sm">
              <option value="all" className="bg-dark-800">Any</option>
              <option value="mumbai" className="bg-dark-800">Mumbai</option>
              <option value="bangalore" className="bg-dark-800">Bangalore</option>
              <option value="delhi" className="bg-dark-800">Delhi</option>
              <option value="hyderabad" className="bg-dark-800">Hyderabad</option>
            </select>
          </div>
          <Link to="/explore" className="primary-button w-full md:w-auto h-full min-h-[2.5rem] px-6 py-2 rounded-xl flex justify-center items-center text-sm font-bold">
            Search
          </Link>
        </div>

        {/* Trending Searches */}
        <div className="hero-anim mb-6">
          <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-2">Trending Searches</p>
          <div className="flex flex-wrap justify-center gap-2 max-w-xl mx-auto">
            {['Starbucks Franchise', 'Cloud Kitchen', 'Bakery', 'Cafe < ₹25L', 'Hyderabad', 'Bangalore'].map((tag, i) => (
              <span key={i} className="px-2.5 py-1 rounded-full bg-dark-800/90 border border-white/20 text-[10px] font-medium text-gray-300 hover:text-primary hover:border-primary/50 transition-colors flex items-center gap-1 cursor-pointer">
                <Coffee size={10} className="text-primary" /> {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="hero-anim w-full border-y border-white/10 py-4 mb-6 bg-dark-900/80">
          <div className="max-w-4xl mx-auto grid grid-cols-4 gap-4">
            <div>
              <h3 className="text-xl md:text-2xl font-display font-bold text-white mb-1">₹1250Cr+</h3>
              <p className="text-[9px] text-gray-400 uppercase tracking-widest font-bold hidden sm:block">Business Value</p>
              <p className="text-[9px] text-gray-400 uppercase tracking-widest font-bold sm:hidden">Value</p>
            </div>
            <div>
              <h3 className="text-xl md:text-2xl font-display font-bold text-white mb-1">18,000+</h3>
              <p className="text-[9px] text-gray-400 uppercase tracking-widest font-bold hidden sm:block">Verified Buyers</p>
              <p className="text-[9px] text-gray-400 uppercase tracking-widest font-bold sm:hidden">Buyers</p>
            </div>
            <div>
              <h3 className="text-xl md:text-2xl font-display font-bold text-white mb-1">4200+</h3>
              <p className="text-[9px] text-gray-400 uppercase tracking-widest font-bold hidden sm:block">Verified Sellers</p>
              <p className="text-[9px] text-gray-400 uppercase tracking-widest font-bold sm:hidden">Sellers</p>
            </div>
            <div>
              <h3 className="text-xl md:text-2xl font-display font-bold text-white mb-1">120+</h3>
              <p className="text-[9px] text-gray-400 uppercase tracking-widest font-bold">Cities</p>
            </div>
          </div>
        </div>

        {/* Latest Activity Ticker */}
        <div className="hero-anim flex flex-col md:flex-row flex-wrap justify-center items-center gap-3 mb-6">
          <div className="bg-dark-800/90 border border-white/10 px-3 py-1.5 rounded-lg flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-xs text-gray-300">Bought a cafe in Bangalore <span className="text-[10px] text-gray-500 ml-1">2 min ago</span></span>
          </div>
          <div className="bg-dark-800/90 border border-white/10 px-3 py-1.5 rounded-lg flex items-center gap-2 hidden sm:flex">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-xs text-gray-300">New Listing: Hyderabad <span className="text-[10px] text-primary font-bold ml-1">HOT</span></span>
          </div>
          <div className="bg-dark-800/90 border border-white/10 px-3 py-1.5 rounded-lg flex items-center gap-2 hidden lg:flex">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-xs text-gray-300">Premium Franchise Added</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Hero;
