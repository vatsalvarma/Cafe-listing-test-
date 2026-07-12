import { Check, Star, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const Subscription = () => {
  return (
    <div className="max-w-4xl space-y-6">
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-display font-bold text-white">Subscription Plan</h2>
          <p className="text-gray-400 text-sm">Manage your billing and subscription tiers.</p>
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel p-8 bg-gradient-to-br from-dark-800 to-dark-900 border border-primary/30 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 p-12 bg-primary/20 rounded-bl-full w-64 h-64 -mr-16 -mt-16 pointer-events-none blur-3xl"></div>
        
        <div className="flex justify-between items-start mb-6 relative z-10">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <Star className="text-primary fill-primary" size={24} />
              <h3 className="text-2xl font-bold text-white">Premium Seller</h3>
            </div>
            <p className="text-gray-400">You are currently on the Premium tier.</p>
          </div>
          <div className="text-right">
            <p className="text-3xl font-display font-bold text-white">₹4,999<span className="text-lg text-gray-500 font-normal">/mo</span></p>
            <p className="text-sm text-green-400 mt-1">Renews on Aug 15, 2026</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8 relative z-10">
          {[
            'Unlimited Active Listings',
            'Priority Search Ranking',
            'Advanced Analytics Dashboard',
            'Dedicated Account Manager',
            'Vasavi Verified Badge Eligible',
            'Zero Commission on Leads'
          ].map((feature, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                <Check size={12} className="text-primary" />
              </div>
              <span className="text-gray-300 text-sm">{feature}</span>
            </div>
          ))}
        </div>

        <div className="flex gap-4 relative z-10">
          <button className="primary-button !py-2.5 !px-6 text-sm font-medium">Manage Billing</button>
          <button className="px-6 py-2.5 rounded-lg border border-white/10 text-white hover:bg-white/5 text-sm font-medium transition-colors">Cancel Plan</button>
        </div>
      </motion.div>
    </div>
  );
};

export default Subscription;
