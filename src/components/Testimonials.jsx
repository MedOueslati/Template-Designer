import React, { useState } from 'react';
import { testimonials } from '../data/portfolio';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section id="testimonials" className="py-20 bg-black text-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Client Testimonials
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Don't just take my word for it - hear what clients have to say about working together
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Main Testimonial Display */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-900/50 p-8 md:p-12 rounded-3xl backdrop-blur-sm border border-gray-800/50 relative">
            {/* Quote Icon */}
            <div className="absolute top-8 left-8 text-purple-500/20">
              <Quote className="w-12 h-12" />
            </div>

            {/* Stars */}
            <div className="flex justify-center mb-8">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 text-yellow-400 fill-current" />
              ))}
            </div>

            {/* Quote Text */}
            <blockquote className="text-xl md:text-2xl text-center text-gray-200 mb-8 leading-relaxed italic">
              "{currentTestimonial.quote}"
            </blockquote>

            {/* Client Info */}
            <div className="flex items-center justify-center space-x-4">
              <img
                src={currentTestimonial.avatar}
                alt={currentTestimonial.name}
                className="w-16 h-16 rounded-full object-cover border-2 border-purple-500"
              />
              <div className="text-center">
                <h4 className="text-xl font-semibold text-white">{currentTestimonial.name}</h4>
                <p className="text-purple-300">{currentTestimonial.role}</p>
                <p className="text-gray-400 text-sm">{currentTestimonial.company}</p>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-center space-x-4 mt-8">
              <button
                onClick={prevTestimonial}
                className="p-3 bg-gray-800/50 hover:bg-gray-700/50 rounded-full transition-colors duration-300 border border-gray-700/50 hover:border-purple-500/50"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={nextTestimonial}
                className="p-3 bg-gray-800/50 hover:bg-gray-700/50 rounded-full transition-colors duration-300 border border-gray-700/50 hover:border-purple-500/50"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>

            {/* Pagination Dots */}
            <div className="flex justify-center space-x-2 mt-6">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                    index === currentIndex
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500'
                      : 'bg-gray-600 hover:bg-gray-500'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Client Logos */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-center mb-8 text-purple-300">Trusted by Leading Companies</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 items-center opacity-60">
            {[
              'TechFlow Inc.',
              'InnovateHub',
              'Design Studio',
              'StartupCo',
              'Creative Agency',
              'Digital Solutions'
            ].map((company) => (
              <div
                key={company}
                className="bg-gray-800/30 p-6 rounded-xl text-center border border-gray-700/30 hover:border-purple-500/50 hover:opacity-100 transition-all duration-300"
              >
                <div className="text-lg font-bold text-gray-300">
                  {company}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
