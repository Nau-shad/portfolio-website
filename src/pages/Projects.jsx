import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '../components/SectionTitle';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      title: 'Logistics Package Tracking System',
      description:
        'Enterprise-grade real-time package tracking system built with microservices architecture. Handles 1M+ packages per day with sub-second latency. Features event-driven processing, distributed caching, and real-time notifications.',
      technologies: [
        'Spring Boot',
        'Apache Kafka',
        'Redis',
        'React.js',
        'Docker',
        'Kubernetes',
        'MySQL',
        'WebSocket',
      ],
      highlights: [
        'Processes 1M+ packages daily',
        'Real-time tracking with WebSocket',
        'Event-driven architecture with Kafka',
        'Distributed caching with Redis',
        '99.9% uptime with auto-scaling',
      ],
      github: 'https://github.com/Arvind171219',
      demo: '#',
    },
    {
      title: 'Microservices E-Commerce Platform',
      description:
        'Scalable e-commerce platform with multiple microservices for user management, product catalog, order processing, and payment integration. Implements circuit breaker pattern and distributed tracing.',
      technologies: [
        'Spring Cloud',
        'MongoDB',
        'RabbitMQ',
        'Docker',
        'Jenkins',
        'OAuth2',
        'Hystrix',
      ],
      highlights: [
        'Service discovery with Eureka',
        'API Gateway with Spring Cloud Gateway',
        'Distributed tracing with Zipkin',
        'Secure authentication with OAuth2',
        'Automated CI/CD pipeline',
      ],
      github: 'https://github.com/Arvind171219',
      demo: '#',
    },
    {
      title: 'ETL Data Processing Pipeline',
      description:
        'High-performance ETL pipeline for processing large datasets from multiple sources. Implements batch processing, data validation, transformation, and loading into data warehouse.',
      technologies: [
        'Spring Batch',
        'PostgreSQL',
        'AWS S3',
        'Apache Camel',
        'Spring Integration',
      ],
      highlights: [
        'Processes 1M+ records daily',
        'Multi-threaded batch processing',
        'Data validation and cleansing',
        'Scheduled job execution',
        'Error handling and retry mechanism',
      ],
      github: 'https://github.com/Arvind171219',
      demo: '#',
    },
    {
      title: 'REST API Gateway Service',
      description:
        'Centralized API gateway service providing authentication, rate limiting, request routing, and monitoring for microservices ecosystem. Built with Spring Cloud Gateway.',
      technologies: [
        'Spring Cloud Gateway',
        'Redis',
        'JWT',
        'Prometheus',
        'Grafana',
        'Docker',
      ],
      highlights: [
        'JWT-based authentication',
        'Rate limiting with Redis',
        'Request/response logging',
        'Circuit breaker integration',
        'Real-time monitoring dashboard',
      ],
      github: 'https://github.com/Arvind171219',
      demo: '#',
    },
  ];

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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <div className="min-h-screen pt-20 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="Featured Projects"
          subtitle="Showcasing my expertise in building scalable, production-ready applications"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-2 gap-8 mt-12"
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="bg-dark-100 rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all"
            >
              <div className="p-6">
                {/* Project Header */}
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                  <div className="flex space-x-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-primary transition-colors"
                      aria-label="GitHub"
                    >
                      <FaGithub size={24} />
                    </a>
                    {project.demo !== '#' && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-400 hover:text-primary transition-colors"
                        aria-label="Live Demo"
                      >
                        <FaExternalLinkAlt size={20} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Description */}
                <p className="text-gray-300 mb-4 leading-relaxed">{project.description}</p>

                {/* Highlights */}
                <div className="mb-4">
                  <h4 className="text-sm font-semibold text-gray-400 mb-2">Key Features:</h4>
                  <ul className="space-y-1">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx} className="text-gray-300 text-sm flex items-start">
                        <span className="text-primary mr-2">•</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies */}
                <div>
                  <h4 className="text-sm font-semibold text-gray-400 mb-2">Tech Stack:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-dark-300 text-gray-300 rounded-md text-xs font-medium hover:bg-primary hover:text-white transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Accent */}
              <div className="h-1 bg-gradient-to-r from-primary to-blue-400"></div>
            </motion.div>
          ))}
        </motion.div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-300 mb-4">
            Want to see more? Check out my GitHub for additional projects and contributions.
          </p>
          <a
            href="https://github.com/Arvind171219"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-8 py-3 bg-dark-100 text-gray-300 font-medium rounded-lg hover:bg-primary hover:text-white transition-colors transform hover:scale-105"
          >
            <FaGithub className="mr-2" size={20} />
            View GitHub Profile
          </a>
        </motion.div>
      </div>
    </div>
  );
};

export default Projects;
