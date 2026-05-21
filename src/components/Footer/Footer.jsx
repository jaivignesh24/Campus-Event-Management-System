import React from 'react';
import { Mail, Phone, MapPin, Github, Twitter, Instagram } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-dark-bg border-t border-white/5 pt-16 pb-8">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-1">
          <h3 className="text-xl font-bold mb-6 neon-text">Campus Events</h3>
          <p className="text-gray-400 mb-6">
            Empowering students to discover, create, and manage amazing campus experiences.
          </p>
          <div className="flex gap-4">
            <SocialIcon icon={<Twitter size={18} />} />
            <SocialIcon icon={<Instagram size={18} />} />
            <SocialIcon icon={<Github size={18} />} />
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6">Quick Links</h4>
          <ul className="space-y-4 text-gray-400">
            <li><FooterLink label="Browse Events" /></li>
            <li><FooterLink label="Our Gallery" /></li>
            <li><FooterLink label="Club Activities" /></li>
            <li><FooterLink label="Terms of Service" /></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6">Support</h4>
          <ul className="space-y-4 text-gray-400">
            <li><FooterLink label="Help Center" /></li>
            <li><FooterLink label="Contact Us" /></li>
            <li><FooterLink label="FAQs" /></li>
            <li><FooterLink label="Feedback" /></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-6">Contact Info</h4>
          <ul className="space-y-4 text-gray-300">
            <li className="flex items-center gap-3"><MapPin size={18} className="text-primary" /> 123 University Ave</li>
            <li className="flex items-center gap-3"><Mail size={18} className="text-primary" /> support@campus.edu</li>
            <li className="flex items-center gap-3"><Phone size={18} className="text-primary" /> +1 (234) 567-890</li>
          </ul>
        </div>
      </div>
      
      <div className="container mx-auto px-6 mt-16 pt-8 border-t border-white/5 text-center text-gray-500 text-sm">
        <p>© {new Date().getFullYear()} Campus Event Management System. All rights reserved.</p>
      </div>
    </footer>
  );
};

const FooterLink = ({ label }) => (
  <a href="#" className="hover:text-primary-light transition-colors duration-200">{label}</a>
);

const SocialIcon = ({ icon }) => (
  <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-all duration-300 text-white">
    {icon}
  </a>
);

export default Footer;
