import React from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, ChevronRight, Play } from 'lucide-react';
import EventCard from '../../components/EventCard/EventCard';

const Home = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-20 px-6">
        {/* Animated Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full filter blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 rounded-full filter blur-[100px] animate-pulse" style={{ animationDelay: '2s' }}></div>

        <div className="container mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary-light text-sm font-semibold mb-6">
              New: Annual Cultural Fest 2024 is Live!
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold mb-8 leading-tight">
              Unleash the <span className="neon-text bg-gradient-to-r from-primary to-accent-neon bg-clip-text text-transparent">Campus Vibe</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">
              Discover, join, and organize events that define your college life. From hackathons to cultural nights, everything is just a click away.
            </p>
          </motion.div>

          <motion.div 
            className="flex flex-col md:flex-row gap-4 justify-center items-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="relative w-full max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input 
                type="text" 
                placeholder="Search events, clubs..." 
                className="w-full pl-12 pr-6 py-4 rounded-2xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-primary/50 transition-all backdrop-blur-md"
              />
            </div>
            <button className="btn-primary py-4 px-8 flex items-center gap-2 text-lg">
              Explore Events <ChevronRight size={20} />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Featured Events */}
      <section className="py-24 px-6 container mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold mb-2">Featured Events</h2>
            <p className="text-gray-400">Handpicked experiences for you</p>
          </div>
          <button className="text-primary hover:text-primary-light flex items-center gap-1 font-semibold transition-colors">
            View All <ChevronRight size={18} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <EventCard key={i} />
          ))}
        </div>
      </section>

      {/* Statistics / Numbers */}
      <section className="py-20 bg-white/5 border-y border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            <StatItem number="500+" label="Active Events" />
            <StatItem number="50+" label="Student Clubs" />
            <StatItem number="10k+" label="Registered Students" />
            <StatItem number="1k+" label="Daily Visits" />
          </div>
        </div>
      </section>
    </div>
  );
};

const StatItem = ({ number, label }) => (
  <div className="p-6">
    <div className="text-4xl font-bold mb-2 neon-text text-primary-light">{number}</div>
    <div className="text-gray-400 text-sm uppercase tracking-widest">{label}</div>
  </div>
);

export default Home;
