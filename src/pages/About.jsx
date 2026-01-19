import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '../components/SectionTitle';
import { FaGraduationCap, FaAward, FaCode } from 'react-icons/fa';

const About = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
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

  const certifications = [
    'AWS Certified Cloud Practitioner',
    'Spring Boot Master Class',
    'Java Masterclass',
  ];

  return (
    <div className="min-h-screen pt-20 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionTitle
          title="About Me"
          subtitle="Learn more about my background, education, and certifications"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-2 gap-12 mt-12"
        >
          {/* Professional Summary */}
          <motion.div variants={itemVariants} className="space-y-6">
            <div className="flex items-center space-x-3 mb-4">
              <FaCode className="text-primary text-3xl" />
              <h3 className="text-2xl font-bold text-white">Professional Summary</h3>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Results-driven Java Backend Developer with 3 years of experience architecting
              enterprise-grade microservices using Spring Boot. Proven expertise in REST APIs,
              AWS, Docker, Kubernetes, Redis, and CI/CD pipelines.
            </p>
            <p className="text-gray-300 leading-relaxed">
              I specialize in building scalable, high-performance distributed systems that
              handle millions of transactions. My approach combines strong technical fundamentals
              with a deep understanding of business requirements to deliver solutions that drive
              real value.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="bg-dark-100 p-4 rounded-lg">
                <h4 className="text-primary font-semibold mb-2">Location</h4>
                <p className="text-gray-300">Ranchi, Jharkhand, India</p>
              </div>
              <div className="bg-dark-100 p-4 rounded-lg">
                <h4 className="text-primary font-semibold mb-2">Email</h4>
                <p className="text-gray-300 text-sm break-all">naushadalam010102@gmail.com</p>
              </div>
              <div className="bg-dark-100 p-4 rounded-lg">
                <h4 className="text-primary font-semibold mb-2">Phone</h4>
                <p className="text-gray-300">+91-9319469325</p>
              </div>
              <div className="bg-dark-100 p-4 rounded-lg">
                <h4 className="text-primary font-semibold mb-2">Portfolio</h4>
                <a
                  href="https://naushadalam-portfolio.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline text-sm"
                >
                  naushadalam-portfolio.com
                </a>
              </div>
            </div>
          </motion.div>

          {/* Education & Certifications */}
          <motion.div variants={itemVariants} className="space-y-8">
            {/* Education */}
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <FaGraduationCap className="text-primary text-3xl" />
                <h3 className="text-2xl font-bold text-white">Education</h3>
              </div>
              <div className="bg-dark-100 p-6 rounded-lg hover:bg-dark-200 transition-colors">
                <h4 className="text-xl font-semibold text-primary mb-2">
                  Master of Computer Applications
                </h4>
                <p className="text-gray-300 font-medium">Ranchi University</p>
                <p className="text-gray-400 text-sm mt-2">2023</p>
              </div>
            </div>

            {/* Certifications */}
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <FaAward className="text-primary text-3xl" />
                <h3 className="text-2xl font-bold text-white">Certifications</h3>
              </div>
              <div className="space-y-3">
                {certifications.map((cert, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="bg-dark-100 p-4 rounded-lg hover:bg-dark-200 transition-colors flex items-center"
                  >
                    <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                    <p className="text-gray-300">{cert}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Key Highlights */}
        <motion.div
          variants={itemVariants}
          initial="hidden"
          animate="visible"
          className="mt-16 bg-gradient-to-r from-dark-100 to-dark-200 p-8 rounded-lg"
        >
          <h3 className="text-2xl font-bold text-white mb-6 text-center">Key Highlights</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">5+</div>
              <p className="text-gray-300">Microservices Architected</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">1M+</div>
              <p className="text-gray-300">Records Processed Daily</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary mb-2">99.9%</div>
              <p className="text-gray-300">System Uptime</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
