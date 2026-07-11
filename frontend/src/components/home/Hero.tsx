import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Search, MapPin, TrendingUp, ChevronRight } from 'lucide-react';
import gsap from 'gsap';

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 400]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-badge', {
        y: 30,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 0.2
      });
      
      gsap.from('.hero-title-line', {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power4.out',
        delay: 0.4
      });
      
      gsap.from('.hero-subtitle', {
        y: 20,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        delay: 0.8
      });
      
      gsap.from('.search-bar', {
        scale: 0.95,
        opacity: 0,
        duration: 1,
        ease: 'elastic.out(1, 0.5)',
        delay: 1
      });
      
      gsap.from('.category-chip', {
        y: 20,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 1.2
      });
    }, heroRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <div ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Video */}
      <motion.div 
        className="absolute inset-0 z-0"
        style={{ y, opacity }}
      >
        <div className="absolute inset-0 bg-dark-900/60 z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-900/40 to-transparent z-10"></div>
        {/* Placeholder for Cinematic Video - Using a high quality image as fallback */}
        <img 
          src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=2500&auto=format&fit=crop" 
          alt="Premium Cafe Interior" 
          className="w-full h-full object-cover"
        />
        
        {/* Floating Particles Overlay */}
        <div className="absolute inset-0 z-10 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
      </motion.div>

      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        
        <div className="hero-badge inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
          <span className="text-xs font-medium text-gray-300 tracking-wider uppercase">Premium SaaS Marketplace</span>
        </div>

        <div ref={textRef} className="mb-6 perspective-1000">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-display tracking-tighter text-white drop-shadow-2xl">
            <div className="hero-title-line overflow-hidden py-2">Buy & Sell</div>
            <div className="hero-title-line overflow-hidden text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary py-2">
              Premium Cafes
            </div>
          </h1>
        </div>

        <p className="hero-subtitle text-lg md:text-xl text-gray-300 max-w-2xl mb-12 font-light">
          The world's most exclusive marketplace for acquiring profitable cafes, restaurants, and commercial food franchises.
        </p>

        {/* Premium Search Bar */}
        <div className="search-bar w-full max-w-3xl glass-panel p-2 flex flex-col md:flex-row gap-2 mb-12">
          <div className="flex-1 flex items-center gap-3 px-4 py-3 bg-white/5 rounded-xl border border-white/5">
            <Search className="text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Search by city, brand, or revenue..." 
              className="bg-transparent border-none outline-none text-white w-full placeholder:text-gray-500 font-medium"
            />
          </div>
          <div className="w-px bg-white/10 hidden md:block"></div>
          <div className="w-full md:w-48 flex items-center gap-3 px-4 py-3 bg-white/5 rounded-xl border border-white/5">
            <MapPin className="text-gray-400" size={20} />
            <select className="bg-transparent border-none outline-none text-white w-full appearance-none font-medium cursor-pointer">
              <option value="all" className="bg-dark-800">Any Location</option>
              <option value="mumbai" className="bg-dark-800">Mumbai</option>
              <option value="bangalore" className="bg-dark-800">Bangalore</option>
              <option value="delhi" className="bg-dark-800">Delhi NCR</option>
            </select>
          </div>
          <button className="primary-button w-full md:w-auto h-full min-h-[3rem] px-8 py-3 rounded-xl flex justify-center items-center">
            Explore
          </button>
        </div>

        {/* Category Chips */}
        <div className="flex flex-wrap justify-center gap-3">
          {['Independent Cafes', 'Cloud Kitchens', 'Franchise Available', 'Revenue > ₹50L/yr'].map((cat, i) => (
            <button key={i} className="category-chip px-5 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-gray-300 hover:bg-white/10 hover:text-white hover:border-primary/50 transition-all backdrop-blur-sm flex items-center gap-2">
              {i === 3 && <TrendingUp size={14} className="text-primary" />}
              {cat}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Hero;
