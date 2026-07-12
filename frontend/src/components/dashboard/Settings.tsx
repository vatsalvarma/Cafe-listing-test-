import { Bell, Lock, Globe, Moon, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

const Settings = () => {
  return (
    <div className="max-w-4xl space-y-6">
      <div className="mb-8">
        <h2 className="text-2xl font-display font-bold text-white">Account Settings</h2>
        <p className="text-gray-400 text-sm">Configure your application preferences and security.</p>
      </div>

      <div className="space-y-6">
        {/* Security Settings */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel p-6 bg-white/5 border border-white/5"
        >
          <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
            <Lock size={20} className="text-gray-400" />
            Security & Login
          </h3>
          <div className="space-y-6">
            <div className="flex justify-between items-center pb-6 border-b border-white/5">
              <div>
                <p className="text-white font-medium">Password</p>
                <p className="text-sm text-gray-400 mt-1">Last changed 3 months ago</p>
              </div>
              <button className="px-4 py-2 rounded-lg border border-white/10 text-white hover:bg-white/5 text-sm transition-colors">Change Password</button>
            </div>
            <div className="flex justify-between items-center pb-2">
              <div>
                <p className="text-white font-medium">Two-Factor Authentication</p>
                <p className="text-sm text-gray-400 mt-1">Protect your account with an extra layer of security</p>
              </div>
              <button className="px-4 py-2 rounded-lg bg-primary/20 text-primary hover:bg-primary/30 text-sm font-medium transition-colors">Enable 2FA</button>
            </div>
          </div>
        </motion.div>

        {/* Notification Preferences */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-panel p-6 bg-white/5 border border-white/5"
        >
          <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
            <Bell size={20} className="text-gray-400" />
            Notification Preferences
          </h3>
          <div className="space-y-4">
            {[
              { title: 'New Leads', desc: 'Get notified when a buyer expresses interest' },
              { title: 'Messages', desc: 'Receive alerts for new direct messages' },
              { title: 'Marketing Updates', desc: 'Tips, offers, and platform news' }
            ].map((item, i) => (
              <div key={i} className="flex justify-between items-center py-2">
                <div>
                  <p className="text-white font-medium">{item.title}</p>
                  <p className="text-sm text-gray-400 mt-1">{item.desc}</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" className="sr-only peer" defaultChecked={i !== 2} />
                  <div className="w-11 h-6 bg-dark-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-gray-300 peer-checked:after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                </label>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Settings;
