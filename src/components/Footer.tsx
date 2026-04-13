import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-white py-12 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start">
          <Link to="/" className="flex flex-col">
            <span className="text-xl font-serif tracking-widest uppercase">Mylen R</span>
            <span className="text-[9px] tracking-[0.3em] uppercase text-gold">Dakar Premium Salon</span>
          </Link>
        </div>
        
        <p className="text-xs text-gray-400 font-light">
          © {new Date().getFullYear()} Mylen R. Tous droits réservés. Design by Excellence.
        </p>

        <div className="flex space-x-6">
          <Link to="/mentions-legales" className="text-xs tracking-widest uppercase text-gray-500 hover:text-dark transition-colors">
            Mentions Légales
          </Link>
          <Link to="/confidentialite" className="text-xs tracking-widest uppercase text-gray-500 hover:text-dark transition-colors">
            Confidentialité
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
