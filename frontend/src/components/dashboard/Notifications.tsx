import { Bell, CheckCircle, Store, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';

const MOCK_NOTIFICATIONS = [
  { id: 1, type: 'alert', title: 'Listing Approved', message: 'Your listing "The Artisanal Roastery" has been approved and is now live.', time: '2 hours ago', read: false },
  { id: 2, type: 'message', title: 'New Message', message: 'You received a new message from a prospective buyer.', time: '5 hours ago', read: false },
  { id: 3, type: 'system', title: 'Welcome to Cafe Market', message: 'Your premium seller account is successfully activated.', time: '1 day ago', read: true }
];

const Notifications = () => {
  return (
    <div className="max-w-4xl space-y-6">
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-display font-bold text-white">Notifications</h2>
          <p className="text-gray-400 text-sm">Stay updated with your account activity.</p>
        </div>
        <button className="text-sm text-primary hover:underline font-medium">Mark all as read</button>
      </div>

      <div className="space-y-4">
        {MOCK_NOTIFICATIONS.map((notif, i) => {
          const Icon = notif.type === 'alert' ? Store : notif.type === 'message' ? MessageSquare : CheckCircle;
          
          return (
            <motion.div 
              key={notif.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className={`flex items-start gap-4 p-5 rounded-xl border transition-all ${
                notif.read 
                  ? 'bg-dark-800 border-white/5 opacity-70' 
                  : 'bg-white/5 border-primary/20 shadow-glow'
              }`}
            >
              <div className={`p-3 rounded-full shrink-0 ${notif.read ? 'bg-white/5 text-gray-400' : 'bg-primary/20 text-primary'}`}>
                <Icon size={20} />
              </div>
              <div className="flex-1 min-w-0 pt-1">
                <div className="flex justify-between items-start mb-1">
                  <h4 className={`font-bold ${notif.read ? 'text-gray-300' : 'text-white'}`}>{notif.title}</h4>
                  <span className="text-xs text-gray-500 whitespace-nowrap ml-4">{notif.time}</span>
                </div>
                <p className="text-sm text-gray-400">{notif.message}</p>
              </div>
              {!notif.read && (
                <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0"></div>
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default Notifications;
