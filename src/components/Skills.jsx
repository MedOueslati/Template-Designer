import React from 'react';
import { skills } from '../data/portfolio';
import * as LucideIcons from 'lucide-react';

const Skills = () => {
  const getIcon = (iconName) => {
    const IconComponent = LucideIcons[iconName];
    return IconComponent ? <IconComponent className="w-8 h-8" /> : <LucideIcons.Tool className="w-8 h-8" />;
  };

  return (
    <section id="skills" className="py-20 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Skills & Tools
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            A comprehensive toolkit mastered through years of creative exploration and professional practice
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skill, index) => (
            <div
              key={skill.name}
              className="group bg-gray-800/50 p-6 rounded-2xl backdrop-blur-sm border border-gray-700/50 hover:border-purple-500/50 transition-all duration-500 hover:scale-105"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className="flex justify-center mb-4">
                <div className="p-4 bg-gradient-to-br from-purple-600/20 to-pink-600/20 rounded-xl text-purple-400 group-hover:text-purple-300 transition-colors duration-300">
                  {getIcon(skill.icon)}
                </div>
              </div>

              {/* Skill Name */}
              <h3 className="text-lg font-semibold text-center mb-4 text-white group-hover:text-purple-300 transition-colors duration-300">
                {skill.name}
              </h3>

              {/* Progress Bar */}
              <div className="relative">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-400">Proficiency</span>
                  <span className="text-sm font-semibold text-white">{skill.level}%</span>
                </div>
                
                <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-1000 ease-out group-hover:animate-pulse"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>

              {/* Level Indicator */}
              <div className="mt-4 text-center">
                <span
                  className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
                    skill.level >= 90 
                      ? 'bg-green-500/20 text-green-300'
                      : skill.level >= 80
                      ? 'bg-blue-500/20 text-blue-300'
                      : 'bg-yellow-500/20 text-yellow-300'
                  }`}
                >
                  {skill.level >= 90 ? 'Expert' : skill.level >= 80 ? 'Advanced' : 'Intermediate'}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Additional Tools Section */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-center mb-8 text-purple-300">Additional Tools & Technologies</h3>
          <div className="grid grid-cols-3 md:grid-cols-6 lg:grid-cols-8 gap-6">
            {[
              'HTML5', 'CSS3', 'JavaScript', 'React', 'WordPress', 'Webflow',
              'Principle', 'InVision', 'Zeppelin', 'Marvel', 'Framer', 'Lottie',
              'Blender', 'KeyShot', 'Miro', 'Notion'
            ].map((tool) => (
              <div
                key={tool}
                className="bg-gray-800/30 p-4 rounded-xl text-center border border-gray-700/30 hover:border-purple-500/50 hover:bg-gray-700/30 transition-all duration-300 group"
              >
                <div className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors duration-300">
                  {tool}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
