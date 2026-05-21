import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, LogIn } from 'lucide-react';

const Login = () => {
  return (
    <div className="container mx-auto px-6 py-20 min-h-[80vh] flex items-center justify-center">
      <div className="glass-card p-8 w-full max-w-md border-white/5">
        <h2 className="text-3xl font-bold mb-2 neon-text">Welcome Back</h2>
        <p className="text-gray-400 mb-8">Login to manage your events</p>
        
        <form className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input 
                type="email" 
                className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-primary/50 transition-all outline-none" 
                placeholder="you@campus.edu"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2 text-gray-300">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input 
                type="password" 
                className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-primary/50 transition-all outline-none" 
                placeholder="••••••••"
              />
            </div>
          </div>

          <button className="btn-primary w-full py-4 flex items-center justify-center gap-2">
            Sign In <LogIn size={18} />
          </button>
        </form>

        <p className="mt-8 text-center text-gray-400 text-sm">
          Don't have an account? <Link to="/register" className="text-primary-light hover:underline">Register Now</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
