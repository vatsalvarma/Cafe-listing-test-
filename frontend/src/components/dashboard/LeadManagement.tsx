import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  Download, 
  MoreVertical, 
  Filter, 
  Phone, 
  Mail,
  MessageCircle,
  Clock,
  CheckCircle2,
  XCircle,
  AlertCircle
} from 'lucide-react';

const MOCK_LEADS = [
  { id: 'L-1029', name: 'Rahul Sharma', phone: '+91 98765 43210', email: 'rahul.s@email.com', listing: 'The Artisanal Roastery', date: '2026-07-10', status: 'NEW' },
  { id: 'L-1028', name: 'Priya Patel', phone: '+91 99887 76655', email: 'priya.patel@email.com', listing: 'Urban Cafe & Bakery', date: '2026-07-09', status: 'CONTACTED' },
  { id: 'L-1027', name: 'Amit Kumar', phone: '+91 91234 56789', email: 'amit.k@email.com', listing: 'Cloud Kitchen Hub', date: '2026-07-08', status: 'NEGOTIATION' },
  { id: 'L-1026', name: 'Neha Gupta', phone: '+91 98989 89898', email: 'neha.g@email.com', listing: 'The Artisanal Roastery', date: '2026-07-05', status: 'WON' },
  { id: 'L-1025', name: 'Vikram Singh', phone: '+91 97777 66666', email: 'vikram.s@email.com', listing: 'Urban Cafe & Bakery', date: '2026-07-02', status: 'LOST' },
];

const getStatusBadge = (status: string) => {
  switch (status) {
    case 'NEW':
      return <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20"><AlertCircle size={12} /> New</span>;
    case 'CONTACTED':
      return <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-yellow-500/10 text-yellow-400 border border-yellow-500/20"><Clock size={12} /> Contacted</span>;
    case 'NEGOTIATION':
      return <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-orange-500/10 text-orange-400 border border-orange-500/20"><MessageCircle size={12} /> Negotiation</span>;
    case 'WON':
      return <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-green-500/10 text-green-400 border border-green-500/20"><CheckCircle2 size={12} /> Won</span>;
    case 'LOST':
      return <span className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-red-500/10 text-red-400 border border-red-500/20"><XCircle size={12} /> Lost</span>;
    default:
      return <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-500/10 text-gray-400 border border-gray-500/20">{status}</span>;
  }
};

const LeadManagement = () => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-2 shrink-0">
        <div>
          <h2 className="text-2xl font-display font-bold text-white">Lead Management</h2>
          <p className="text-gray-400 text-sm">Track and manage inquiries across all your listings.</p>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search leads..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-dark-800 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm text-white placeholder:text-gray-500 outline-none focus:border-primary/50 transition-colors"
            />
          </div>
          <button className="p-2 rounded-lg bg-dark-800 border border-white/10 text-gray-400 hover:text-white hover:border-white/30 transition-colors shrink-0">
            <Filter size={18} />
          </button>
          <button className="primary-button !py-2 !px-4 text-sm whitespace-nowrap flex items-center gap-2 shrink-0">
            <Download size={16} /> <span className="hidden sm:inline">Export CSV</span>
          </button>
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass-panel bg-white/5 border border-white/5 flex-1 flex flex-col overflow-hidden"
      >
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-gray-400 bg-white/5">
                <th className="p-4 font-medium">Lead Info</th>
                <th className="p-4 font-medium hidden md:table-cell">Contact</th>
                <th className="p-4 font-medium">Interested In</th>
                <th className="p-4 font-medium hidden sm:table-cell">Date</th>
                <th className="p-4 font-medium">Status</th>
                <th className="p-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {MOCK_LEADS.map((lead) => (
                <tr key={lead.id} className="hover:bg-white/5 transition-colors group">
                  <td className="p-4">
                    <div className="font-medium text-white mb-1">{lead.name}</div>
                    <div className="text-xs text-gray-500">{lead.id}</div>
                  </td>
                  <td className="p-4 hidden md:table-cell">
                    <div className="flex flex-col gap-1">
                      <div className="flex items-center gap-2 text-sm text-gray-300">
                        <Phone size={14} className="text-gray-500" /> {lead.phone}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-300">
                        <Mail size={14} className="text-gray-500" /> {lead.email}
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <div className="text-sm font-medium text-primary cursor-pointer hover:underline">
                      {lead.listing}
                    </div>
                  </td>
                  <td className="p-4 hidden sm:table-cell">
                    <div className="text-sm text-gray-300">{lead.date}</div>
                  </td>
                  <td className="p-4">
                    {getStatusBadge(lead.status)}
                  </td>
                  <td className="p-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-1.5 rounded bg-dark-800 text-gray-400 hover:text-white hover:bg-white/10 transition-colors" title="View Details">
                        <MessageCircle size={16} />
                      </button>
                      <button className="p-1.5 rounded bg-dark-800 text-gray-400 hover:text-white hover:bg-white/10 transition-colors">
                        <MoreVertical size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <div className="p-4 border-t border-white/5 flex items-center justify-between text-sm text-gray-400 mt-auto bg-dark-900/50">
          <div>Showing 1 to 5 of 24 entries</div>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1 rounded bg-dark-800 border border-white/10 hover:bg-white/10 transition-colors disabled:opacity-50">Prev</button>
            <div className="flex items-center gap-1">
              <button className="w-8 h-8 rounded bg-primary/20 text-primary font-medium flex items-center justify-center">1</button>
              <button className="w-8 h-8 rounded bg-dark-800 hover:bg-white/10 text-gray-300 transition-colors flex items-center justify-center">2</button>
              <button className="w-8 h-8 rounded bg-dark-800 hover:bg-white/10 text-gray-300 transition-colors flex items-center justify-center">3</button>
            </div>
            <button className="px-3 py-1 rounded bg-dark-800 border border-white/10 hover:bg-white/10 transition-colors">Next</button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default LeadManagement;
