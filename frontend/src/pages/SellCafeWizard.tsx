import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Building2, 
  Briefcase, 
  DollarSign, 
  MapPin, 
  Image as ImageIcon, 
  Video, 
  Eye, 
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  Loader2
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useNavigate, Link } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import api from '../utils/api';

const STEPS = [
  { id: 1, title: 'Basic Details', icon: Building2 },
  { id: 2, title: 'Business Info', icon: Briefcase },
  { id: 3, title: 'Financials', icon: DollarSign },
  { id: 4, title: 'Property', icon: MapPin },
  { id: 5, title: 'Images', icon: ImageIcon },
  { id: 6, title: 'Videos', icon: Video },
  { id: 7, title: 'Preview', icon: Eye },
  { id: 8, title: 'Publish', icon: CheckCircle2 },
];

const SellCafeWizard = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [submitError, setSubmitError] = useState('');
  const { register, handleSubmit, formState: { errors }, watch } = useForm();
  const navigate = useNavigate();
  
  const formData = watch();

  const createListingMutation = useMutation({
    mutationFn: async (data: any) => {
      // Map form data to the backend ListingDTO structure
      const payload = {
        title: data.title,
        description: data.description,
        price: data.askingPrice ? parseFloat(data.askingPrice) : 0,
        monthlyRevenue: data.monthlyRevenue ? parseFloat(data.monthlyRevenue) : 0,
        monthlyProfit: data.monthlyProfit ? parseFloat(data.monthlyProfit) : 0,
        areaSqft: data.areaSqft ? parseInt(data.areaSqft) : null,
        seatingCapacity: data.seatingCapacity ? parseInt(data.seatingCapacity) : null,
        isFranchise: data.isFranchise || false,
        city: { name: data.city || 'Unknown' },
        category: { name: data.category || 'cafe' },
        primaryImageUrl: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80"
      };
      
      const response = await api.post('/listings', payload);
      return response.data;
    },
    onSuccess: () => {
      setSubmitError('');
      setCurrentStep(8); // Move to success step
    },
    onError: (error: any) => {
      console.error("Listing creation failed", error);
      setSubmitError(error.response?.data?.message || 'Failed to create listing. Please try again.');
    }
  });

  const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, STEPS.length));
  const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 1));
  
  const onSubmit = (data: any) => {
    createListingMutation.mutate(data);
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Listing Title</label>
              <input 
                {...register("title", { required: true })}
                type="text" 
                placeholder="e.g. Premium Artisan Coffee Shop in Koramangala" 
                className="w-full bg-dark-800 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary/50 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Category</label>
              <select 
                {...register("category")}
                className="w-full bg-dark-800 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary/50 outline-none appearance-none cursor-pointer"
              >
                <option value="cafe">Independent Cafe</option>
                <option value="franchise">Franchise Coffee Shop</option>
                <option value="cloud_kitchen">Cloud Kitchen</option>
                <option value="restaurant">Fine Dining Restaurant</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Brief Description</label>
              <textarea 
                {...register("description")}
                rows={4}
                placeholder="Describe your business, its history, and why it's a great opportunity..."
                className="w-full bg-dark-800 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary/50 outline-none resize-none"
              ></textarea>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Business Age (Years)</label>
                <input type="number" {...register("businessAge")} className="w-full bg-dark-800 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary/50 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Number of Employees</label>
                <input type="number" {...register("employeesCount")} className="w-full bg-dark-800 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary/50 outline-none" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Reason for Selling</label>
              <textarea {...register("reasonForSelling")} rows={3} className="w-full bg-dark-800 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary/50 outline-none resize-none"></textarea>
            </div>
            <div className="flex items-center gap-3">
              <input type="checkbox" id="franchise" {...register("isFranchise")} className="w-5 h-5 accent-primary rounded cursor-pointer" />
              <label htmlFor="franchise" className="text-sm font-medium text-gray-300 cursor-pointer">Is this a franchise?</label>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Asking Price (₹)</label>
              <input type="number" {...register("askingPrice", { required: true })} className="w-full bg-dark-800 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary/50 outline-none text-2xl font-bold text-accent" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Monthly Revenue (₹)</label>
                <input type="number" {...register("monthlyRevenue")} className="w-full bg-dark-800 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary/50 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Monthly Profit (₹)</label>
                <input type="number" {...register("monthlyProfit")} className="w-full bg-dark-800 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary/50 outline-none" />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <input type="checkbox" id="negotiable" {...register("isNegotiable")} className="w-5 h-5 accent-primary rounded cursor-pointer" />
              <label htmlFor="negotiable" className="text-sm font-medium text-gray-300 cursor-pointer">Is the asking price negotiable?</label>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">City</label>
                <input type="text" {...register("city")} className="w-full bg-dark-800 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary/50 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Locality / Area</label>
                <input type="text" {...register("locality")} className="w-full bg-dark-800 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary/50 outline-none" />
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Area (Sq.Ft)</label>
                <input type="number" {...register("areaSqft")} className="w-full bg-dark-800 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary/50 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Seating Capacity</label>
                <input type="number" {...register("seatingCapacity")} className="w-full bg-dark-800 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary/50 outline-none" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Property Type</label>
              <select {...register("propertyType")} className="w-full bg-dark-800 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary/50 outline-none appearance-none cursor-pointer">
                <option value="leased">Leased</option>
                <option value="owned">Owned (Included in sale)</option>
              </select>
            </div>
          </div>
        );
      case 5:
        return (
          <div className="space-y-6">
            <div className="border-2 border-dashed border-white/10 rounded-2xl p-12 text-center hover:border-primary/50 hover:bg-white/5 transition-colors cursor-pointer">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 text-primary">
                <ImageIcon size={32} />
              </div>
              <h3 className="text-lg font-medium text-white mb-2">Upload High-Quality Images</h3>
              <p className="text-gray-400 text-sm max-w-sm mx-auto mb-6">Drag and drop images here, or click to browse. At least 3 images required. Maximum 10 images.</p>
              <button type="button" className="px-6 py-2 rounded-full bg-white/10 text-white font-medium hover:bg-white/20 transition-colors">
                Browse Files
              </button>
            </div>
          </div>
        );
      case 6:
        return (
          <div className="space-y-6">
            <div className="border-2 border-dashed border-white/10 rounded-2xl p-12 text-center hover:border-primary/50 hover:bg-white/5 transition-colors cursor-pointer">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4 text-primary">
                <Video size={32} />
              </div>
              <h3 className="text-lg font-medium text-white mb-2">Upload a Video Walkthrough</h3>
              <p className="text-gray-400 text-sm max-w-sm mx-auto mb-6">Listings with videos get 300% more engagement. Upload an MP4 up to 50MB or provide a YouTube link.</p>
              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center">
                <button type="button" className="px-6 py-2 rounded-full bg-white/10 text-white font-medium hover:bg-white/20 transition-colors">
                  Upload MP4
                </button>
                <span className="text-gray-500">or</span>
                <input type="text" placeholder="YouTube URL" className="bg-dark-800 border border-white/10 rounded-xl px-4 py-2 text-white outline-none w-full sm:w-64" />
              </div>
            </div>
          </div>
        );
      case 7:
        return (
          <div className="space-y-6">
            <h3 className="text-xl font-bold text-white mb-4">Review Your Listing</h3>
            <div className="glass-panel p-6 bg-white/5 border border-white/10">
              <div className="grid grid-cols-2 gap-y-4 gap-x-8">
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Title</p>
                  <p className="text-white font-medium">{formData.title || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Asking Price</p>
                  <p className="text-accent font-bold text-lg">₹{formData.askingPrice || '0'}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Location</p>
                  <p className="text-white">{formData.locality ? `${formData.locality}, ` : ''}{formData.city || 'N/A'}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Monthly Revenue</p>
                  <p className="text-white">₹{formData.monthlyRevenue || '0'}</p>
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-400 text-center">Ensure all details are accurate. A premium listing fee may apply before going live.</p>
            {submitError && (
              <div className="mt-4 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center">
                {submitError}
              </div>
            )}
          </div>
        );
      case 8:
        return (
          <div className="py-12 text-center">
            <motion.div 
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="w-24 h-24 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center mx-auto mb-6"
            >
              <CheckCircle2 size={48} />
            </motion.div>
            <h2 className="text-3xl font-display font-bold text-white mb-4">Listing Published!</h2>
            <p className="text-gray-400 max-w-md mx-auto mb-8">
              Your cafe listing has been successfully submitted and is now under review by our team. It will be live on the marketplace within 2-4 hours.
            </p>
            <Link to="/dashboard" className="primary-button inline-flex">Go to Dashboard</Link>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-dark-900 pt-24 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-5xl font-display font-bold text-white mb-4">List Your Business</h1>
          <p className="text-gray-400 text-lg">Join India's most exclusive premium marketplace for hospitality businesses.</p>
        </div>

        {/* Wizard Container */}
        <div className="glass-panel bg-dark-800 border border-white/5 overflow-hidden">
          
          {/* Progress Sidebar/Header */}
          <div className="bg-dark-900/50 border-b border-white/5 p-6 overflow-x-auto">
            <div className="flex items-center min-w-max">
              {STEPS.map((step, index) => (
                <div key={step.id} className="flex items-center">
                  <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                    currentStep === step.id 
                      ? 'bg-primary/20 text-primary border border-primary/30' 
                      : currentStep > step.id
                        ? 'text-white'
                        : 'text-gray-600'
                  }`}>
                    <step.icon size={16} className={currentStep > step.id ? 'text-green-500' : ''} />
                    <span className="hidden sm:inline">{step.title}</span>
                  </div>
                  {index < STEPS.length - 1 && (
                    <div className={`w-8 sm:w-12 h-px mx-2 ${currentStep > step.id ? 'bg-green-500/50' : 'bg-white/10'}`}></div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Form Content */}
          <div className="p-6 md:p-10 relative min-h-[400px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <form onSubmit={currentStep === 7 ? handleSubmit(onSubmit) : (e) => e.preventDefault()}>
                  {renderStepContent()}
                </form>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Footer Controls */}
          {currentStep < 8 && (
            <div className="p-6 border-t border-white/5 bg-dark-900/30 flex justify-between items-center">
              <button 
                type="button"
                onClick={prevStep}
                disabled={currentStep === 1}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-full font-medium transition-all ${
                  currentStep === 1 
                    ? 'opacity-0 pointer-events-none' 
                    : 'bg-white/5 text-white hover:bg-white/10'
                }`}
              >
                <ChevronLeft size={18} /> Back
              </button>
              
              <button 
                onClick={currentStep === 7 ? handleSubmit(onSubmit) : nextStep}
                disabled={createListingMutation.isPending}
                className="primary-button flex items-center gap-2 !py-2.5 disabled:opacity-50"
              >
                {createListingMutation.isPending ? <Loader2 size={18} className="animate-spin" /> : currentStep === 7 ? 'Publish Listing' : 'Continue'} 
                {currentStep < 7 && <ChevronRight size={18} />}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SellCafeWizard;
