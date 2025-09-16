import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { IoCalendarOutline, IoLocationOutline, IoPersonOutline, IoSearch } from 'react-icons/io5';

const HeroSection: React.FC = () => {
  const [searchForm, setSearchForm] = useState({
    destination: '',
    checkIn: '',
    checkOut: '',
    guests: 2
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setSearchForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Logique de recherche (mockée dans ce cas)
    console.log('Recherche soumise:', searchForm);
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <section className="relative h-screen min-h-[800px] bg-gradient-to-r from-[#001a33]/80 to-[#003366]/80 overflow-hidden">
      {/* Background Video ou Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80" 
          alt="Vue d'hôtel de luxe" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#001a33]/60 to-[#003366]/60 backdrop-blur-[2px]"></div>
      </div>

      <div className="container mx-auto px-4 h-full flex items-center relative z-10">
        <motion.div
          className="max-w-4xl"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants}>
            <span className="bg-[#007BFF] text-white px-4 py-1.5 rounded-full text-sm font-medium mb-6 inline-block">
              Réservation Simplifiée
            </span>
          </motion.div>
          
          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
          >
            Découvrez le confort <br />
            <span className="text-[#40E0D0]">sans compromis</span>
          </motion.h1>
          
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl"
          >
            Trouvez l'hébergement parfait pour votre prochain séjour avec notre plateforme innovante connectée à plus de 10 000 hôtels dans le monde entier.
          </motion.p>
          
          {/* Search Form with Animation */}
          <motion.div 
            variants={itemVariants}
            className="bg-white p-2 rounded-xl shadow-xl"
          >
            <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-2">
              <div className="flex-1 bg-gray-50 rounded-lg p-3 flex items-center">
                <IoLocationOutline className="text-gray-500 mr-2" size={22} />
                <input
                  type="text"
                  name="destination"
                  placeholder="Destination"
                  value={searchForm.destination}
                  onChange={handleChange}
                  className="w-full bg-transparent outline-none text-gray-700 placeholder-gray-500"
                />
              </div>
              
              <div className="flex flex-1 gap-2">
                <div className="flex-1 bg-gray-50 rounded-lg p-3 flex items-center">
                  <IoCalendarOutline className="text-gray-500 mr-2" size={22} />
                  <input
                    type="date"
                    name="checkIn"
                    value={searchForm.checkIn}
                    onChange={handleChange}
                    className="w-full bg-transparent outline-none text-gray-700"
                  />
                </div>
                
                <div className="flex-1 bg-gray-50 rounded-lg p-3 flex items-center">
                  <IoCalendarOutline className="text-gray-500 mr-2" size={22} />
                  <input
                    type="date"
                    name="checkOut"
                    value={searchForm.checkOut}
                    onChange={handleChange}
                    className="w-full bg-transparent outline-none text-gray-700"
                  />
                </div>
              </div>
              
              <div className="md:w-40 bg-gray-50 rounded-lg p-3 flex items-center">
                <IoPersonOutline className="text-gray-500 mr-2" size={22} />
                <select
                  name="guests"
                  value={searchForm.guests}
                  onChange={handleChange}
                  className="w-full bg-transparent outline-none text-gray-700"
                >
                  {[1, 2, 3, 4, 5, 6].map(num => (
                    <option key={num} value={num}>
                      {num} {num === 1 ? 'voyageur' : 'voyageurs'}
                    </option>
                  ))}
                </select>
              </div>
              
              <motion.button
                type="submit"
                className="bg-[#007BFF] hover:bg-[#0056b3] text-white rounded-lg px-6 py-3 flex items-center justify-center font-medium"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <IoSearch className="mr-2" size={20} />
                Rechercher
              </motion.button>
            </form>
          </motion.div>
          
          {/* Stats */}
          <motion.div 
            variants={containerVariants}
            className="flex flex-wrap gap-8 mt-12 text-white"
          >
            {[
              { number: '10 000+', label: 'Hôtels Partenaires' },
              { number: '350 000+', label: 'Réservations Annuelles' },
              { number: '4.8/5', label: 'Note Moyenne' }
            ].map((stat, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="flex flex-col"
              >
                <span className="text-3xl font-bold">{stat.number}</span>
                <span className="text-white/80">{stat.label}</span>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
      
      {/* Curved shape bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" className="w-full h-auto">
          <path 
            fill="#ffffff" 
            fillOpacity="1" 
            d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"
          ></path>
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;
