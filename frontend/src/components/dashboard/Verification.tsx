import { CheckCircle, FileText, ShieldAlert, UploadCloud, BadgeCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const Verification = () => {
  return (
    <div className="max-w-4xl space-y-6">
      <div className="mb-8">
        <h2 className="text-2xl font-display font-bold text-white flex items-center gap-2">
          Identity Verification 
          <BadgeCheck className="text-blue-400" size={24} />
        </h2>
        <p className="text-gray-400 text-sm">Verify your identity to get the "Vasavi Verified" badge.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {[
          { title: 'Email Verified', icon: CheckCircle, status: 'Completed', color: 'text-green-400', bg: 'bg-green-500/10' },
          { title: 'Phone Verified', icon: CheckCircle, status: 'Completed', color: 'text-green-400', bg: 'bg-green-500/10' },
          { title: 'Govt. ID', icon: ShieldAlert, status: 'Action Required', color: 'text-yellow-400', bg: 'bg-yellow-500/10' },
        ].map((item, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="glass-panel p-6 bg-white/5 border border-white/5 flex flex-col items-center text-center"
          >
            <div className={`p-4 rounded-full ${item.bg} ${item.color} mb-4`}>
              <item.icon size={24} />
            </div>
            <h4 className="text-white font-bold mb-1">{item.title}</h4>
            <p className={`text-sm font-medium ${item.color}`}>{item.status}</p>
          </motion.div>
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="glass-panel p-6 bg-white/5 border border-primary/30 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 p-8 bg-primary/10 rounded-bl-full w-48 h-48 -mr-10 -mt-10 pointer-events-none blur-2xl"></div>
        
        <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
          Get <span className="text-primary font-display">Vasavi Verified</span>
        </h3>
        <p className="text-gray-400 mb-6 max-w-2xl">
          Upload your official government ID (Aadhar, PAN, or Passport) to complete your verification process. Verified accounts receive up to 3x more leads and buyer trust.
        </p>

        <div className="border-2 border-dashed border-white/20 rounded-xl p-8 flex flex-col items-center justify-center bg-dark-800/50 hover:bg-dark-800 transition-colors cursor-pointer group">
          <div className="p-4 rounded-full bg-white/5 text-gray-400 group-hover:text-primary group-hover:bg-primary/10 transition-colors mb-4">
            <UploadCloud size={32} />
          </div>
          <p className="text-white font-medium mb-1">Click to upload or drag and drop</p>
          <p className="text-xs text-gray-500">SVG, PNG, JPG or PDF (max. 5MB)</p>
        </div>
      </motion.div>
    </div>
  );
};

export default Verification;
