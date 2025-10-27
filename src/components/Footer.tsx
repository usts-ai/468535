import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <motion.footer
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="bg-gradient-to-r from-gray-900 to-black text-white py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <motion.div variants={itemVariants}>
            <div className="flex items-center space-x-2 mb-6">
              <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-orange-400 rounded-full"></div>
              <span className="text-2xl font-bold bg-gradient-to-r from-pink-400 to-orange-300 bg-clip-text text-transparent">
                Afrique Cosmétique
              </span>
            </div>
            <p className="text-gray-300 mb-4">
              Découvrez la beauté authentique de l'Afrique à travers nos cosmétiques naturels et respectueux de l'environnement.
            </p>
            <div className="flex space-x-4">
              {['facebook', 'instagram', 'twitter', 'tiktok'].map((social) => (
                <motion.button
                  key={social}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  className="w-10 h-10 bg-gradient-to-r from-pink-500 to-orange-400 rounded-full flex items-center justify-center hover:shadow-lg transition-shadow border-none cursor-pointer"
                >
                  <span className="text-white font-bold text-sm">{social[0].toUpperCase()}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h3 className="text-lg font-semibold mb-6 text-pink-300">Navigation</h3>
            <ul className="space-y-3">
              {['Accueil', 'Produits', 'Collections', 'À propos', 'Contact'].map((item) => (
                <li key={item}>
                  <motion.button
                    whileHover={{ x: 5, color: '#ec4899' }}
                    className="text-gray-300 hover:text-pink-400 transition-colors duration-200 bg-transparent border-none cursor-pointer text-left"
                  >
                    {item}
                  </motion.button>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h3 className="text-lg font-semibold mb-6 text-pink-300">Catégories</h3>
            <ul className="space-y-3">
              {['Soins du visage', 'Soins capillaires', 'Parfums', 'Maquillage', 'Huiles essentielles'].map((item) => (
                <li key={item}>
                  <motion.button
                    whileHover={{ x: 5, color: '#ec4899' }}
                    className="text-gray-300 hover:text-pink-400 transition-colors duration-200 bg-transparent border-none cursor-pointer text-left"
                  >
                    {item}
                  </motion.button>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div variants={itemVariants}>
            <h3 className="text-lg font-semibold mb-6 text-pink-300">Newsletter</h3>
            <p className="text-gray-300 mb-4">
              Restez informé de nos dernières nouveautés et offres spéciales.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Votre email"
                className="flex-1 px-4 py-2 rounded-l-lg bg-gray-800 text-white placeholder-gray-400 border border-gray-700 focus:outline-none focus:border-pink-500"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-2 bg-gradient-to-r from-pink-500 to-orange-400 rounded-r-lg font-medium hover:shadow-lg transition-shadow"
              >
                S'abonner
              </motion.button>
            </div>
          </motion.div>
        </div>

        <motion.div
          variants={itemVariants}
          className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center"
        >
          <p className="text-gray-400 mb-4 md:mb-0">
            © 2024 Afrique Cosmétique. Tous droits réservés.
          </p>
          <div className="flex space-x-6">
            {['Mentions légales', 'Politique de confidentialité', 'CGV'].map((item) => (
              <motion.button
                key={item}
                whileHover={{ color: '#ec4899' }}
                className="text-gray-400 hover:text-pink-400 transition-colors duration-200 bg-transparent border-none cursor-pointer"
              >
                {item}
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
