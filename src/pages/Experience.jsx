import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '../components/SectionTitle';
import { FaBriefcase, FaCheckCircle } from 'react-icons/fa';

const Experience = () => {
  const experiences = [
    {
      company: 'Justransform',
      position: 'Senior Java Backend Developer',
      duration: 'Jan 2024 – Present',
      location: 'Remote',
      highlights: [
        'Architected 5+ microservices handling 10K+ daily transactions with 99.9% uptime',
        'Implemented event-driven architecture using Apache Kafka for real-time data processing',
        'Optimized database queries reducing response time by 40%',
        'Led code reviews and mentored junior developers on best practices',
        'Integrated Redis caching layer improving API performance by 60%',
      ],
      technologies: [
        'Spring Boot',
        'Kafka',
        'Redis',
        'AWS',
        'Docker',
        'Kubernetes',
      ],
    },
    {
      company: 'Alignbits LLC',
      position: 'Java Backend Developer',
      duration: 'Jan 2023 – Jan 2024',
      location: 'Remote',
      highlights: [
        'Built 20+ REST APIs and ETL jobs processing 1M+ records daily',
        'Developed microservices with Spring Boot and Spring Cloud',
        'Implemented CI/CD pipelines using Jenkins and Docker',
        'Designed and optimized MySQL database schemas for high-volume transactions',
        'Collaborated with cross-functional teams using Agile methodologies',
      ],
      technologies: [
        'Spring Boot',
        'MySQL',
        'MongoDB',
        'Jenkins',
        'Docker',
        'REST APIs',
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <div className="min-h-screen pt-20 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionTitle
          title="Work Experience"
          subtitle="My professional journey building enterprise-grade applications"
        />

        <div className="relative mt-12">
          {/* Timeline Line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-primary to-transparent"></div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-12"
          >
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className={`relative flex flex-col md:flex-row gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline Dot */}
                <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 items-center justify-center">
                  <div className="w-4 h-4 bg-primary rounded-full border-4 border-dark-300"></div>
                </div>

                {/* Content */}
                <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="bg-dark-100 p-6 rounded-lg shadow-lg hover:shadow-2xl transition-all"
                  >
                    {/* Company Header */}
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-2xl font-bold text-primary mb-1">
                          {exp.company}
                        </h3>
                        <p className="text-xl text-white font-medium">{exp.position}</p>
                      </div>
                      <FaBriefcase className="text-primary text-2xl flex-shrink-0" />
                    </div>

                    <div className="flex flex-wrap gap-2 mb-4">
                      <span className="px-3 py-1 bg-dark-300 text-gray-300 rounded-full text-sm">
                        {exp.duration}
                      </span>
                      <span className="px-3 py-1 bg-dark-300 text-gray-300 rounded-full text-sm">
                        {exp.location}
                      </span>
                    </div>

                    {/* Highlights */}
                    <div className="mb-4">
                      <h4 className="text-lg font-semibold text-white mb-3">Key Achievements:</h4>
                      <ul className="space-y-2">
                        {exp.highlights.map((highlight, idx) => (
                          <li key={idx} className="flex items-start space-x-2">
                            <FaCheckCircle className="text-primary mt-1 flex-shrink-0" />
                            <span className="text-gray-300 text-sm leading-relaxed">
                              {highlight}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div>
                      <h4 className="text-sm font-semibold text-gray-400 mb-2">
                        Technologies Used:
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 bg-primary/10 text-primary rounded-md text-xs font-medium border border-primary/20"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </div>

                {/* Spacer for alternating layout */}
                <div className="hidden md:block md:w-1/2"></div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Summary Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-16 bg-gradient-to-r from-dark-100 to-dark-200 p-8 rounded-lg"
        >
          <h3 className="text-2xl font-bold text-white mb-6 text-center">Career Highlights</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">3+</div>
              <p className="text-gray-300">Years Experience</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">5+</div>
              <p className="text-gray-300">Microservices Built</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">20+</div>
              <p className="text-gray-300">REST APIs Created</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">1M+</div>
              <p className="text-gray-300">Records/Day Processed</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Experience;
