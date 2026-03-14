import { motion } from 'framer-motion';
import { useState } from 'react';

const Navbar = ({ darkMode, toggleDarkMode }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { name: 'About Me', link: '#about' },
    { name: 'Skills', link: '#skills' },
    { name: 'Projects', link: '#projects' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-6 left-1/2 transform -translate-x-1/2 z-50 w-[95vw] max-w-2xl backdrop-blur-xl bg-white/80 dark:bg-black/80 border border-white/20 dark:border-black/20 rounded-2xl shadow-2xl px-6 py-3"
    >
      <div className="flex items-center justify-between">
        <motion.a href="#home" className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
          Portfolio.
        </motion.a>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-6">
          {navItems.map((item) => (
            <motion.a
              key={item.name}
              href={item.link}
              className="text-lg font-semibold text-gray-700 dark:text-gray-300 hover:text-orange-500 transition-colors"
              whileHover={{ scale: 1.05 }}
            >
              {item.name}
            </motion.a>
          ))}
        </div>

        {/* Theme Toggle & Mobile Menu Button */}
        <div className="flex items-center space-x-4">
          <motion.button
            onClick={toggleDarkMode}
            className="p-2 rounded-xl bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            {darkMode ? '☀️' : '🌙'}
          </motion.button>
          
          {/* Mobile Menu Button */}
          <motion.button
            className="md:hidden p-2 rounded-xl bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            ☰
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="md:hidden mt-4 pt-4 border-t border-gray-200 dark:border-gray-700"
        >
          {navItems.map((item) => (
            <motion.a
              key={item.name}
              href={item.link}
              className="block py-3 text-lg font-semibold text-gray-700 dark:text-gray-300 hover:text-orange-500 transition-colors"
              onClick={() => setIsMenuOpen(false)}
              whileTap={{ scale: 0.98 }}
            >
              {item.name}
            </motion.a>
          ))}
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
