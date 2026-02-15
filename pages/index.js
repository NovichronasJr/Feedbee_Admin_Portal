"use client"

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function Home() {
  // Add client-side only rendering state
  const [isClient, setIsClient] = useState(false);

  // Set isClient to true after component mounts
  useEffect(() => {
    setIsClient(true);
  }, []);

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 10
      }
    }
  };

  const fadeIn = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { duration: 0.6 }
    }
  };

  // Base layout without animations for server-side rendering
  if (!isClient) {
    return (
      <div className="min-h-screen bg-gray-900 flex flex-col">
        {/* Header */}
        <header className="bg-gray-800 border-b border-gray-700 py-6">
          <div className="max-w-6xl mx-auto px-4">
            <h1 className="text-2xl font-bold text-purple-400">
              <span className="text-pink-500">Feed</span>Bee
            </h1>
          </div>
        </header>
        
        {/* Main Content */}
        <div className="flex-grow py-12 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="mb-10 text-center">
              <h2 className="text-3xl font-bold text-white mb-4">
                <span className="text-pink-500">Admin</span> Dashboard
              </h2>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                Welcome to your centralized management portal. Streamline your educational operations with our comprehensive tools.
              </p>
            </div>
            
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {/* Add Teachers Card */}
              <a href="/add_teachers" className="block bg-gray-800 border border-gray-700 rounded-lg overflow-hidden transition duration-300 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-900/20">
                <div className="p-8">
                  <h3 className="text-xl font-semibold text-white mb-3">Add Teachers</h3>
                  <p className="text-gray-400 mb-6">
                    Register faculty members and manage their credentials, subjects, and schedules.
                  </p>
                  <div className="text-blue-400 font-medium">Access Module →</div>
                </div>
              </a>
              
              {/* Add Students Card */}
              <a href="/students" className="block bg-gray-800 border border-gray-700 rounded-lg overflow-hidden transition duration-300 hover:border-green-500 hover:shadow-lg hover:shadow-green-900/20">
                <div className="p-8">
                  <h3 className="text-xl font-semibold text-white mb-3">Add Students</h3>
                  <p className="text-gray-400 mb-6">
                    Enroll new students.
                  </p>
                  <div className="text-green-400 font-medium">Access Module →</div>
                </div>
              </a>
              
              {/* Tracks Card */}
              <a href="/tracks" className="block bg-gray-800 border border-gray-700 rounded-lg overflow-hidden transition duration-300 hover:border-purple-500 hover:shadow-lg hover:shadow-purple-900/20">
                <div className="p-8">
                  <h3 className="text-xl font-semibold text-white mb-3">Hate Speech Radar</h3>
                  <p className="text-gray-400 mb-6">
                  Monitoring platform for identifying and analyzing extreme hateful comments across our community. 
                  </p>
                  <div className="text-purple-400 font-medium">Access Module →</div>
                </div>
              </a>
            </div>
            
            <div className="mt-12 text-center">
              <p className="text-gray-500">Need assistance? Contact system administrator at admin@eduplatform.com</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-gray-800 border-t border-gray-700 py-8">
          <div className="max-w-6xl mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="mb-6 md:mb-0">
                <h2 className="text-xl font-bold text-purple-400"><span className="text-pink-500">Feed</span>Bee</h2>
                <p className="text-gray-400 mt-2">Empowering education through innovation</p>
              </div>
              
              <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:gap-12">
                <div>
                  <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">Resources</h3>
                  <ul className="space-y-2">
                    <li><a href="#" className="text-gray-400 hover:text-pink-400 transition">Documentation</a></li>
                    <li><a href="#" className="text-gray-400 hover:text-pink-400 transition">FAQs</a></li>
                    <li><a href="#" className="text-gray-400 hover:text-pink-400 transition">Support</a></li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">Admin</h3>
                  <ul className="space-y-2">
                    <li><a href="#" className="text-gray-400 hover:text-pink-400 transition">Settings</a></li>
                    <li><a href="#" className="text-gray-400 hover:text-pink-400 transition">Reports</a></li>
                    <li><a href="#" className="text-gray-400 hover:text-pink-400 transition">Analytics</a></li>
                  </ul>
                </div>
                
                <div>
                  <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">Legal</h3>
                  <ul className="space-y-2">
                    <li><a href="#" className="text-gray-400 hover:text-pink-400 transition">Privacy Policy</a></li>
                    <li><a href="#" className="text-gray-400 hover:text-pink-400 transition">Terms of Use</a></li>
                    <li><a href="#" className="text-gray-400 hover:text-pink-400 transition">Data Security</a></li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="mt-8 pt-6 border-t border-gray-700 flex flex-col items-center">
              <p className="text-gray-400 text-sm">© 2025 FeedBee Educational Platform. All rights reserved.</p>
              <p className="text-gray-500 text-xs mt-2">Version 2.4.1</p>
            </div>
          </div>
        </footer>
      </div>
    );
  }

  // Return the animated version once client-side rendering is confirmed
  return (
    <div className="min-h-screen bg-gray-900 flex flex-col">
      {/* Header */}
      <motion.header 
        className="bg-gray-800 border-b border-gray-700 py-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-6xl mx-auto px-4">
          <motion.h1 
            className="text-2xl font-bold text-purple-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <motion.span 
              className="text-pink-500"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              Feed
            </motion.span>
            Bee
          </motion.h1>
        </div>
      </motion.header>
      
      {/* Main Content */}
      <div className="flex-grow py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            className="mb-10 text-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-3xl font-bold text-white mb-4">
              <motion.span 
                className="text-pink-500"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.5 }}
              >
                Admin
              </motion.span> Dashboard
            </h2>
            <motion.p 
              className="text-gray-400 text-lg max-w-2xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.7 }}
            >
              Welcome to your centralized management portal. Streamline your educational operations with our comprehensive tools.
            </motion.p>
          </motion.div>
          
          <motion.div 
            className="grid grid-cols-1 gap-8 md:grid-cols-3"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Add Teachers Card */}
            <motion.a 
              href="/add_teachers" 
              className="block bg-gray-800 border border-gray-700 rounded-lg overflow-hidden transition duration-300 hover:border-blue-500 hover:shadow-lg hover:shadow-blue-900/20"
              variants={itemVariants}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <div className="p-8">
                <h3 className="text-xl font-semibold text-white mb-3">Add Teachers</h3>
                <p className="text-gray-400 mb-6">
                  Register faculty members and manage their credentials, subjects, and schedules.
                </p>
                <div className="text-blue-400 font-medium">Access Module →</div>
              </div>
            </motion.a>
            
            {/* Add Students Card */}
            <motion.a 
              href="/students" 
              className="block bg-gray-800 border border-gray-700 rounded-lg overflow-hidden transition duration-300 hover:border-green-500 hover:shadow-lg hover:shadow-green-900/20"
              variants={itemVariants}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <div className="p-8">
                <h3 className="text-xl font-semibold text-white mb-3">Add Students</h3>
                <p className="text-gray-400 mb-6">
                  Enroll new students.
                </p>
                <div className="text-green-400 font-medium">Access Module →</div>
              </div>
            </motion.a>
            
            {/* Tracks Card */}
            <motion.a 
              href="/tracks" 
              className="block bg-gray-800 border border-gray-700 rounded-lg overflow-hidden transition duration-300 hover:border-purple-500 hover:shadow-lg hover:shadow-purple-900/20"
              variants={itemVariants}
              whileHover={{ scale: 1.03, transition: { duration: 0.2 } }}
            >
              <div className="p-8">
                <h3 className="text-xl font-semibold text-white mb-3"> Hate Speech Radar</h3>
                <p className="text-gray-400 mb-6">
                Monitoring platform for identifying and analyzing extreme hateful comments across our community.
                </p>
                <div className="text-purple-400 font-medium">Access Module →</div>
              </div>
            </motion.a>
          </motion.div>
          
          <motion.div 
            className="mt-12 text-center"
            variants={fadeIn}
            initial="hidden"
            animate="visible"
          >
            <p className="text-gray-500">Need assistance? Contact system administrator at admin@eduplatform.com</p>
          </motion.div>
        </div>
      </div>

      {/* Footer */}
      <motion.footer 
        className="bg-gray-800 border-t border-gray-700 py-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
      >
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <motion.div 
              className="mb-6 md:mb-0"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.2, duration: 0.5 }}
            >
              <h2 className="text-xl font-bold text-purple-400"><span className="text-pink-500">Feed</span>Bee</h2>
              <p className="text-gray-400 mt-2">Empowering education through innovation</p>
            </motion.div>
            
            <motion.div 
              className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:gap-12"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <motion.div variants={itemVariants}>
                <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">Resources</h3>
                <ul className="space-y-2">
                  <li><a href="#" className="text-gray-400 hover:text-pink-400 transition">Documentation</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-pink-400 transition">FAQs</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-pink-400 transition">Support</a></li>
                </ul>
              </motion.div>
              
              <motion.div variants={itemVariants}>
                <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">Admin</h3>
                <ul className="space-y-2">
                  <li><a href="#" className="text-gray-400 hover:text-pink-400 transition">Settings</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-pink-400 transition">Reports</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-pink-400 transition">Analytics</a></li>
                </ul>
              </motion.div>
              
              <motion.div variants={itemVariants}>
                <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">Legal</h3>
                <ul className="space-y-2">
                  <li><a href="#" className="text-gray-400 hover:text-pink-400 transition">Privacy Policy</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-pink-400 transition">Terms of Use</a></li>
                  <li><a href="#" className="text-gray-400 hover:text-pink-400 transition">Data Security</a></li>
                </ul>
              </motion.div>
            </motion.div>
          </div>
          
          <motion.div 
            className="mt-8 pt-6 border-t border-gray-700 flex flex-col items-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.5 }}
          >
            <p className="text-gray-400 text-sm">© 2025 FeedBee Educational Platform. All rights reserved.</p>
            <p className="text-gray-500 text-xs mt-2">Version 2.4.1</p>
          </motion.div>
        </div>
      </motion.footer>
    </div>
  );
}