import React from 'react';
import { Calendar, MapPin, Users, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

const EventCard = () => {
  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="glass-card hover:border-primary/40 transition-all duration-300 group overflow-hidden"
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src="https://images.unsplash.com/photo-1540575861501-7cf05a4b125a?auto=format&fit=crop&q=80&w=800" 
          alt="Event" 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 right-4 p-2 bg-black/50 backdrop-blur-md rounded-full text-white hover:text-red-500 transition-colors cursor-pointer">
          <Heart size={18} />
        </div>
        <div className="absolute bottom-4 left-4 inline-block px-3 py-1 rounded-lg bg-primary/80 backdrop-blur-md text-white text-xs font-bold uppercase tracking-wider">
          Tech Fest
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-xl font-bold mb-3 line-clamp-1 group-hover:text-primary transition-colors">Innovate Web 2024</h3>
        
        <div className="space-y-3 mb-6">
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <Calendar size={16} className="text-primary" />
            <span>Oct 24, 2024 • 9:00 AM</span>
          </div>
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <MapPin size={16} className="text-primary" />
            <span>Auditorium Main Hall</span>
          </div>
          <div className="flex items-center gap-2 text-gray-400 text-sm">
            <Users size={16} className="text-primary" />
            <span>120+ Interested</span>
          </div>
        </div>

        <button className="w-full py-3 rounded-xl border border-white/10 group-hover:bg-primary group-hover:border-primary text-white font-semibold transition-all duration-300">
          Join Event
        </button>
      </div>
    </motion.div>
  );
};

export default EventCard;
