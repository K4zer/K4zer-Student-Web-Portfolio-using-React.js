import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import AOS from 'aos';

const Hero = ({ darkMode }) => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    AOS.refresh();
  }, []);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setMousePosition({ x: x / rect.width, y: y / rect.height });
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center py-20 px-4 lg:px-8 bg-gradient-to-br from-slate-50 via-blue-50 to-orange-50 dark:from-gray-900 dark:via-slate-800 dark:to-slate-900">
      <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        
        {/* Left - Bigger Interactive Photo Card */}
        <motion.div
          className="order-2 lg:order-1 relative"
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <div 
            className="relative mx-auto w-[320px] h-[420px] lg:w-[360px] lg:h-[460px] cursor-pointer group"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onMouseMove={handleMouseMove}
          >
            
            {/* Animated Card Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/90 via-slate-50/95 to-slate-100/90 dark:from-slate-800/90 dark:via-gray-800/95 dark:to-slate-900/90 backdrop-blur-3xl rounded-3xl shadow-2xl border-8 border-white/70 dark:border-slate-700/70 ring-4 ring-white/60 dark:ring-slate-600/60 transition-all duration-500 group-hover:shadow-[0_45px_80px_-20px_rgba(0,0,0,0.35)] group-hover:border-orange-200/50 z-0">
              {/* Dynamic gradient overlay based on mouse */}
              <div 
                className="absolute inset-0 bg-gradient-to-r from-orange-400/20 via-pink-500/10 to-purple-500/20 rounded-3xl blur-xl opacity-40 group-hover:opacity-60 transition-opacity duration-500 z-[-1]"
                style={{
                  transform: `translate(${mousePosition.x * -25}px, ${mousePosition.y * -25}px)`
                }}
              />
            </div>
            
            {/* Profile Photo with parallax */}
            <div className="absolute inset-4 rounded-2xl overflow-hidden shadow-2xl z-20 transition-all duration-700 group-hover:scale-[1.03]">
              <img
                src="/profile-pic.jpg"
                alt="John Carlo Villanueva"
                className="w-full h-full object-cover object-bottom group-hover:scale-110 transition-transform duration-700"
                loading="lazy"
              />
            </div>
            
            {/* Dynamic shine effect */}
            <div 
              className="absolute top-8 right-8 w-48 h-48 lg:w-56 lg:h-56 bg-gradient-to-l from-white/40 via-white/20 to-transparent rounded-3xl -skew-x-12 blur-3xl opacity-0 group-hover:opacity-100 transition-all duration-[1200ms] z-30 delay-150"
              style={{
                transform: `translate(${mousePosition.x * 50}px, ${mousePosition.y * 50}px)`
              }}
            />
            
            {/* Floating particles on hover */}
            {isHovered && (
              <>
                <div className="absolute top-12 left-12 w-4 h-4 bg-orange-400/80 rounded-full animate-ping opacity-75 z-30" />
                <div className="absolute bottom-16 right-16 w-3 h-3 bg-pink-400/80 rounded-full animate-bounce opacity-60 z-30 delay-100" />
                <div className="absolute top-24 left-24 w-5 h-5 bg-purple-400/70 rounded-full animate-pulse opacity-50 z-30 delay-200" />
              </>
            )}
          </div>
          
          <p className="text-sm text-center mt-8 font-mono text-gray-500 uppercase tracking-wider pt-2 border-t border-gray-200/50 dark:border-gray-700/50 mx-12">
            John Carlo Villanueva - BSIT Student
          </p>
        </motion.div>

        {/* Right - Content */}
        <motion.div
          initial={{ x: 60, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="order-1 lg:order-2 text-left space-y-8 max-w-2xl"
        >
          <div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black bg-gradient-to-r from-gray-900 via-orange-600 to-amber-600 bg-clip-text text-transparent leading-tight mb-4 tracking-tight">
              John Carlo
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-400 to-amber-500 rounded-full mb-8"></div>
          </div>

          <div className="space-y-6 text-xl lg:text-2xl text-gray-700 dark:text-gray-300 leading-relaxed">
            <p>
              Hello! I'm a <span className="font-bold text-orange-600 bg-orange-100/50 px-3 py-1 rounded-xl dark:bg-orange-900/50">Bachelor of Science in Information Technology</span> student passionate about technology.
            </p>
            <p>
              I love learning how websites and systems are built, especially <span className="font-bold bg-gradient-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent">web development</span> and solving real-world problems through code.
            </p>
            <p>
              My goal is to continuously improve my skills and build applications that make a positive impact.
            </p>
          </div>

          <motion.div 
            className="flex flex-col sm:flex-row gap-6 pt-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.05, y: -4 }}
              whileTap={{ scale: 0.98 }}
              className="bg-gradient-to-r from-orange-500 to-amber-500 text-white px-12 py-6 rounded-3xl text-xl font-bold shadow-2xl hover:shadow-3xl hover:from-orange-600 hover:to-amber-600 transition-all duration-300 backdrop-blur-md border border-orange-300/50"
            >
              Explore Projects →
            </motion.a>
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05, y: -4 }}
              whileTap={{ scale: 0.98 }}
              className="border-4 border-gray-200/50 dark:border-gray-600/50 text-gray-800 dark:text-gray-200 px-12 py-6 rounded-3xl text-xl font-bold hover:bg-gray-50 dark:hover:bg-gray-800 hover:border-gray-300 dark:hover:border-gray-500 transition-all duration-300 backdrop-blur-md shadow-xl hover:shadow-2xl"
            >
              Let's Connect
            </motion.a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

