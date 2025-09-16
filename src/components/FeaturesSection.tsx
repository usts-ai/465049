import React from 'react';
import { motion } from 'framer-motion';
import { 
  IoSearchCircleOutline, 
  IoCalendarOutline, 
  IoStatsChartOutline, 
  IoShieldCheckmarkOutline 
} from 'react-icons/io5';

const FeaturesSection: React.FC = () => {
  const features = [
    {
      icon: <IoSearchCircleOutline size={52} className="text-[#007BFF]" />,
      title: "Recherche Intelligente",
      description: "Notre algorithme intelligent analyse vos préférences pour vous proposer les hébergements qui correspondent parfaitement à vos attentes."
    },
    {
      icon: <IoCalendarOutline size={52} className="text-[#007BFF]" />,
      title: "Disponibilité en Temps Réel",
      description: "Accédez instantanément aux disponibilités des hôtels grâce à notre connexion directe avec leur système de gestion de propriété (PMS)."
    },
    {
      icon: <IoStatsChartOutline size={52} className="text-[#007BFF]" />,
      title: "Optimisation des Réservations",
      description: "Notre technologie analyse les taux d'occupation pour aider les hôteliers à maximiser leur remplissage et leurs revenus."
    },
    {
      icon: <IoShieldCheckmarkOutline size={52} className="text-[#007BFF]" />,
      title: "Prévention du Surbooking",
      description: "Notre algorithme intelligent calcule des quotas sécurisés pour garantir une expérience sans stress pour les hôteliers comme pour les voyageurs."
    }
  ];

  const fadeInUpVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i: number) => ({ 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.6,
        delay: 0.15 * i
      }
    })
  };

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
            Fonctionnalités Clés
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mt-2 mb-4"
          >
            Une Solution Complète pour l'Hôtellerie
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-gray-600 max-w-2xl mx-auto"
          >
            Découvrez comment SmartVoyageur révolutionne l'expérience de réservation d'hôtels
            en connectant les voyageurs aux meilleures offres et en aidant les hôteliers à optimiser leur activité.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              custom={index}
              variants={fadeInUpVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300"
            >
              <div className="bg-blue-50 rounded-full w-16 h-16 flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-[#007BFF] hover:bg-[#0056b3] text-white py-3 px-8 rounded-full font-medium"
          >
            En savoir plus
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;
