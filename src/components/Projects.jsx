import { motion } from 'framer-motion';

const projects = [
  {
    title: "Todo App", 
    description: "Simple todo application with local storage persistence and responsive design. Learned React hooks and state management.",
    tech: ["React", "Tailwind CSS", "Local Storage", "React Hooks"],
image: "/todo-app-screenshot.png",
    github: "https://github.com/K4zer/todo-app",
    gradient: "from-emerald-500 to-teal-600"
  },
  {
    title: "Health Meal Planner",
    description: "Meal planning application for healthy eating. Track nutrition, create meal plans, and manage diet goals.",
    tech: ["React", "Tailwind CSS", "Local Storage", "Responsive Design"],
    image: "/src/assets/hero.png",
    github: "https://github.com/K4zer/HealtmealPlanner",
    gradient: "from-green-500 to-emerald-600"
  },
  {
    title: "Personal Portfolio",
    description: "This professional portfolio website showcasing your skills and projects.",
    tech: ["React", "Tailwind CSS v4", "Vite", "Framer Motion"],
    image: "/src/assets/vite.svg",
    github: "https://github.com/K4zer/portfolio",
    gradient: "from-blue-500 to-purple-600"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-4 md:px-8 lg:px-16 bg-gradient-to-b from-slate-50/50 dark:from-slate-900/50 to-transparent min-h-screen flex items-center">
      <div className="max-w-6xl mx-auto w-full">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent mb-6">
            Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-amber-500 mx-auto rounded-full shadow-md"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -12, transition: { duration: 0.3 } }}
              className="group overflow-hidden rounded-3xl bg-white/80 dark:bg-slate-800/80 backdrop-blur-xl border border-white/50 dark:border-slate-700/50 shadow-2xl hover:shadow-3xl hover:border-orange-200/50 transition-all duration-500 cursor-pointer"
            >
              <div className={`h-52 ${project.gradient} group-hover:scale-110 transition-transform duration-700 flex items-center justify-center relative overflow-hidden`}
              >
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-28 h-28 opacity-10 group-hover:opacity-20 transition-opacity" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              
              <div className="p-8 pb-10">
                <motion.h3 
                  whileHover={{ scale: 1.02 }}
                  className="text-2xl lg:text-3xl font-black text-gray-900 dark:text-white mb-4 leading-tight"
                >
                  {project.title}
                </motion.h3>
                
                <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed text-lg line-clamp-3"
                >
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map((tech) => (
                    <span 
                      key={tech} 
                      className="px-4 py-2 bg-gradient-to-r from-orange-100 to-amber-100 dark:from-orange-900/50 dark:to-amber-900/50 text-orange-800 dark:text-orange-200 text-sm rounded-full font-semibold border border-orange-200/50 shadow-sm hover:shadow-md transition-all"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-4 pt-2">
                  <motion.a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.05, x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 bg-gradient-to-r from-emerald-500 to-teal-600 text-white py-4 px-8 rounded-2xl font-bold text-lg shadow-xl hover:shadow-2xl hover:from-emerald-600 hover:to-teal-700 transition-all duration-300 text-center"
                  >
                    👨‍💻 View on GitHub
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
