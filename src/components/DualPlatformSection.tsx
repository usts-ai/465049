import React from 'react';
import { motion } from 'framer-motion';
import { IoPhonePortraitOutline, IoDesktopOutline, IoCheckmarkCircleOutline } from 'react-icons/io5';

const DualPlatformSection: React.FC = () => {
  const platforms = [
    {
      title: "Site Client",
      icon: <IoPhonePortraitOutline size={36} className="text-[#007BFF]" />,
      image: "https://images.unsplash.com/photo-1580674285054-bed31e145f59?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80",
      features: [
        "Recherche intuitive d'hôtels selon vos critères",
        "Visualisation des disponibilités en temps réel",
        "Réservation et paiement sécurisés",
        "Gestion de votre profil et de vos préférences",
        "Accès à des offres personnalisées",
        "Programme de fidélité avantageux"
      ]
    },
    {
      title: "Extranet Hôtelier",
      icon: <IoDesktopOutline size={36} className="text-[#007BFF]" />,
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80",
      features: [
        "Tableau de bord de gestion des plannings",
        "Détection intelligente des chambres invendues",
        "Calcul des quotas sécurisés pour éviter le surbooking",
        "Statistiques et analyses de performance",
        "Intégration avec votre PMS existant",
        "Gestion multi-établissements"
      ]
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-[#007BFF] font-medium"
          >
            Une Solution Complète
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mt-2 mb-4"
          >
            Une Plateforme, Deux Interfaces
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-gray-600 max-w-2xl mx-auto"
          >
            SmartVoyageur offre une expérience optimisée tant pour les voyageurs
            que pour les professionnels de l'hôtellerie.
          </motion.p>
        </div>

        <div className="space-y-20">
          {platforms.map((platform, index) => (
            <div 
              key={index}
              className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 items-center`}
            >
              {/* Image column */}
              <motion.div 
                className="lg:w-1/2"
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
              >
                <div className="relative">
                  <div className="absolute -inset-4 bg-[#007BFF]/10 rounded-xl transform -rotate-3"></div>
                  <img 
                    src={platform.image}
                    alt={platform.title}
                    className="rounded-lg shadow-xl relative z-10"
                  />
                  
                  {/* Floating badge */}
                  <motion.div 
                    className="absolute -top-6 -right-6 bg-white shadow-lg rounded-lg p-3 z-20 flex items-center"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10, delay: 0.4 }}
                    viewport={{ once: true }}
                  >
                    <div className="mr-3">{platform.icon}</div>
                    <span className="font-bold text-gray-800">{platform.title}</span>
                  </motion.div>
                </div>
              </motion.div>
              
              {/* Content column */}
              <motion.div 
                className="lg:w-1/2"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                viewport={{ once: true }}
              >
                <h3 className="text-2xl font-bold mb-6">{platform.title}</h3>
                <ul className="space-y-4">
                  {platform.features.map((feature, i) => (
                    <motion.li 
                      key={i}
                      className="flex items-start"
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.1 * i }}
                      viewport={{ once: true }}
                    >
                      <IoCheckmarkCircleOutline size={24} className="text-[#007BFF] mr-3 mt-0.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </motion.li>
                  ))}
                </ul>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="mt-8 py-3 px-8 bg-[#007BFF]/10 text-[#007BFF] font-medium rounded-full hover:bg-[#007BFF]/20 transition-colors"
                >
                  En savoir plus
                </motion.button>
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DualPlatformSection;
