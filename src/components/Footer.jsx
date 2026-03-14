import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="py-16 px-4 md:px-8 lg:px-16 bg-gradient-to-t from-gray-900 to-slate-900/50 text-white"
    >
      <div className="max-w-6xl mx-auto text-center space-y-8">
        
        {/* Top Section */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          
          {/* Logo & Description */}
          <div className="md:text-left">
            <h3 className="text-3xl font-black bg-gradient-to-r from-orange-400 to-amber-500 bg-clip-text text-transparent mb-4">
              John Carlo
            </h3>
            <p className="text-gray-400 leading-relaxed max-w-md">
              BS Information Technology student passionate about web development. Building projects to solve real problems and continuously learning new technologies.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-orange-400">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a href="#home" className="text-gray-300 hover:text-white transition-colors flex items-center space-x-2 group">
                  <span className="w-2 h-2 bg-orange-400 rounded-full group-hover:translate-x-1 transition-transform"></span>
                  <span>Home</span>
                </a>
              </li>
              <li>
                <a href="#about" className="text-gray-300 hover:text-white transition-colors flex items-center space-x-2 group">
                  <span className="w-2 h-2 bg-orange-400 rounded-full group-hover:translate-x-1 transition-transform"></span>
                  <span>About</span>
                </a>
              </li>
              <li>
                <a href="#skills" className="text-gray-300 hover:text-white transition-colors flex items-center space-x-2 group">
                  <span className="w-2 h-2 bg-orange-400 rounded-full group-hover:translate-x-1 transition-transform"></span>
                  <span>Skills</span>
                </a>
              </li>
              <li>
                <a href="#projects" className="text-gray-300 hover:text-white transition-colors flex items-center space-x-2 group">
                  <span className="w-2 h-2 bg-orange-400 rounded-full group-hover:translate-x-1 transition-transform"></span>
                  <span>Projects</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="text-xl font-bold mb-6 text-orange-400">Contact</h4>
            <div className="space-y-4 text-left">
              <p className="text-gray-400 flex items-center space-x-3">
                📧 <a href="mailto:johncarlo@example.com" className="hover:text-white transition-colors">johncarlo@example.com</a>
              </p>
              <p className="text-gray-400 flex items-center space-x-3">
                📱 <a href="tel:+639123456789" className="hover:text-white transition-colors font-mono">+63 912 345 6789</a>
              </p>
              <p className="text-gray-400 flex items-center space-x-3">
                <span>👨‍💻</span>
                <a href="https://github.com/K4zer" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors font-semibold">
                  github.com/K4zer
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 mt-12 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-sm">
            <p className="text-gray-400">
              © {new Date().getFullYear()} John Carlo Villanueva. Built with React + TailwindCSS + Vite.
            </p>
            <div className="flex space-x-6">
              <a href="#" aria-label="Twitter" className="text-gray-400 hover:text-white transition-colors w-10 h-10 flex items-center justify-center rounded-xl hover:bg-gray-800">
                🐦
              </a>
              <a href="https://github.com/K4zer" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="text-gray-400 hover:text-white transition-colors w-10 h-10 flex items-center justify-center rounded-xl hover:bg-gray-800">
                💻
              </a>
              <a href="mailto:johncarlo@example.com" aria-label="Email" className="text-gray-400 hover:text-white transition-colors w-10 h-10 flex items-center justify-center rounded-xl hover:bg-gray-800">
                ✉️
              </a>
              <a href="#" aria-label="LinkedIn" className="text-gray-400 hover:text-white transition-colors w-10 h-10 flex items-center justify-center rounded-xl hover:bg-gray-800">
                💼
              </a>
            </div>
          </div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;

