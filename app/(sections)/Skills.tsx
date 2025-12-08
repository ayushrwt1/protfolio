'use client';

import { motion } from 'framer-motion';
import { 
  SiReact, 
  SiNextdotjs, 
  SiJavascript, 
  SiTypescript, 
  SiRedux, 
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiRedis,
  SiPostgresql,
  SiGit,
  SiDocker,
//   SiAmazonaws,
  SiFigma,
  SiPostman
} from 'react-icons/si';

const skills = [
  {
    category: 'Frontend',
    items: [
      { name: 'React', level: 90, Icon: SiReact, color: '#61DAFB' },
      { name: 'Redux', level: 85, Icon: SiRedux, color: '#764ABC' },
      { name: 'Next.js', level: 85, Icon: SiNextdotjs, color: '#FFFFFF', darkColor: '#000000' },
      { name: 'JavaScript', level: 90, Icon: SiJavascript, color: '#F7DF1E' },
      { name: 'Tailwind CSS', level: 90, Icon: SiTailwindcss, color: '#06B6D4' },
      { name: 'TypeScript', level: 70, Icon: SiTypescript, color: '#3178C6' },
    ],
  },
  {
    category: 'Backend',
    items: [
      { name: 'Node.js', level: 85, Icon: SiNodedotjs, color: '#339933' },
      { name: 'Express', level: 80, Icon: SiExpress, color: '#FFFFFF', darkColor: '#000000' },
      { name: 'Redis', level: 75, Icon: SiRedis, color: '#DC382D' },
      { name: 'MongoDB', level: 75, Icon: SiMongodb, color: '#47A248' },
      { name: 'PostgreSQL', level: 70, Icon: SiPostgresql, color: '#4169E1' },
    ],
  },
  {
    category: 'Tools & Others',
    items: [
      { name: 'Git', level: 85, Icon: SiGit, color: '#F05032' },
      { name: 'Postman', level: 100, Icon: SiPostman, color: '#F24E1E' }
    ],
  },
];
    
export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-white dark:bg-gray-900/50">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Skills & <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Technologies</span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {skills.map((skillGroup, groupIndex) => (
            <motion.div
              key={skillGroup.category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: groupIndex * 0.1 }}
              className="bg-gray-50 dark:bg-gray-800/50 p-6 rounded-2xl border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow"
            >
              <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
                {skillGroup.category}
              </h3>
              <div className="space-y-6">
                {skillGroup.items.map((skill, index) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: groupIndex * 0.1 + index * 0.1 }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <skill.Icon 
                          className="text-2xl transition-colors" 
                          style={{ color: skill.color }}
                        />
                        <span className="font-medium text-gray-700 dark:text-gray-300">
                          {skill.name}
                        </span>
                      </div>
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: groupIndex * 0.1 + index * 0.1 }}
                        className="h-full bg-linear-to-r from-blue-600 to-purple-600 rounded-full"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}