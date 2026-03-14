import { motion } from 'framer-motion';

const About = () => {
  return (
    <motion.section
      id="about"
      className="py-24 px-4 md:px-8 lg:px-16 bg-gradient-to-b from-slate-50/30 to-blue-50/20 dark:from-gray-900/50 dark:to-slate-900/30"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="text-center mb-24"
          initial={{ scale: 0.9, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-black bg-gradient-to-r from-gray-900 to-orange-500 bg-clip-text text-transparent mb-6 tracking-tight">
            About Me
          </h2>
          <div className="w-32 h-1 bg-gradient-to-r from-orange-400 to-amber-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-20 items-start">

          {/* Left - Biggest Accomplishment */}
          <motion.div
            initial={{ x: -60, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="group"
          >
            <div className="bg-white/80 dark:bg-slate-800/60 backdrop-blur-xl rounded-3xl p-10 lg:p-12 border border-white/50 dark:border-slate-700/50 shadow-xl group-hover:shadow-2xl transition-all duration-700 hover:-translate-y-3 cursor-default relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-orange-400 to-amber-500 opacity-80"></div>
              <div className="relative z-10">
                <div className="flex items-center space-x-4 mb-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-amber-500 rounded-2xl flex items-center justify-center shadow-lg">
                    <span className="text-2xl font-bold text-white">🎖️</span>
                  </div>
                  <h3 className="text-3xl lg:text-4xl font-black bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
                    Biggest Accomplishment
                  </h3>
                </div>
                <p className="text-lg leading-relaxed text-gray-800 dark:text-gray-200 max-w-2xl mx-auto lg:ml-0">
                  My biggest accomplishment so far is successfully completing several academic projects that allowed me to apply programming and web development concepts. These projects helped me understand how to design systems, organize data, and solve real-world problems using technology.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right - Area of Interest */}
          <motion.div
            initial={{ x: 60, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="lg:order-first"
          >
            <div className="bg-gradient-to-br from-emerald-400/20 to-blue-400/20 backdrop-blur-xl rounded-3xl p-10 lg:p-12 border border-emerald-200/40 dark:border-emerald-800/60 shadow-2xl hover:shadow-3xl transition-all duration-700 hover:-translate-y-2 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-transparent to-blue-500/10 rotate-[-2deg] scale-105 -z-10"></div>
              <div className="relative z-10">
                <div className="flex items-center space-x-4 mb-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center shadow-lg ring-2 ring-emerald-200/50">
                    <span className="text-2xl font-bold text-white">🔍</span>
                  </div>
                  <h3 className="text-3xl lg:text-4xl font-black bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">
                    Area of Interest
                  </h3>
                </div>
                <p className="text-lg leading-relaxed text-gray-800 dark:text-gray-200 max-w-2xl mx-auto lg:mr-0">
                  I am interested in web development, backend systems, and database management. I enjoy learning how websites and systems are built and how different technologies work together to create functional applications.
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </motion.section>
  );
};

export default About;

