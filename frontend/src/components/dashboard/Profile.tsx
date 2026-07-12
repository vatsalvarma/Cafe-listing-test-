import { Camera, Edit2, Mail, Phone, MapPin, Building, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

const Profile = () => {
  return (
    <div className="max-w-4xl space-y-6">
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-display font-bold text-white">Profile Settings</h2>
          <p className="text-gray-400 text-sm">Manage your personal information and preferences.</p>
        </div>
        <button className="primary-button !py-2 !px-4 text-sm font-medium">Save Changes</button>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel p-6 bg-white/5 border border-white/5"
      >
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <div className="relative group shrink-0">
            <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-white/10 group-hover:border-primary transition-colors">
              <img 
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80" 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            </div>
            <button className="absolute bottom-0 right-0 p-2 bg-primary text-dark-900 rounded-full hover:bg-primary/90 transition-colors shadow-glow">
              <Camera size={18} />
            </button>
          </div>

          <div className="flex-1 space-y-6 w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400">Full Name</label>
                <div className="relative">
                  <input type="text" defaultValue="Alex Morgan" className="w-full bg-dark-800 border border-white/10 rounded-lg px-4 py-3 text-white outline-none focus:border-primary/50 transition-colors" />
                  <Edit2 size={16} className="absolute right-4 top-3.5 text-gray-500" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400">Email Address</label>
                <div className="relative">
                  <input type="email" defaultValue="alex@buyer.com" className="w-full bg-dark-800 border border-white/10 rounded-lg px-4 py-3 pl-11 text-white outline-none focus:border-primary/50 transition-colors" />
                  <Mail size={18} className="absolute left-4 top-3.5 text-gray-500" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400">Phone Number</label>
                <div className="relative">
                  <input type="tel" defaultValue="+91 98765 43210" className="w-full bg-dark-800 border border-white/10 rounded-lg px-4 py-3 pl-11 text-white outline-none focus:border-primary/50 transition-colors" />
                  <Phone size={18} className="absolute left-4 top-3.5 text-gray-500" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400">Location</label>
                <div className="relative">
                  <input type="text" defaultValue="Bangalore, Karnataka" className="w-full bg-dark-800 border border-white/10 rounded-lg px-4 py-3 pl-11 text-white outline-none focus:border-primary/50 transition-colors" />
                  <MapPin size={18} className="absolute left-4 top-3.5 text-gray-500" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-400">Company (Optional)</label>
                <div className="relative">
                  <input type="text" defaultValue="Morgan Holdings" className="w-full bg-dark-800 border border-white/10 rounded-lg px-4 py-3 pl-11 text-white outline-none focus:border-primary/50 transition-colors" />
                  <Building size={18} className="absolute left-4 top-3.5 text-gray-500" />
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-white/10">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Shield size={20} className="text-primary" />
                Account Status
              </h3>
              <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 flex justify-between items-center">
                <div>
                  <p className="text-primary font-bold">Premium Seller Account</p>
                  <p className="text-sm text-gray-400 mt-1">Your account is fully verified and active.</p>
                </div>
                <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-xs font-bold uppercase tracking-wider">Active</span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Profile;
