import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '../components/SectionTitle';
import {
  SiSpring,
  SiSpringboot,
  SiHibernate,
  SiReact,
  SiMysql,
  SiMongodb,
  SiRedis,
  SiAmazonwebservices,
  SiDocker,
  SiKubernetes,
  SiJenkins,
  SiApachekafka,
  SiRabbitmq,
  SiGit,
  SiPostman,
  SiCplusplus,
  SiJavascript,
  SiHtml5,
  SiCss3,
} from 'react-icons/si';
import { FaJava } from 'react-icons/fa';

const Skills = () => {
  const skillCategories = [
    {
      category: 'Languages',
      skills: [
        { name: 'Java', icon: <FaJava />, level: 95 },
        { name: 'C++', icon: <SiCplusplus />, level: 85 },
        { name: 'SQL', icon: <SiMysql />, level: 90 },
      ],
    },
    {
      category: 'Backend & Frameworks',
      skills: [
        { name: 'Spring Boot', icon: <SiSpringboot />, level: 95 },
        { name: 'Spring Cloud', icon: <SiSpring />, level: 90 },
        { name: 'Hibernate', icon: <SiHibernate />, level: 85 },
      ],
    },
    {
      category: 'Frontend',
      skills: [
        { name: 'HTML5', icon: <SiHtml5 />, level: 95 },
        { name: 'CSS3', icon: <SiCss3 />, level: 90 },
        { name: 'JavaScript', icon: <SiJavascript />, level: 85 },
        { name: 'React.js', icon: <SiReact />, level: 80 },
      ],
    },
    {
      category: 'Databases',
      skills: [
        { name: 'MySQL', icon: <SiMysql />, level: 90 },
        { name: 'MongoDB', icon: <SiMongodb />, level: 85 },
        { name: 'Redis', icon: <SiRedis />, level: 85 },
      ],
    },
    {
      category: 'Cloud & DevOps',
      skills: [
        { name: 'AWS', icon: <SiAmazonwebservices />, level: 85 },
        { name: 'Docker', icon: <SiDocker />, level: 90 },
        { name: 'Kubernetes', icon: <SiKubernetes />, level: 80 },
        { name: 'Jenkins', icon: <SiJenkins />, level: 85 },
      ],
    },
    {
      category: 'Message Queues & Tools',
      skills: [
        { name: 'Kafka', icon: <SiApachekafka />, level: 85 },
        { name: 'RabbitMQ', icon: <SiRabbitmq />, level: 80 },
        { name: 'Git', icon: <SiGit />, level: 90 },
        { name: 'Postman', icon: <SiPostman />, level: 90 },
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <div className="min-h-screen pt-20 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionTitle
          title="Technical Skills"
          subtitle="Technologies and tools I use to build scalable applications"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-2 gap-8 mt-12"
        >
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              variants={itemVariants}
              className="bg-dark-100 p-6 rounded-lg hover:bg-dark-200 transition-colors"
            >
              <h3 className="text-2xl font-bold text-primary mb-6">{category.category}</h3>
              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <span className="text-2xl text-primary">{skill.icon}</span>
                        <span className="text-gray-300 font-medium">{skill.name}</span>
                      </div>
                      <span className="text-gray-400 text-sm">{skill.level}%</span>
                    </div>
                    <div className="w-full bg-dark-300 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: categoryIndex * 0.1 + skillIndex * 0.1 }}
                        className="bg-gradient-to-r from-primary to-blue-400 h-2 rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Skills Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12 bg-gradient-to-r from-dark-100 to-dark-200 p-8 rounded-lg"
        >
          <h3 className="text-2xl font-bold text-white mb-4 text-center">Additional Expertise</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'JUnit',
              'Mockito',
              'JMeter',
              'REST APIs',
              'Microservices',
              'CI/CD Pipelines',
              'System Design',
              'ETL Processes',
              'Agile/Scrum',
              'Code Review',
            ].map((skill, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + index * 0.05 }}
                className="px-4 py-2 bg-dark-300 text-gray-300 rounded-full hover:bg-primary hover:text-white transition-colors cursor-default"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Skills;
