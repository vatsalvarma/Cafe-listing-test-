import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { X, Mail, Lock, User, Phone, Loader2 } from 'lucide-react';
import api from '../../utils/api';

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

const signupSchema = loginSchema.extend({
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  phone: z.string().min(10, 'Valid phone number is required'),
});

type LoginFormValues = z.infer<typeof loginSchema>;
type SignupFormValues = z.infer<typeof signupSchema>;

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (data: any) => void;
}

const AuthModal = ({ isOpen, onClose, onSuccess }: AuthModalProps) => {
  const [isLogin, setIsLogin] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const loginForm = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const signupForm = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
  });

  const onLoginSubmit = async (data: LoginFormValues) => {
    setIsLoading(true);
    setErrorMsg('');
    try {
      const response = await api.post('/auth/login', data);
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      onSuccess(response.data.user);
      onClose();
    } catch (error: any) {
      setErrorMsg(error.response?.data?.message || 'Failed to login. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  const onSignupSubmit = async (data: SignupFormValues) => {
    setIsLoading(true);
    setErrorMsg('');
    try {
      const response = await api.post('/auth/register', data);
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data.user));
      onSuccess(response.data.user);
      onClose();
    } catch (error: any) {
      setErrorMsg(error.response?.data?.message || 'Failed to create account.');
    } finally {
      setIsLoading(false);
    }
  };

  // Toggle modes and reset state
  const toggleMode = () => {
    setIsLogin(!isLogin);
    setErrorMsg('');
    loginForm.reset();
    signupForm.reset();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[100] bg-dark-900/80 backdrop-blur-md"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 z-[101] m-auto w-full max-w-md h-fit max-h-[90vh] overflow-y-auto custom-scrollbar p-6 rounded-2xl bg-dark-800 border border-white/10 shadow-glow"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
            >
              <X size={20} />
            </button>

            <div className="text-center mb-8">
              <h2 className="text-3xl font-display font-bold text-white mb-2">
                {isLogin ? 'Welcome Back' : 'Join Cafe Market'}
              </h2>
              <p className="text-gray-400 text-sm">
                {isLogin
                  ? 'Sign in to manage your listings and leads.'
                  : 'Create an account to start buying and selling.'}
              </p>
            </div>

            {errorMsg && (
              <div className="mb-6 p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm text-center">
                {errorMsg}
              </div>
            )}

            {isLogin ? (
              <form onSubmit={loginForm.handleSubmit(onLoginSubmit)} className="space-y-4">
                <div>
                  <div className="relative">
                    <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="email"
                      placeholder="Email Address"
                      {...loginForm.register('email')}
                      className="w-full bg-dark-900 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white text-sm focus:border-primary outline-none transition-colors"
                    />
                  </div>
                  {loginForm.formState.errors.email && (
                    <p className="text-red-400 text-xs mt-1 ml-1">{loginForm.formState.errors.email.message}</p>
                  )}
                </div>

                <div>
                  <div className="relative">
                    <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="password"
                      placeholder="Password"
                      {...loginForm.register('password')}
                      className="w-full bg-dark-900 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white text-sm focus:border-primary outline-none transition-colors"
                    />
                  </div>
                  {loginForm.formState.errors.password && (
                    <p className="text-red-400 text-xs mt-1 ml-1">{loginForm.formState.errors.password.message}</p>
                  )}
                </div>

                <div className="flex justify-end">
                  <button type="button" className="text-primary text-xs hover:underline">
                    Forgot password?
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="primary-button w-full flex justify-center items-center py-3 mt-4"
                >
                  {isLoading ? <Loader2 size={20} className="animate-spin" /> : 'Sign In'}
                </button>
              </form>
            ) : (
              <form onSubmit={signupForm.handleSubmit(onSignupSubmit)} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="relative">
                      <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        placeholder="First Name"
                        {...signupForm.register('firstName')}
                        className="w-full bg-dark-900 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white text-sm focus:border-primary outline-none transition-colors"
                      />
                    </div>
                    {signupForm.formState.errors.firstName && (
                      <p className="text-red-400 text-xs mt-1 ml-1">{signupForm.formState.errors.firstName.message}</p>
                    )}
                  </div>
                  <div>
                    <div className="relative">
                      <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Last Name"
                        {...signupForm.register('lastName')}
                        className="w-full bg-dark-900 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white text-sm focus:border-primary outline-none transition-colors"
                      />
                    </div>
                    {signupForm.formState.errors.lastName && (
                      <p className="text-red-400 text-xs mt-1 ml-1">{signupForm.formState.errors.lastName.message}</p>
                    )}
                  </div>
                </div>

                <div>
                  <div className="relative">
                    <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="tel"
                      placeholder="Phone Number"
                      {...signupForm.register('phone')}
                      className="w-full bg-dark-900 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white text-sm focus:border-primary outline-none transition-colors"
                    />
                  </div>
                  {signupForm.formState.errors.phone && (
                    <p className="text-red-400 text-xs mt-1 ml-1">{signupForm.formState.errors.phone.message}</p>
                  )}
                </div>

                <div>
                  <div className="relative">
                    <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="email"
                      placeholder="Email Address"
                      {...signupForm.register('email')}
                      className="w-full bg-dark-900 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white text-sm focus:border-primary outline-none transition-colors"
                    />
                  </div>
                  {signupForm.formState.errors.email && (
                    <p className="text-red-400 text-xs mt-1 ml-1">{signupForm.formState.errors.email.message}</p>
                  )}
                </div>

                <div>
                  <div className="relative">
                    <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input
                      type="password"
                      placeholder="Password"
                      {...signupForm.register('password')}
                      className="w-full bg-dark-900 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white text-sm focus:border-primary outline-none transition-colors"
                    />
                  </div>
                  {signupForm.formState.errors.password && (
                    <p className="text-red-400 text-xs mt-1 ml-1">{signupForm.formState.errors.password.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="primary-button w-full flex justify-center items-center py-3 mt-4"
                >
                  {isLoading ? <Loader2 size={20} className="animate-spin" /> : 'Create Account'}
                </button>
              </form>
            )}

            <div className="mt-6 pt-6 border-t border-white/10 text-center">
              <p className="text-sm text-gray-400">
                {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
                <button
                  type="button"
                  onClick={toggleMode}
                  className="text-primary hover:underline font-medium"
                >
                  {isLogin ? 'Sign up' : 'Sign in'}
                </button>
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default AuthModal;
