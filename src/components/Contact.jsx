import  { useState } from 'react';
import { Mail, Phone, MapPin, Send, Calendar, MessageCircle, Linkedin, Github, Instagram, Twitter, CheckCircle, AlertCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    budget: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    if (submitStatus !== 'idle') {
      setSubmitStatus('idle');
      setStatusMessage('');
    }
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      setStatusMessage('Please enter your name');
      return false;
    }
    if (!formData.email.trim()) {
      setStatusMessage('Please enter your email');
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setStatusMessage('Please enter a valid email address');
      return false;
    }
    if (!formData.message.trim()) {
      setStatusMessage('Please enter your message');
      return false;
    }
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      setSubmitStatus('error');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setStatusMessage("Thank you! Your message has been recorded.");
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
        budget: ''
      });
    }, 1500);
  };

  const scheduleCall = () => {
    window.open('https://calendly.com/your-username', '_blank');
  };

  const startLiveChat = () => {
    window.location.href = 'mailto:email@mail.com?subject=Quick Chat Request';
  };

  return (
    <section id="contact" className="py-20 bg-black text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Let's Create Together
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Ready to bring your vision to life? Let's discuss your project and create something amazing together.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-6 text-purple-300">Get in Touch</h3>
              <p className="text-gray-400 text-lg leading-relaxed mb-8">
                I'm always excited to work on new projects and collaborate with creative minds. Let's talk about how we can bring your ideas to life.
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-6">
              <div className="flex items-center space-x-4 p-4 bg-gray-900/50 rounded-xl backdrop-blur-sm border border-gray-800/50">
                <div className="p-3 bg-purple-600/20 rounded-lg text-purple-400">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-white">Email</h4>
                  <a href="mailto:email@mail.com" className="text-gray-400 hover:text-purple-300 transition-colors duration-300">
                    email@mail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-4 bg-gray-900/50 rounded-xl backdrop-blur-sm border border-gray-800/50">
                <div className="p-3 bg-pink-600/20 rounded-lg text-pink-400">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-white">Phone</h4>
                  <a href="tel:+216 xx xxx xxx " className="text-gray-400 hover:text-pink-300 transition-colors duration-300">
                    +216 xx xxx xxx 
                  </a> 
                </div>
              </div>

              <div className="flex items-center space-x-4 p-4 bg-gray-900/50 rounded-xl backdrop-blur-sm border border-gray-800/50">
                <div className="p-3 bg-blue-600/20 rounded-lg text-blue-400">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-semibold text-white">Location</h4>
                  <p className="text-gray-400">Tunisie</p>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="space-y-4">
              <h4 className="text-lg font-semibold text-white">Quick Actions</h4>
              <div className="grid grid-cols-2 gap-4">
                <button 
                  onClick={scheduleCall}
                  className="flex items-center justify-center space-x-2 p-4 bg-purple-600/20 hover:bg-purple-600/30 rounded-xl transition-colors duration-300 border border-purple-500/30"
                >
                  <Calendar className="w-5 h-5 text-purple-400" />
                  <span className="text-purple-300 font-medium">Schedule Call</span>
                </button>
                <button 
                  onClick={startLiveChat}
                  className="flex items-center justify-center space-x-2 p-4 bg-pink-600/20 hover:bg-pink-600/30 rounded-xl transition-colors duration-300 border border-pink-500/30"
                >
                  <MessageCircle className="w-5 h-5 text-pink-400" />
                  <span className="text-pink-300 font-medium">Live Chat</span>
                </button>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-4">Connect With Me</h4>
              <div className="flex space-x-4">
                <a href="https://linkedin.com/in/alexrivera" target="_blank" rel="noopener noreferrer" className="p-3 bg-gray-800/50 hover:bg-blue-600/20 rounded-xl transition-colors duration-300 border border-gray-700/50 hover:border-blue-500/50">
                  <Linkedin className="w-6 h-6 text-blue-400" />
                </a>
                <a href="https://github.com/alexrivera" target="_blank" rel="noopener noreferrer" className="p-3 bg-gray-800/50 hover:bg-gray-600/20 rounded-xl transition-colors duration-300 border border-gray-700/50 hover:border-gray-500/50">
                  <Github className="w-6 h-6 text-gray-400" />
                </a>
                <a href="https://instagram.com/alexrivera.design" target="_blank" rel="noopener noreferrer" className="p-3 bg-gray-800/50 hover:bg-pink-600/20 rounded-xl transition-colors duration-300 border border-gray-700/50 hover:border-pink-500/50">
                  <Instagram className="w-6 h-6 text-pink-400" />
                </a>
                <a href="https://twitter.com/alexrivera" target="_blank" rel="noopener noreferrer" className="p-3 bg-gray-800/50 hover:bg-blue-400/20 rounded-xl transition-colors duration-300 border border-gray-700/50 hover:border-blue-400/50">
                  <Twitter className="w-6 h-6 text-blue-400" />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-gray-900/50 p-8 rounded-3xl backdrop-blur-sm border border-gray-800/50">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-purple-300 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    disabled={isSubmitting}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700/50 rounded-xl text-white placeholder-gray-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-purple-300 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    disabled={isSubmitting}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700/50 rounded-xl text-white placeholder-gray-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="subject" className="block text-sm font-semibold text-purple-300 mb-2">
                    Project Type
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    disabled={isSubmitting}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700/50 rounded-xl text-white focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <option value="">Select a service</option>
                    <option value="Brand Identity Design">Brand Identity</option>
                    <option value="Web Design">Web Design</option>
                    <option value="UI/UX Design">UI/UX Design</option>
                    <option value="Motion Graphics">Motion Graphics</option>
                    <option value="Print Design">Print Design</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="budget" className="block text-sm font-semibold text-purple-300 mb-2">
                    Budget Range
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleInputChange}
                    disabled={isSubmitting}
                    className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700/50 rounded-xl text-white focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <option value="">Select budget</option>
                    <option value="Under $5,000">Under $5,000</option>
                    <option value="$5,000 - $10,000">$5,000 - $10,000</option>
                    <option value="$10,000 - $25,000">$10,000 - $25,000</option>
                    <option value="$25,000+">$25,000+</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-purple-300 mb-2">
                  Project Details *
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  required
                  disabled={isSubmitting}
                  rows={6}
                  className="w-full px-4 py-3 bg-gray-800/50 border border-gray-700/50 rounded-xl text-white placeholder-gray-400 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-colors duration-300 resize-none disabled:opacity-50 disabled:cursor-not-allowed"
                  placeholder="Tell me about your project, goals, timeline, and any specific requirements..."
                ></textarea>
              </div>

              {/* Status Message */}
              {statusMessage && (
                <div className={`p-4 rounded-xl flex items-center space-x-3 ${
                  submitStatus === 'success' 
                    ? 'bg-green-500/20 border border-green-500/30 text-green-300' 
                    : 'bg-red-500/20 border border-red-500/30 text-red-300'
                }`}>
                  {submitStatus === 'success' ? (
                    <CheckCircle className="w-5 h-5 flex-shrink-0" />
                  ) : (
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  )}
                  <p className="text-sm">{statusMessage}</p>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="group w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 disabled:from-gray-600 disabled:to-gray-600 text-white py-4 px-6 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-xl disabled:scale-100 disabled:shadow-none disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-6 p-4 bg-gray-800/30 rounded-xl border border-gray-700/30">
              <p className="text-sm text-gray-400 text-center">
                <strong className="text-white">Response Time:</strong> I typically respond within 24 hours during business days.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
