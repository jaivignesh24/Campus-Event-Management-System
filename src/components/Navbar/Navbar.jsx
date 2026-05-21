import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Calendar } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-nav py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2">
          <div className="p-2 bg-primary rounded-lg shadow-neon">
            <Calendar size={24} className="text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight neon-text">Campus <span className="text-accent-neon">Events</span></span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <NavLink to="/" label="Home" />
          <NavLink to="/events" label="Events" />
          <NavLink to="/gallery" label="Gallery" />
          <NavLink to="/contact" label="Contact" />
          <Link to="/login" className="btn-glass">Login</Link>
          <Link to="/register" className="btn-primary">Register</Link>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-nav absolute top-full w-full p-6 flex flex-col gap-4 animate-in fade-in slide-in-from-top-4">
          <Link to="/" onClick={() => setMobileMenuOpen(false)}>Home</Link>
          <Link to="/events" onClick={() => setMobileMenuOpen(false)}>Events</Link>
          <Link to="/gallery" onClick={() => setMobileMenuOpen(false)}>Gallery</Link>
          <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
          <div className="pt-4 flex flex-col gap-2">
            <Link to="/login" className="btn-glass w-full text-center">Login</Link>
            <Link to="/register" className="btn-primary w-full text-center">Register</Link>
          </div>
        </div>
      )}
    </nav>
  );
};

const NavLink = ({ to, label }) => (
  <Link to={to} className="text-gray-300 hover:text-white transition-colors duration-200 font-medium">
    {label}
  </Link>
);

export default Navbar;
