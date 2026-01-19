import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '../components/SectionTitle';
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaPaperPlane,
} from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState(false);

  const contactInfo = [
    {
      icon: <FaEnvelope />,
      label: 'Email',
      value: 'naushadalam010102@gmail.com',
      link: 'mailto:naushadalam010102@gmail.com',
    },
    {
      icon: <FaPhone />,
      label: 'Phone',
      value: '+91-9319469325',
      link: 'tel:+919319469325',
    },
    {
      icon: <FaMapMarkerAlt />,
      label: 'Location',
      value: 'Ranchi, Jharkhand, India',
      link: null,
    },
  ];

  const socialLinks = [
    {
      name: 'GitHub',
      url: 'https://github.com/Nau-shad',
      icon: <FaGithub size={28} />,
      color: 'hover:text-gray-400',
    },
    {
      name: 'LinkedIn',
      url: 'https://www.linkedin.com/in/naushad-alam-a3513924b/',
      icon: <FaLinkedin size={28} />,
      color: 'hover:text-blue-500',
    },
    {
      name: 'LeetCode',
      url: 'https://leetcode.com/u/Nau-shad/',
      icon: <SiLeetcode size={28} />,
      color: 'hover:text-yellow-500',
    },
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError(false);

    // Web3Forms configuration
    const formDataToSend = new FormData();
    formDataToSend.append('access_key', '18ca43a5-5b2b-4ff9-b61a-57c0b82d70e7');
    formDataToSend.append('name', formData.name);
    formDataToSend.append('email', formData.email);
    formDataToSend.append('subject', formData.subject);
    formDataToSend.append('message', formData.message);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formDataToSend,
      });

      const data = await response.json();

      if (data.success) {
        console.log('Email sent successfully!');
        setSubmitted(true);
        setSending(false);
        setTimeout(() => {
          setSubmitted(false);
          setFormData({ name: '', email: '', subject: '', message: '' });
        }, 5000);
      } else {
        console.error('Failed to send email:', data);
        setError(true);
        setSending(false);
        setTimeout(() => {
          setError(false);
        }, 5000);
      }
    } catch (error) {
      console.error('Failed to send email:', error);
      setError(true);
      setSending(false);
      setTimeout(() => {
        setError(false);
      }, 5000);
    }
  };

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
    <div className="min-h-screen pt-20 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <SectionTitle
          title="Get In Touch"
          subtitle="Have a project in mind or want to collaborate? Let's connect!"
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid md:grid-cols-2 gap-12 mt-12"
        >
          {/* Contact Information */}
          <motion.div variants={itemVariants} className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">Contact Information</h3>
              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ x: 5 }}
                    className="flex items-center space-x-4 p-4 bg-dark-100 rounded-lg hover:bg-dark-200 transition-colors"
                  >
                    <div className="text-primary text-2xl">{info.icon}</div>
                    <div>
                      <p className="text-gray-400 text-sm">{info.label}</p>
                      {info.link ? (
                        <a
                          href={info.link}
                          className="text-gray-300 hover:text-primary transition-colors"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-gray-300">{info.value}</p>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">Connect With Me</h3>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className={`p-4 bg-dark-100 rounded-lg text-gray-300 ${social.color} transition-colors`}
                    aria-label={social.name}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Availability */}
            <div className="bg-gradient-to-r from-primary/10 to-blue-500/10 border border-primary/20 p-6 rounded-lg">
              <h3 className="text-xl font-bold text-white mb-3">Availability</h3>
              <p className="text-gray-300 leading-relaxed">
                I'm currently open to new opportunities and collaborations. Feel free to reach out
                if you'd like to discuss potential projects or just want to connect!
              </p>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div variants={itemVariants}>
            <div className="bg-dark-100 p-8 rounded-lg">
              <h3 className="text-2xl font-bold text-white mb-6">Send Me a Message</h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-gray-300 mb-2 font-medium">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-dark-300 text-gray-300 border border-gray-700 rounded-lg focus:outline-none focus:border-primary transition-colors"
                    placeholder="Your Name"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-gray-300 mb-2 font-medium">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-dark-300 text-gray-300 border border-gray-700 rounded-lg focus:outline-none focus:border-primary transition-colors"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-gray-300 mb-2 font-medium">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-dark-300 text-gray-300 border border-gray-700 rounded-lg focus:outline-none focus:border-primary transition-colors"
                    placeholder="What's this about?"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-gray-300 mb-2 font-medium">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="5"
                    className="w-full px-4 py-3 bg-dark-300 text-gray-300 border border-gray-700 rounded-lg focus:outline-none focus:border-primary transition-colors resize-none"
                    placeholder="Your message..."
                  ></textarea>
                </div>

                <motion.button
                  type="submit"
                  disabled={sending}
                  whileHover={{ scale: sending ? 1 : 1.02 }}
                  whileTap={{ scale: sending ? 1 : 0.98 }}
                  className={`w-full px-8 py-3 ${
                    sending ? 'bg-gray-600' : 'bg-primary hover:bg-blue-600'
                  } text-white font-medium rounded-lg transition-colors flex items-center justify-center space-x-2 ${
                    sending ? 'cursor-not-allowed' : ''
                  }`}
                >
                  <span>
                    {sending ? 'Sending...' : submitted ? 'Message Sent!' : 'Send Message'}
                  </span>
                  {!submitted && !sending && <FaPaperPlane />}
                </motion.button>

                {submitted && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-green-400 text-center"
                  >
                    Thank you! I'll get back to you soon.
                  </motion.p>
                )}

                {error && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-red-400 text-center"
                  >
                    Failed to send message. Please try again or contact me directly at
                    arvindkr40882@gmail.com
                  </motion.p>
                )}
              </form>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
