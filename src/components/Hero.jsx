import { ArrowRight, Download } from "lucide-react";
import bgImage from "../assets/bg.jpg";
import face from '../assets/face.png'

const Hero = ({}) => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated Background */}
      <div
        className="absolute inset-0 "
        style={{
          backgroundImage: `url(${bgImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      ></div>
      {/* Floating Elements */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-purple-500/10 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-pink-500/10 rounded-full blur-xl animate-pulse animation-delay-1000"></div>

      <div className="relative z-10 text-center text-white px-6 max-w-5xl mx-auto">
        {/* Profile Image */}
        <div className="my-16 relative inline-block">
          <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-r from-purple-500 to-pink-500 p-1 animate-pulse">
            <img
              src={face}
              alt="Alex Rivera - Graphic Designer"
              className="w-full h-full rounded-full object-cover"
            />
          </div>
          <div className="absolute -bottom-2 -right-2 bg-green-500 w-8 h-8 rounded-full flex items-center justify-center">
            <div className="w-3 h-3 bg-white rounded-full animate-ping"></div>
          </div>
        </div>

        {/* Main Heading */}
        <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text  leading-tight ">
          I turn ideas into
          <br />
          <span className="text-gradient bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            visuals that speak
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-gray-300 mb-4 max-w-3xl mx-auto leading-relaxed">
          Creative graphic designer specializing in brand identity, UI/UX
          design, and digital experiences that captivate and convert.
        </p>

        {/* Stats */}
        <div className="flex justify-center space-x-8 mb-12 text-sm text-gray-400">
          <div className="text-center">
            <div className="text-2xl font-bold text-white">150+</div>
            <div>Projects Completed</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-white">5+</div>
            <div>Years Experience</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-white">50+</div>
            <div>Happy Clients</div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={() =>
              document
                .getElementById("portfolio")
                ?.scrollIntoView({ behavior: "smooth" })
            }
            className="group bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-xl flex items-center space-x-2"
          >
            <span>View My Work</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </button>

          <a
            href="/resume.pdf"
            download
            className="group border-2 border-white/20 hover:border-white/40 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 backdrop-blur-sm hover:backdrop-blur-md flex items-center space-x-2"
          >
            <Download className="w-5 h-5" />
            <span>Download Resume</span>
          </a>
        </div>

        {/* Scroll Indicator */}
      </div>
    </section>
  );
};

export default Hero;
