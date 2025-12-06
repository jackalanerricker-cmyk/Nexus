import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';

export const ContactForm: React.FC = () => {
  const [focused, setFocused] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Logic to actually send data would go here
    setTimeout(() => setSubmitted(false), 3000);
  };

  const inputClasses = (name: string) => `
    w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-white 
    placeholder-zinc-600 focus:outline-none transition-all duration-300
    ${focused === name ? 'border-indigo-500/50 bg-white/10 shadow-[0_0_20px_rgba(99,102,241,0.1)]' : ''}
  `;

  return (
    <div className="w-full bg-zinc-900/80 border border-white/5 rounded-xl p-8 backdrop-blur-sm">
      <h3 className="text-2xl font-display mb-6">Initialize Project</h3>
      
      {submitted ? (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="h-64 flex flex-col items-center justify-center text-center space-y-4"
        >
          <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 border border-green-500/30">
            <Check size={32} />
          </div>
          <p className="text-lg font-bold">Transmission Received</p>
          <p className="text-zinc-500 text-sm">Our neural agents will process your request shortly.</p>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-zinc-500 ml-1">Identity</label>
              <input 
                type="text" 
                placeholder="Name or Org"
                className={inputClasses('name')}
                onFocus={() => setFocused('name')}
                onBlur={() => setFocused(null)}
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-zinc-500 ml-1">Contact Signal</label>
              <input 
                type="email" 
                placeholder="email@domain.com"
                className={inputClasses('email')}
                onFocus={() => setFocused('email')}
                onBlur={() => setFocused(null)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-zinc-500 ml-1">Project Parameters</label>
            <select 
              className={inputClasses('type')}
              onFocus={() => setFocused('type')}
              onBlur={() => setFocused(null)}
            >
              <option className="bg-zinc-900" value="">Select Budget Range</option>
              <option className="bg-zinc-900" value="small">£300 - £800 (Basic)</option>
              <option className="bg-zinc-900" value="medium">£800 - £2000 (Standard)</option>
              <option className="bg-zinc-900" value="large">£2000+ (Enterprise)</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-xs uppercase tracking-widest text-zinc-500 ml-1">Transmission Data</label>
            <textarea 
              rows={4}
              placeholder="Describe your vision..."
              className={inputClasses('message')}
              onFocus={() => setFocused('message')}
              onBlur={() => setFocused(null)}
            />
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-white text-black font-bold py-4 rounded-lg flex items-center justify-center gap-2 hover:bg-indigo-50 transition-colors"
          >
            <span>Execute Protocol</span>
            <ArrowRight size={16} />
          </motion.button>
        </form>
      )}
    </div>
  );
};