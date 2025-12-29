
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight, Instagram, Mail } from 'lucide-react';
import { COLORS } from '../constants';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'HOME', path: '/' },
    { name: 'SERIES', path: '/series' },
    { name: 'COLLECTING', path: '/collecting' },
    { name: 'ABOUT', path: '/about' },
    { name: 'CONTACT', path: '/contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-white/90 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="text-2xl font-serif tracking-widest font-bold text-secondary">
          HONG HYE KYUNG
        </Link>
        
        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-12">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path} 
              className={`text-sm tracking-widest hover:text-accent transition-colors ${location.pathname === link.path ? 'text-accent' : 'text-secondary'}`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Mobile Toggle */}
        <button className="md:hidden text-secondary" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white border-t border-gray-100 md:hidden animate-fade-in-down">
          <div className="flex flex-col p-6 space-y-6">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path} 
                className="text-lg font-serif tracking-widest text-secondary"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#F5F5F0] py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <h2 className="text-xl font-serif mb-6 tracking-widest">HONG HYE KYUNG</h2>
          <p className="text-gray-600 text-sm leading-relaxed mb-6">
            비단 위에 머무는 빛의 찰나를 기록하며,<br />
            당신의 공간에 시대를 초월하는 위로와 가치를 전달합니다.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="text-secondary hover:text-accent transition-colors"><Instagram size={20} /></a>
            <a href="#" className="text-secondary hover:text-accent transition-colors"><Mail size={20} /></a>
          </div>
        </div>
        
        <div className="flex flex-col space-y-4">
          <h3 className="text-sm font-bold tracking-widest text-secondary uppercase">Quick Links</h3>
          <Link to="/series" className="text-gray-500 hover:text-accent text-sm">Artwork Series</Link>
          <Link to="/collecting" className="text-gray-500 hover:text-accent text-sm">Art-Tech Guide</Link>
          <Link to="/about" className="text-gray-500 hover:text-accent text-sm">Artist Note</Link>
          <Link to="/contact" className="text-gray-500 hover:text-accent text-sm">Inquiry</Link>
        </div>

        <div>
          <h3 className="text-sm font-bold tracking-widest text-secondary uppercase mb-6">Newsletter</h3>
          <p className="text-xs text-gray-500 mb-4">매달 작가의 새로운 작업 소식과 아트테크 정보를 보내드립니다.</p>
          <div className="flex border-b border-gray-300 pb-2">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="bg-transparent text-sm w-full outline-none"
            />
            <button className="text-accent hover:translate-x-1 transition-transform">
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-gray-200 text-center">
        <p className="text-[10px] text-gray-400 tracking-widest uppercase">
          &copy; 2024 Hong Hye Kyung. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow pt-0">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
