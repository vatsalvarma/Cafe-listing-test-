import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import { 
  Eye, 
  MousePointerClick, 
  Users, 
  TrendingUp, 
  ArrowUpRight, 
  ArrowDownRight,
  MessageSquare
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';

const REVENUE_DATA = [
  { name: 'Jan', revenue: 4000, leads: 24 },
  { name: 'Feb', revenue: 3000, leads: 13 },
  { name: 'Mar', revenue: 2000, leads: 58 },
  { name: 'Apr', revenue: 2780, leads: 39 },
  { name: 'May', revenue: 1890, leads: 48 },
  { name: 'Jun', revenue: 2390, leads: 38 },
  { name: 'Jul', revenue: 3490, leads: 43 },
];

const LEADS_DATA = [
  { name: 'Direct', value: 400 },
  { name: 'Search', value: 300 },
  { name: 'Social', value: 300 },
  { name: 'Referral', value: 200 },
];

const COLORS = ['#C89B3C', '#F4D03F', '#4A3B18', '#1E1A11'];

const STATS = [
  { label: 'Total Views', value: '45.2K', change: '+12.5%', isPositive: true, icon: Eye },
  { label: 'Impressions', value: '128K', change: '+5.2%', isPositive: true, icon: MousePointerClick },
  { label: 'Active Leads', value: '243', change: '-2.4%', isPositive: false, icon: Users },
  { label: 'Total Revenue', value: '₹2.4Cr', change: '+18.2%', isPositive: true, icon: TrendingUp },
];

const MY_LISTINGS = [
  { id: 1, title: 'The Artisanal Roastery', status: 'Active', price: '₹45L', views: 1240, leads: 12, image: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=400&auto=format&fit=crop' },
  { id: 2, title: 'Urban Cafe & Bakery', status: 'Active', price: '₹85L', views: 890, leads: 8, image: 'https://images.unsplash.com/photo-1559925393-8be0ec4767c8?q=80&w=400&auto=format&fit=crop' },
  { id: 3, title: 'Cloud Kitchen Hub', status: 'Draft', price: '₹25L', views: 0, leads: 0, image: 'https://images.unsplash.com/photo-1556740714-a8395b3bf30f?q=80&w=400&auto=format&fit=crop' },
  { id: 4, title: 'Sunset Boulevard Bistro', status: 'Sold', price: '₹1.2Cr', views: 3400, leads: 45, image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=400&auto=format&fit=crop' },
];

const RECENT_INTERACTIONS = [
  { type: 'lead', title: 'New inquiry for "The Artisanal Roastery"', desc: 'Sarah Jenkins is interested in viewing the property.', time: '2 hours ago' },
  { type: 'message', title: 'Message from Mike Ross', desc: 'Can we negotiate the price for Urban Cafe?', time: '5 hours ago' },
  { type: 'lead', title: 'New lead for "Urban Cafe & Bakery"', desc: 'Harvey Specter downloaded the financial report.', time: '1 day ago' },
  { type: 'message', title: 'Message from Jessica Pearson', desc: 'I would like to schedule a call regarding the franchise.', time: '2 days ago' }
];

const DashboardOverview = () => {
  const [activeTab, setActiveTab] = useState('Active');
  const location = useLocation();

  useEffect(() => {
    if (location.pathname.includes('drafts')) setActiveTab('Draft');
    else if (location.pathname.includes('sold')) setActiveTab('Sold');
    else if (location.pathname.includes('listings')) setActiveTab('Active');
  }, [location.pathname]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-display font-bold text-white">Overview</h2>
          <p className="text-gray-400 text-sm">Welcome back, here's what's happening with your listings today.</p>
        </div>
        <div className="flex items-center gap-3">
          <select className="bg-dark-800 border border-white/10 rounded-lg px-4 py-2 text-sm text-white outline-none focus:border-primary/50 transition-colors cursor-pointer">
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
            <option value="1y">Last Year</option>
          </select>
          <button className="primary-button !py-2 !px-4 text-sm whitespace-nowrap">
            Download Report
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {STATS.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="glass-panel p-6 bg-white/5 border border-white/5 hover:border-white/10 transition-colors"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 rounded-lg bg-dark-800 border border-white/10">
                <stat.icon size={20} className="text-primary" />
              </div>
              <div className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${stat.isPositive ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
                {stat.isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {stat.change}
              </div>
            </div>
            <h3 className="text-3xl font-display font-bold text-white mb-1">{stat.value}</h3>
            <p className="text-sm text-gray-400 font-medium">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* My Listings Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="glass-panel p-6 bg-white/5 border border-white/5"
      >
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-white">My Listings</h3>
          <div className="flex gap-2">
            {['Active', 'Draft', 'Sold'].map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${activeTab === tab ? 'bg-primary/20 text-primary border border-primary/30' : 'bg-dark-800 text-gray-400 border border-white/5 hover:text-white'}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {MY_LISTINGS.filter(l => l.status === activeTab).map(listing => (
            <div key={listing.id} className="bg-dark-800 rounded-xl overflow-hidden border border-white/5 hover:border-white/20 transition-all flex flex-col">
              <div className="h-32 w-full overflow-hidden relative">
                <img src={listing.image} alt={listing.title} className="w-full h-full object-cover" />
                <div className="absolute top-2 right-2 px-2 py-1 bg-black/60 backdrop-blur-md rounded text-xs font-bold text-white border border-white/10 uppercase">
                  {listing.status}
                </div>
              </div>
              <div className="p-4 flex flex-col flex-1">
                <h4 className="text-white font-bold mb-1 truncate">{listing.title}</h4>
                <p className="text-primary font-bold text-sm mb-4">{listing.price}</p>
                <div className="mt-auto flex justify-between border-t border-white/5 pt-3">
                  <div className="text-center">
                    <p className="text-xs text-gray-500 uppercase">Views</p>
                    <p className="text-sm text-gray-300 font-medium">{listing.views}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-xs text-gray-500 uppercase">Leads</p>
                    <p className="text-sm text-gray-300 font-medium">{listing.leads}</p>
                  </div>
                  <button className="text-xs font-medium text-primary hover:underline self-end">Edit</button>
                </div>
              </div>
            </div>
          ))}
          {MY_LISTINGS.filter(l => l.status === activeTab).length === 0 && (
            <div className="col-span-full py-8 text-center text-gray-500">
              No {activeTab.toLowerCase()} listings found.
            </div>
          )}
        </div>
      </motion.div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Area Chart */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="lg:col-span-2 glass-panel p-6 bg-white/5 border border-white/5"
        >
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-white">Revenue Analytics</h3>
            <button className="text-sm text-primary hover:text-white transition-colors font-medium">View Details</button>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={REVENUE_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#C89B3C" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#C89B3C" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                <XAxis dataKey="name" stroke="#ffffff50" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#ffffff50" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `₹${value}`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#121212', borderColor: '#ffffff20', borderRadius: '12px', boxShadow: '0 8px 32px rgba(0,0,0,0.4)' }}
                  itemStyle={{ color: '#C89B3C' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#C89B3C" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Secondary Bar Chart */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="glass-panel p-6 bg-white/5 border border-white/5"
        >
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-white">Lead Sources</h3>
            <button className="text-sm text-primary hover:text-white transition-colors font-medium">Filter</button>
          </div>
          <div className="h-[240px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={LEADS_DATA} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                <XAxis dataKey="name" stroke="#ffffff50" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#ffffff50" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{ fill: '#ffffff05' }}
                  contentStyle={{ backgroundColor: '#121212', borderColor: '#ffffff20', borderRadius: '8px' }}
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {LEADS_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          
          <div className="mt-6 flex justify-between items-center text-sm border-t border-white/10 pt-4">
            <span className="text-gray-400">Total Leads Generated</span>
            <span className="font-bold text-white flex items-center gap-2">
              1,200 <TrendingUp size={14} className="text-green-400" />
            </span>
          </div>
        </motion.div>
      </div>

      {/* Recent Activity Mini-table */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="glass-panel p-6 bg-white/5 border border-white/5"
      >
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-white">Recent Leads & Messages</h3>
          <button className="text-sm text-primary hover:text-white transition-colors font-medium">View All</button>
        </div>
        
        <div className="space-y-4">
          {RECENT_INTERACTIONS.map((interaction, i) => (
            <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-dark-800 border border-white/5 hover:border-white/10 transition-colors">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${interaction.type === 'message' ? 'bg-blue-500/10 text-blue-400' : 'bg-primary/10 text-primary'}`}>
                {interaction.type === 'message' ? <MessageSquare size={18} /> : <Users size={18} />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">{interaction.title}</p>
                <p className="text-xs text-gray-400 truncate">{interaction.desc}</p>
              </div>
              <div className="text-right shrink-0 hidden sm:block">
                <p className="text-xs font-medium text-gray-300">{interaction.time}</p>
                <p className="text-xs text-primary cursor-pointer hover:underline">Reply</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default DashboardOverview;
