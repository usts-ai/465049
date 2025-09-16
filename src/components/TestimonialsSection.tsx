import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const TestimonialsSection: React.FC = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Marie Dupont',
      role: 'Voyageuse Fréquente',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=256&q=80',
      content: 'SmartVoyageur a complètement changé ma façon de réserver des hôtels. L\'interface est intuitive et j\'adore avoir accès à des offres personnalisées en fonction de mes préférences. Je ne voyage plus sans consulter cette plateforme !',
      rating: 5
    },
    {
      id: 2,
      name: 'Thomas Leroy',
      role: 'Directeur d\'hôtel boutique',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=256&q=80',
      content: 'L\'extranet SmartVoyageur nous a permis d\'optimiser considérablement notre taux d\'occupation. Les algorithmes de gestion des disponibilités sont particulièrement efficaces pour éviter le surbooking tout en maximisant nos revenus.',
      rating: 5
    },
    {
      id: 3,
      name: 'Sophie Marchand',
      role: 'Voyageuse d\'affaires',
      avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=256&q=80',
      content: 'En tant que voyageuse d\'affaires, j\'apprécie particulièrement la fiabilité de SmartVoyageur. Je suis toujours sûre d\'avoir une chambre qui correspond à mes attentes, même lors de réservations de dernière minute.',
      rating: 4
    },
    {
      id: 4,
      name: 'Jean-Paul Martin',
      role: 'Responsable de chaîne hôtelière',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=256&q=80',
      content: 'L\'intégration avec notre PMS est fluide et les données sont synchronisées en temps réel. L\'algorithme de détection des chambres invendues nous a permis d\'augmenter notre chiffre d\'affaires de 15% en seulement trois mois.',
      rating: 5
    }
  ];

  const [active, setActive] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActive(prev => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [testimonials.length]);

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
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section className="py-20 bg-gradient-to-br from-[#f8f9fa] to-[#e9ecef]">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.span variants={itemVariants} className="text-[#007BFF] font-medium">
            Témoignages
          </motion.span>
          <motion.h2 
            variants={itemVariants}
            className="text-3xl md:text-4xl font-bold mt-2 mb-4"
          >
            Ce que nos utilisateurs disent
          </motion.h2>
          <motion.p 
            variants={itemVariants}
            className="text-gray-600 max-w-2xl mx-auto"
          >
            Découvrez les expériences de voyageurs et d'hôteliers qui utilisent notre plateforme au quotidien.
          </motion.p>
        </motion.div>

        <div className="relative">
          <div className="max-w-4xl mx-auto">
            <div className="overflow-hidden">
              <div className="relative">
                {testimonials.map((testimonial, index) => (
                  <motion.div
                    key={testimonial.id}
                    initial={{ opacity: 0, x: 100 }}
                    animate={{ 
                      opacity: index === active ? 1 : 0,
                      x: index === active ? 0 : 100,
                      position: index === active ? 'relative' : 'absolute'
                    }}
                    transition={{ duration: 0.5 }}
                    className="bg-white rounded-2xl shadow-xl p-8 md:p-10"
                  >
                    <div className="flex flex-col md:flex-row items-center md:items-start gap-6 md:gap-8">
                      <div className="flex-shrink-0">
                        <img 
                          src={testimonial.avatar} 
                          alt={testimonial.name}
                          className="w-20 h-20 rounded-full object-cover border-4 border-white shadow"
                        />
                      </div>
                      <div className="flex-1">
                        {/* Quote icon */}
                        <svg className="h-12 w-12 text-[#007BFF]/20 absolute top-6 right-6" fill="currentColor" viewBox="0 0 32 32" aria-hidden="true">
                          <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
                        </svg>
                        
                        <p className="text-gray-600 text-lg italic mb-6">{testimonial.content}</p>
                        
                        <div className="flex items-center justify-between">
                          <div>
                            <h4 className="font-semibold text-lg">{testimonial.name}</h4>
                            <p className="text-gray-500">{testimonial.role}</p>
                          </div>
                          <div className="flex">
                            {[...Array(5)].map((_, i) => (
                              <svg 
                                key={i}
                                className={`w-5 h-5 ${i < testimonial.rating ? 'text-yellow-400' : 'text-gray-300'}`}
                                fill="currentColor" 
                                viewBox="0 0 20 20"
                              >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Dots navigation */}
            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <motion.button
                  key={index}
                  onClick={() => setActive(index)}
                  className={`w-3 h-3 rounded-full ${active === index ? 'bg-[#007BFF]' : 'bg-gray-300'}`}
                  whileHover={{ scale: 1.2 }}
                  whileTap={{ scale: 0.9 }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
