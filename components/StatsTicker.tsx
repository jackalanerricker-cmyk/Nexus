import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Layout, Shield, Cpu } from 'lucide-react';

const features = [
  {
    icon: <Layout className="w-6 h-6" />,
    title: "Generative UI Systems",
    desc: "Interfaces that adapt in real-time to user behavior patterns."
  },
  {
    icon: <Cpu className="w-6 h-6" />,
    title: "Neural Automations",
    desc: "Self-healing workflows powered by predictive AI models."
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Liquid Motion",
    desc: "60fps animations optimized for WebGL and GPU acceleration."
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Quantum Security",
    desc: "Decentralized architecture protecting your core assets."
  }
];

export const StatsTicker: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
      {features.map((item, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: i * 0.1 }}
          whileHover={{ y: -5 }}
          className="group relative p-8 bg-zinc-900/40 border border-white/5 hover:bg-white/5 transition-all duration-300 rounded-sm overflow-hidden"
        >
          {/* Subtle Glow Effect on Hover - CSS based for performance */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-tr from-indigo-500/10 to-transparent pointer-events-none" />
          
          <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-100 group-hover:text-indigo-400 transition-all duration-500 transform group-hover:scale-110">
            {item.icon}
          </div>
          <h3 className="text-xl font-display font-bold mb-4 mt-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-500 group-hover:to-indigo-300 transition-all">
            {item.title}
          </h3>
          <p className="text-sm text-slate-400 leading-relaxed border-l-2 border-transparent group-hover:border-indigo-500/50 pl-0 group-hover:pl-4 transition-all duration-300">
            {item.desc}
          </p>
        </motion.div>
      ))}
    </div>
  );
};