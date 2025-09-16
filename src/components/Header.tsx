import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { IoSearchOutline, IoPersonOutline, IoMenuOutline, IoCloseOutline } from 'react-icons/io5';

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <motion.header 
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-lg py-3' : 'bg-transparent py-5'
      }`}
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <motion.div 
          className="flex items-center"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className={`text-2xl font-bold ${scrolled ? 'text-[#007BFF]' : 'text-white'}`}>
            SmartVoyageur
          </span>
        </motion.div>

        {/* Navigation pour desktop */}
        <nav className="hidden md:flex space-x-8">
          {['Accueil', 'Destinations', 'Hôtels', 'Offres', 'Contact'].map((item, index) => (
            <motion.a 
              key={index}
              href="#"
              className={`relative font-medium ${scrolled ? 'text-gray-800' : 'text-white'}`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              {item}
              <motion.span 
                className="absolute bottom-0 left-0 w-full h-0.5 bg-[#007BFF]"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.3 }}
              />
            </motion.a>
          ))}
        </nav>
        
        {/* Actions pour desktop */}
        <div className="hidden md:flex items-center space-x-4">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className={`p-2 rounded-full ${scrolled ? 'bg-gray-100 text-gray-700' : 'bg-white/20 text-white'}`}
          >
            <IoSearchOutline size={20} />
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center space-x-2 py-2 px-4 rounded-full bg-[#007BFF] text-white"
          >
            <IoPersonOutline size={20} />
            <span>Mon Compte</span>
          </motion.button>
        </div>

        {/* Menu burger pour mobile */}
        <div className="md:hidden">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setMenuOpen(!menuOpen)}
            className={`p-2 rounded-full ${scrolled ? 'bg-gray-100' : 'bg-white/20'}`}
          >
            {menuOpen ? (
              <IoCloseOutline size={24} className={scrolled ? 'text-gray-800' : 'text-white'} />
            ) : (
              <IoMenuOutline size={24} className={scrolled ? 'text-gray-800' : 'text-white'} />
            )}
          </motion.button>
        </div>
      </div>

      {/* Menu mobile */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden bg-white w-full shadow-lg"
        >
          <div className="container mx-auto px-4 py-4">
            <nav className="flex flex-col space-y-4">
              {['Accueil', 'Destinations', 'Hôtels', 'Offres', 'Contact'].map((item, index) => (
                <motion.a
                  key={index}
                  href="#"
                  className="text-gray-800 font-medium py-2 border-b border-gray-100"
                  whileHover={{ x: 10 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {item}
                </motion.a>
              ))}
              <div className="flex items-center justify-between pt-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center space-x-2 p-2 rounded-full bg-gray-100 text-gray-700"
                >
                  <IoSearchOutline size={20} />
                  <span>Rechercher</span>
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center space-x-2 py-2 px-4 rounded-full bg-[#007BFF] text-white"
                >
                  <IoPersonOutline size={20} />
                  <span>Mon Compte</span>
                </motion.button>
              </div>
            </nav>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
};

export default Header;
