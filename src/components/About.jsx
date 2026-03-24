import { Award, Coffee, Heart, Zap } from 'lucide-react';
import face from '../assets/face.png'

const About = ({}) => {
  return (
    <section id="about" className="py-20 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column - Image & Stats */}
          <div className="relative">
            <div className="relative z-10 bg-gradient-to-br from-gray-100 to-gray-100 p-1 rounded-2xl">
              <img
                src={face}
                alt="Design workspace"
                className="w-full h-auto object-cover rounded-2xl"
              />
            </div>
            
            {/* Floating Stats */}
            <div className="absolute -top-6 -right-6 bg-purple-600 text-white p-6 rounded-xl shadow-xl z-20">
              <div className="text-3xl font-bold">5+</div>
              <div className="text-sm text-purple-200">Years Experience</div>
            </div>
            
            <div className="absolute -bottom-6 -left-6 bg-pink-600 text-white p-6 rounded-xl shadow-xl z-20">
              <div className="text-3xl font-bold">150+</div>
              <div className="text-sm text-pink-200">Projects Done</div>
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-4 text-purple-300">Hi, I'm Your Name</h3>
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                I'm a passionate graphic designer with over 5 years of experience creating visual stories that connect brands with their audiences. My design philosophy centers around the belief that great design should not only look beautiful but also solve real problems.
              </p>
              
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                Specializing in brand identity, UI/UX design, and motion graphics, I work with startups and established companies to bring their visions to life through thoughtful, strategic design.
              </p>

              <p className="text-gray-400 italic">
                Fun fact: I've consumed over 2,847 cups of coffee while designing 🎨☕
              </p>
            </div>

            {/* Specialties */}
            <div>
              <h4 className="text-xl font-semibold mb-4 text-white">My Specialties</h4>
              <div className="grid grid-cols-2 gap-4">
                
                <div className="bg-gray-800/50 p-4 rounded-xl backdrop-blur-sm border border-gray-700/50 hover:border-purple-500/50 transition-colors duration-300">
                  <Zap className="w-8 h-8 text-purple-400 mb-2" />
                  <h5 className="font-semibold text-white">Brand Identity</h5>
                  <p className="text-gray-400 text-sm">Logo design & brand systems</p>
                </div>
                <div className="bg-gray-800/50 p-4 rounded-xl backdrop-blur-sm border border-gray-700/50 hover:border-pink-500/50 transition-colors duration-300">
                  <Heart className="w-8 h-8 text-pink-400 mb-2" />
                  <h5 className="font-semibold text-white">UI/UX Design</h5>
                  <p className="text-gray-400 text-sm">User-centered interfaces</p>
                </div>
                <div className="bg-gray-800/50 p-4 rounded-xl backdrop-blur-sm border border-gray-700/50 hover:border-purple-500/50 transition-colors duration-300">
                  <Coffee className="w-8 h-8 text-yellow-400 mb-2" />
                  <h5 className="font-semibold text-white">Motion Graphics</h5>
                  <p className="text-gray-400 text-sm">Animated visual content</p>
                </div>
                <div className="bg-gray-800/50 p-4 rounded-xl backdrop-blur-sm border border-gray-700/50 hover:border-green-500/50 transition-colors duration-300">
                  <Award className="w-8 h-8 text-green-400 mb-2" />
                  <h5 className="font-semibold text-white">Web Design</h5>
                  <p className="text-gray-400 text-sm">Responsive digital experiences</p>
                </div>
              </div>
            </div>

            {/* Experience Timeline */}
            <div className="border-l-4 border-gradient-to-b from-purple-500 to-pink-500 pl-8 space-y-6">
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <div className="w-4 h-4 bg-purple-500 rounded-full -ml-10"></div>
                  <span className="text-purple-300 font-semibold">2019-Present</span>
                </div>
                <h5 className="font-semibold text-white">Senior Graphic Designer</h5>
                <p className="text-gray-400">Creative Solutions Agency</p>
              </div>
              
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <div className="w-4 h-4 bg-pink-500 rounded-full -ml-10"></div>
                  <span className="text-pink-300 font-semibold">2017-2019</span>
                </div>
                <h5 className="font-semibold text-white">Junior Designer</h5>
                <p className="text-gray-400">StartUp Design Co.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
