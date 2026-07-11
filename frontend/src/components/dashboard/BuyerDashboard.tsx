import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Heart, 
  MapPin,
  Calendar,
  Clock,
  MessageSquare,
  ArrowRight,
  Store,
  Star
} from 'lucide-react';
import { Link } from 'react-router-dom';
import ListingCard from '../listings/ListingCard';

const SAVED_LISTINGS = [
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
  }
];

const APPOINTMENTS = [
  { id: 1, listing: "The Artisanal Roastery", date: "July 14, 2026", time: "10:00 AM", status: "Upcoming", with: "Vasavi Corp" },
  { id: 2, listing: "Cloud Kitchen Hub", date: "July 16, 2026", time: "02:30 PM", status: "Pending Confirmation", with: "Rahul Sharma" }
];

const MESSAGES = [
  { id: 1, listing: "The Artisanal Roastery", sender: "Vasavi Corp", preview: "Yes, the kitchen equipment is included in the price.", time: "2 hours ago", unread: true },
  { id: 2, listing: "Urban Cafe & Bakery", sender: "Priya Patel", preview: "Are you available for a call tomorrow?", time: "1 day ago", unread: false }
];

const BuyerDashboard = () => {
  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-display font-bold text-white">Welcome back, Alex!</h2>
          <p className="text-gray-400 text-sm">Here's an overview of your saved cafes and ongoing discussions.</p>
        </div>
        <Link to="/" className="primary-button !py-2 !px-4 text-sm flex items-center gap-2">
          <Store size={16} /> Explore New Listings
        </Link>
      </div>

      {/* Stats/Quick Links */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-panel p-6 bg-white/5 border border-white/5">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 rounded-xl bg-primary/20 text-primary">
              <Heart size={24} className="fill-primary/50" />
            </div>
          </div>
          <h3 className="text-3xl font-display font-bold text-white mb-1">12</h3>
          <p className="text-sm text-gray-400 font-medium">Saved Listings</p>
        </motion.div>
        
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-panel p-6 bg-white/5 border border-white/5">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 rounded-xl bg-blue-500/20 text-blue-400">
              <Calendar size={24} />
            </div>
          </div>
          <h3 className="text-3xl font-display font-bold text-white mb-1">2</h3>
          <p className="text-sm text-gray-400 font-medium">Upcoming Appointments</p>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="glass-panel p-6 bg-white/5 border border-white/5">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 rounded-xl bg-green-500/20 text-green-400">
              <MessageSquare size={24} />
            </div>
          </div>
          <h3 className="text-3xl font-display font-bold text-white mb-1">4</h3>
          <p className="text-sm text-gray-400 font-medium">Active Conversations</p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Column: Saved Listings */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="text-xl font-bold text-white">Recently Saved</h3>
            <button className="text-sm text-primary hover:text-white transition-colors font-medium">View All</button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SAVED_LISTINGS.map((listing, i) => (
              <motion.div 
                key={listing.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
              >
                <ListingCard {...listing} />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Sidebar Column: Appointments & Messages */}
        <div className="space-y-8">
          
          {/* Appointments Mini Widget */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="glass-panel p-6 bg-white/5 border border-white/5">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-white">Site Visits</h3>
              <button className="text-sm text-primary hover:text-white transition-colors font-medium">View All</button>
            </div>
            <div className="space-y-4">
              {APPOINTMENTS.map((apt) => (
                <div key={apt.id} className="p-4 rounded-xl bg-dark-800 border border-white/5 relative overflow-hidden group hover:border-white/20 transition-colors cursor-pointer">
                  {apt.status === 'Upcoming' && <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary"></div>}
                  {apt.status === 'Pending Confirmation' && <div className="absolute left-0 top-0 bottom-0 w-1 bg-yellow-500"></div>}
                  
                  <h4 className="text-sm font-bold text-white mb-1 truncate">{apt.listing}</h4>
                  <p className="text-xs text-gray-400 mb-3 truncate">with {apt.with}</p>
                  
                  <div className="flex items-center gap-3 text-xs text-gray-300">
                    <span className="flex items-center gap-1 bg-dark-900 px-2 py-1 rounded"><Calendar size={12} className="text-primary"/> {apt.date}</span>
                    <span className="flex items-center gap-1 bg-dark-900 px-2 py-1 rounded"><Clock size={12} className="text-primary"/> {apt.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Messages Mini Widget */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }} className="glass-panel p-6 bg-white/5 border border-white/5">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-white">Recent Messages</h3>
              <button className="text-sm text-primary hover:text-white transition-colors font-medium">View All</button>
            </div>
            <div className="space-y-4">
              {MESSAGES.map((msg) => (
                <div key={msg.id} className="flex gap-4 p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer group">
                  <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold shrink-0">
                    {msg.sender.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center mb-1">
                      <h4 className={`text-sm truncate ${msg.unread ? 'font-bold text-white' : 'font-medium text-gray-300'}`}>{msg.sender}</h4>
                      <span className="text-[10px] text-gray-500">{msg.time}</span>
                    </div>
                    <p className="text-xs text-primary mb-1 truncate">{msg.listing}</p>
                    <p className={`text-xs truncate ${msg.unread ? 'text-gray-300 font-medium' : 'text-gray-500'}`}>{msg.preview}</p>
                  </div>
                  {msg.unread && (
                    <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0"></div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
          
        </div>
      </div>
    </div>
  );
};

export default BuyerDashboard;
