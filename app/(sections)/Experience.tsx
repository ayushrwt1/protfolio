"use client";

import { motion } from "framer-motion";

const experiences = [
  {
    company: "Emerson",
    position: "Engineer L1",
    period: "July 2023 - Present",
    duration: "2.5 years",
    description:
      "Results-driven Full-Stack Developer with 2.5+ years of experience in developing responsive web applications, optimizing API performance and developing RESTful APIs, and implementing schema-driven UI components. Proficient in React.js, Node.js, Express.js and Redux. Adept at collaborating with cross-functional teams to deliver scalable and maintainable solutions that enhance user experience.",
    achievements: [
      "Optimized API performance with Redis caching and Promise.all parallelization, reducing response time by 80% (40s to 8s)",
      "Built RESTful APIs using Node.js and Express.js with seamless CosmosDB integration",
      "Developed schema-driven UI architecture with React and JSON configurations, reducing development time and improving maintainability",
      "Created reusable MUI component library used across multiple projects for consistency and faster development",
    ],
    technologies: [
      "React",
      "Redux",
      "TypeScript",
      "Node.js",
      "Express",
      "Redis",
      "MUI",
    ],
  },
  {
    company: "Emerson",
    position: "Software Developer Intern",
    period: "Mar 2023 - Jun 2023",
    duration: "4 months",
    description: "",
    achievements: [
      "Developed web applications using HTML, CSS, JavaScript, and React, gaining practical front-end development experience",
      "Collaborated with senior developers to implement new features and enhancements, contributing to product improvements",
    ],
    technologies: ["React", "Redux"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 bg-gray-50 dark:bg-black">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Work{" "}
            <span className="bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            My professional journey and contributions
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {/* Timeline line */}
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-linear-to-b from-blue-600 via-purple-600 to-pink-600 hidden md:block" />

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <motion.div
                  key={exp.company}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="relative"
                >
                  {/* Timeline dot */}
                  <div className="absolute left-8 top-6 w-4 h-4 bg-blue-600 rounded-full border-4 border-white dark:border-gray-900 hidden md:block transform -translate-x-[7px]" />

                  <div className="md:ml-20 bg-white dark:bg-gray-800/50 p-6 md:p-8 rounded-2xl border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all hover:scale-[1.02]">
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
                          {exp.position}
                        </h3>
                        <p className="text-lg text-blue-600 dark:text-blue-400 font-semibold">
                          {exp.company}
                        </p>
                      </div>
                      <div className="flex flex-col items-end">
                        <span className="px-4 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full text-sm font-medium">
                          {exp.period}
                        </span>
                        <span className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                          {exp.duration}
                        </span>
                      </div>
                    </div>

                    <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                      {exp.description}
                    </p>

                    <div className="mb-4">
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                        Key Achievements:
                      </h4>
                      <ul className="space-y-2">
                        {exp.achievements.map((achievement, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-gray-600 dark:text-gray-400"
                          >
                            <span className="text-green-500 mt-1">✓</span>
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Total experience summary */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <div className="inline-block bg-linear-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-2xl shadow-xl">
              <p className="text-3xl font-bold">2+ Years</p>
              <p className="text-sm opacity-90">of Professional Experience</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
