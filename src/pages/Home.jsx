import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaGithub, FaLinkedin, FaDownload } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import { HiArrowRight } from 'react-icons/hi';

const Home = () => {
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

  return (
    <div className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-4xl w-full text-center"
      >
        <motion.div variants={itemVariants} className="mb-8">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4">
            Hi, I'm <span className="text-primary">Naushad Alam</span>
          </h1>
          <h2 className="text-2xl md:text-3xl text-gray-300 mb-6">
            Java Backend Developer
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Results-driven developer with 3+ years of experience architecting enterprise-grade
            microservices using Spring Boot. Specialized in REST APIs, AWS, Docker, Kubernetes,
            and building scalable distributed systems.
          </p>
        </motion.div>

        <motion.div variants={itemVariants} className="flex justify-center space-x-4 mb-12">
          <a
            href="https://github.com/Nau-shad"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-dark-100 rounded-full hover:bg-primary transition-colors transform hover:scale-110"
          >
            <FaGithub size={24} />
          </a>
          <a
            href="https://www.linkedin.com/in/naushad-alam-a3513924b/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-dark-100 rounded-full hover:bg-primary transition-colors transform hover:scale-110"
          >
            <FaLinkedin size={24} />
          </a>
          <a
            href="https://leetcode.com/u/Nau-shad/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-dark-100 rounded-full hover:bg-primary transition-colors transform hover:scale-110"
          >
            <SiLeetcode size={24} />
          </a>
        </motion.div>

        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/projects"
            className="inline-flex items-center justify-center px-8 py-3 bg-primary text-white font-medium rounded-lg hover:bg-blue-600 transition-colors transform hover:scale-105"
          >
            View My Work
            <HiArrowRight className="ml-2" size={20} />
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center px-8 py-3 bg-transparent border-2 border-primary text-primary font-medium rounded-lg hover:bg-primary hover:text-white transition-colors transform hover:scale-105"
          >
            Contact Me
          </Link>
          <a
            href="YOUR_GOOGLE_DRIVE_LINK_HERE"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-8 py-3 bg-dark-100 text-gray-300 font-medium rounded-lg hover:bg-dark-200 transition-colors transform hover:scale-105"
          >
            <FaDownload className="mr-2" size={18} />
            Resume
          </a>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center"
        >
          <div>
            <h3 className="text-4xl font-bold text-primary">3+</h3>
            <p className="text-gray-400 mt-2">Years Experience</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold text-primary">25+</h3>
            <p className="text-gray-400 mt-2">Projects Completed</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold text-primary">10K+</h3>
            <p className="text-gray-400 mt-2">Daily Transactions</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold text-primary">99.9%</h3>
            <p className="text-gray-400 mt-2">System Uptime</p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Home;
