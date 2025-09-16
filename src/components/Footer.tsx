import React from 'react';
import { motion } from 'framer-motion';
import { 
  IoLogoFacebook, 
  IoLogoTwitter, 
  IoLogoInstagram, 
  IoLogoLinkedin,
  IoMailOutline,
  IoCallOutline,
  IoLocationOutline,
  IoChevronForward
} from 'react-icons/io5';

const Footer: React.FC = () => {
  const footerLinks = [
    {
      title: 'À propos',
      links: ['Notre histoire', 'Notre équipe', 'Nos partenaires', 'Carrières']
    },
    {
      title: 'Services',
      links: ['Réservation d\'hôtels', 'Programme fidélité', 'Conciergerie', 'Voyages sur mesure']
    },
    {
      title: 'Support',
      links: ['Centre d\'aide', 'FAQ', 'Politique de confidentialité', 'Conditions générales']
    }
  ];

  const socialIcons = [
    { icon: <IoLogoFacebook size={22} />, color: '#3b5998' },
    { icon: <IoLogoTwitter size={22} />, color: '#1da1f2' },
    { icon: <IoLogoInstagram size={22} />, color: '#e1306c' },
    { icon: <IoLogoLinkedin size={22} />, color: '#0077b5' }
  ];

  return (
    <footer className="bg-gradient-to-r from-[#003366] to-[#001a33] text-white py-16">
      <div className="container mx-auto px-4">
        {/* Top section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            <h2 className="text-2xl font-bold">SmartVoyageur</h2>
            <p className="text-gray-300 pr-4">
              Votre plateforme innovante pour l'hôtellerie, permettant de rechercher et réserver des séjours flexibles avec une expérience utilisateur exceptionnelle.
            </p>
            <div className="flex space-x-3 pt-3">
              {socialIcons.map((social, index) => (
                <motion.a
                  key={index}
                  href="#"
                  whileHover={{ 
                    scale: 1.2, 
                    backgroundColor: social.color,
                    transition: { duration: 0.2 }
                  }}
                  whileTap={{ scale: 0.9 }}
                  className="bg-white/10 hover:text-white p-2.5 rounded-full flex items-center justify-center"
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Links */}
          {footerLinks.map((column, columnIndex) => (
            <motion.div
              key={columnIndex}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 * columnIndex }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <h3 className="text-lg font-semibold">{column.title}</h3>
              <ul className="space-y-3">
                {column.links.map((link, linkIndex) => (
                  <motion.li key={linkIndex}>
                    <motion.a
                      href="#"
                      className="text-gray-300 hover:text-white flex items-center group"
                      whileHover={{ x: 5 }}
                      transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    >
                      <IoChevronForward 
                        size={16} 
                        className="opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300" 
                      />
                      {link}
                    </motion.a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Contact section */}
        <motion.div 
          className="border-t border-white/10 pt-8 pb-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center space-x-3">
              <div className="bg-white/10 p-3 rounded-full">
                <IoLocationOutline size={20} />
              </div>
              <span className="text-gray-300">123 Avenue du Voyage, Paris 75001, France</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="bg-white/10 p-3 rounded-full">
                <IoCallOutline size={20} />
              </div>
              <span className="text-gray-300">+33 (0)1 23 45 67 89</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="bg-white/10 p-3 rounded-full">
                <IoMailOutline size={20} />
              </div>
              <span className="text-gray-300">contact@smartvoyageur.fr</span>
            </div>
          </div>
        </motion.div>

        {/* Copyright */}
        <motion.div 
          className="border-t border-white/10 mt-8 pt-8 text-center text-gray-400 text-sm"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <p>© {new Date().getFullYear()} SmartVoyageur. Tous droits réservés.</p>
          <div className="flex justify-center space-x-6 mt-4">
            <motion.a 
              href="#"
              whileHover={{ color: "#fff" }}
              className="hover:underline"
            >
              Confidentialité
            </motion.a>
            <motion.a 
              href="#"
              whileHover={{ color: "#fff" }}
              className="hover:underline"
            >
              Conditions générales
            </motion.a>
            <motion.a 
              href="#"
              whileHover={{ color: "#fff" }}
              className="hover:underline"
            >
              Plan du site
            </motion.a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
