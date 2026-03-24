import React from 'react';
import { ArrowUp, Heart, Linkedin, Github, Instagram, Twitter, Mail, Phone } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="mb-6">
              <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Alex Rivera
              </h3>
              <p className="text-purple-300 font-medium">Graphic Designer & Creative Director</p>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed max-w-md">
              Transforming ideas into compelling visual experiences that connect, inspire, and drive results. Let's create something extraordinary together.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-2 mb-6">
              <div className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-purple-400" />
                <span className="text-gray-300">alex@designstudio.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-purple-400" />
                <span className="text-gray-300">+1 (555) 123-4567</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4">
              <a
                href="#"
                className="p-3 bg-gray-800/50 hover:bg-blue-600/20 rounded-lg transition-colors duration-300 border border-gray-700/50 hover:border-blue-500/50 group"
              >
                <Linkedin className="w-5 h-5 text-gray-400 group-hover:text-blue-400 transition-colors duration-300" />
              </a>
              <a
                href="#"
                className="p-3 bg-gray-800/50 hover:bg-gray-600/20 rounded-lg transition-colors duration-300 border border-gray-700/50 hover:border-gray-500/50 group"
              >
                <Github className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors duration-300" />
              </a>
              <a
                href="#"
                className="p-3 bg-gray-800/50 hover:bg-pink-600/20 rounded-lg transition-colors duration-300 border border-gray-700/50 hover:border-pink-500/50 group"
              >
                <Instagram className="w-5 h-5 text-gray-400 group-hover:text-pink-400 transition-colors duration-300" />
              </a>
              <a
                href="#"
                className="p-3 bg-gray-800/50 hover:bg-blue-400/20 rounded-lg transition-colors duration-300 border border-gray-700/50 hover:border-blue-400/50 group"
              >
                <Twitter className="w-5 h-5 text-gray-400 group-hover:text-blue-400 transition-colors duration-300" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#about" className="text-gray-400 hover:text-purple-300 transition-colors duration-300">About Me</a></li>
              <li><a href="#portfolio" className="text-gray-400 hover:text-purple-300 transition-colors duration-300">Portfolio</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-purple-300 transition-colors duration-300">Services</a></li>
              <li><a href="#contact" className="text-gray-400 hover:text-purple-300 transition-colors duration-300">Contact</a></li>
              <li><a href="#" className="text-gray-400 hover:text-purple-300 transition-colors duration-300">Blog</a></li>
              <li><a href="#" className="text-gray-400 hover:text-purple-300 transition-colors duration-300">Case Studies</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-white">Services</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-pink-300 transition-colors duration-300">Brand Identity</a></li>
              <li><a href="#" className="text-gray-400 hover:text-pink-300 transition-colors duration-300">UI/UX Design</a></li>
              <li><a href="#" className="text-gray-400 hover:text-pink-300 transition-colors duration-300">Web Design</a></li>
              <li><a href="#" className="text-gray-400 hover:text-pink-300 transition-colors duration-300">Motion Graphics</a></li>
              <li><a href="#" className="text-gray-400 hover:text-pink-300 transition-colors duration-300">Print Design</a></li>
              <li><a href="#" className="text-gray-400 hover:text-pink-300 transition-colors duration-300">Consultation</a></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            {/* Copyright */}
            <div className="flex items-center space-x-2">
              <span className="text-gray-400">© 2025 YourName. Made with</span>
              <Heart className="w-4 h-4 text-red-400 fill-current" />
              <span className="text-gray-400">and lots of coffee.</span>
            </div>

            {/* Legal Links */}
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 text-sm">Terms of Service</a>
            </div>

            {/* Back to Top */}
            <button
              onClick={scrollToTop}
              className="group p-2 bg-gray-800/50 hover:bg-purple-600/20 rounded-lg transition-colors duration-300 border border-gray-700/50 hover:border-purple-500/50"
            >
              <ArrowUp className="w-5 h-5 text-gray-400 group-hover:text-purple-300 transition-colors duration-300" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
