import { motion } from 'framer-motion';

const Skills = () => {
  const skillsData = {
    languages: [
      { name: 'HTML', icon: '⚡', level: '90%' },
      { name: 'CSS', icon: '🎨', level: '85%' },
      { name: 'JavaScript', icon: '⚛️', level: '70%' },
    ],
    frameworks: [
      { name: 'React.js', icon: '⚛️' },
    ],
    tools: [
      { name: 'VS Code', icon: '💻' },
      { name: 'GitHub', icon: '🐙' },
      { name: 'MySQL', icon: '🗃️' },
      { name: 'Web Browsers', icon: '🌐' },
    ]
  };

  return (
    <motion.section
      id="skills"
      className="py-24 px-4 md:px-8 lg:px-16 min-h-screen"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-gray-900 via-purple-900 to-black bg-clip-text text-transparent text-center mb-20">
          Skills
        </h2>

        <div className="grid md:grid-cols-2 gap-16">
          
          {/* Programming Languages */}
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-12 dark:text-white text-center md:text-left">
              Programming Languages
            </h3>
            <div className="space-y-8">
              {skillsData.languages.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  initial={{ x: -50, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2, duration: 0.6 }}
                  className="group"
                >
                  <div className="flex items-center space-x-4 mb-4">
                    <span className="text-3xl">{skill.icon}</span>
                    <h4 className="text-2xl font-semibold text-gray-900 group-hover:text-orange-500 transition-colors dark:text-white">
                      {skill.name}
                    </h4>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 mb-2 dark:bg-gray-700">
                    <div 
                      className="bg-gradient-to-r from-orange-500 to-purple-600 h-3 rounded-full relative overflow-hidden"
                      style={{ width: skill.level }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-purple-500 animate-pulse opacity-75 -skew-x-3 transform -translate-x-4 scale-x-[2]" />
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{skill.level}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Frameworks & Tools */}
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-8 dark:text-white text-center md:text-left">
              Frameworks &amp; Tools
            </h3>
            
            <div className="space-y-6">
              {/* Frameworks */}
              <div>
                <h4 className="text-2xl font-bold text-gray-900 mb-6 dark:text-white flex items-center space-x-3">
                  <span className="text-orange-500">⚛️</span>
                  Frameworks
                </h4>
                <div className="grid grid-cols-1 gap-4">
                  {skillsData.frameworks.map((framework, index) => (
                    <motion.div
                      key={framework.name}
                      initial={{ scale: 0.8, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5 }}
                      className="group p-6 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-800/50 dark:to-gray-900/50 border-2 border-blue-200/50 dark:border-gray-700 shadow-lg hover:shadow-2xl hover:-translate-y-2 hover:border-blue-300 transition-all duration-300"
                    >
                      <div className="flex items-center space-x-4">
                        <span className="text-3xl">{framework.icon}</span>
                        <h5 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600 dark:text-white transition-colors">
                          {framework.name}
                        </h5>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Tools */}
              <div>
                <h4 className="text-2xl font-bold text-gray-900 mb-6 dark:text-white flex items-center space-x-3 mt-12">
                  <span className="text-green-500">🛠️</span>
                  Tools &amp; Platforms
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-2 gap-4">
                  {skillsData.tools.map((tool, index) => (
                    <motion.div
                      key={tool.name}
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1, duration: 0.5 }}
                      className="group p-6 rounded-xl bg-gradient-to-br from-emerald-50 to-green-100 dark:from-gray-800/50 dark:to-gray-900/50 border border-emerald-200/50 dark:border-gray-700 hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                    >
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl">{tool.icon}</span>
                        <h5 className="text-lg font-semibold text-gray-900 group-hover:text-emerald-600 dark:text-white transition-colors">
                          {tool.name}
                        </h5>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                        Essential for development workflow
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Skills;
