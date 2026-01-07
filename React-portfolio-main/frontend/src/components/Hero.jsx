import React from 'react';
import { Github, Linkedin, Mail, ArrowDown } from 'lucide-react';
import { Button } from './ui/button';
import { portfolioData } from '../mock';

const Hero = () => {
  const { personal } = portfolioData;

  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 pt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          
          {/* Left Content */}
          <div className="flex-1 text-center md:text-left">
            <div className="inline-block mb-4 animate-fadeIn">
              <span className="text-teal-400 text-sm font-medium px-4 py-2 bg-teal-400/10 rounded-full border border-teal-400/20">
                Welcome to my portfolio
              </span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 animate-slideInLeft animate-delay-200">
              Hi, I'm <span className="text-teal-400 typewriter inline-block">{personal.name}</span>
            </h1>

            <h2 className="text-2xl md:text-3xl text-slate-300 mb-6 animate-slideInLeft animate-delay-300">
              {personal.title}
            </h2>

            <p className="text-lg text-slate-400 mb-4 animate-slideInLeft animate-delay-400">
              {personal.university}
            </p>

            <p className="text-slate-300 text-lg leading-relaxed mb-8 max-w-2xl animate-fadeIn animate-delay-500">
              {personal.summary}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start mb-8 animate-fadeIn animate-delay-600">
              <Button
                onClick={scrollToContact}
                className="bg-teal-500 hover:bg-teal-600 text-white px-8 py-6 text-lg transition-all duration-300 transform hover:scale-105"
              >
                <Mail className="mr-2" size={20} />
                Get In Touch
              </Button>
              <Button
                variant="outline"
                onClick={() =>
                  document.querySelector('#projects').scrollIntoView({ behavior: 'smooth' })
                }
                className="border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white px-8 py-6 text-lg transition-all duration-300 transform hover:scale-105"
              >
                View Projects
                <ArrowDown className="ml-2" size={20} />
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 justify-center md:justify-start animate-fadeIn animate-delay-700">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300 hover:text-white transition-all duration-300 transform hover:scale-110 hover:rotate-3"
              >
                <Github size={24} />
              </a>

              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300 hover:text-white transition-all duration-300 transform hover:scale-110 hover:rotate-3"
              >
                <Linkedin size={24} />
              </a>

              <a
                href={`mailto:${personal.email}`}
                className="p-3 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300 hover:text-white transition-all duration-300 transform hover:scale-110 hover:rotate-3"
              >
                <Mail size={24} />
              </a>
            </div>
          </div>

          {/* Right Content - Updated Neon Profile */}
          <div className="flex-shrink-0 animate-slideInRight animate-delay-400">
            <div className="relative flex items-center justify-center">

              {/* Outer glow circle */}
              <div
                className="absolute w-72 h-72 md:w-96 md:h-96 lg:w-[26rem] lg:h-[26rem]
                           rounded-full bg-teal-400/20 blur-3xl animate-pulse-slow"
              />

              {/* Neon ring */}
              <div
                className="relative w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96
                           rounded-full border-[6px] border-teal-300
                           shadow-[0_0_80px_rgba(45,212,191,0.8)]
                           flex items-center justify-center
                           bg-gradient-to-b from-slate-900 to-slate-900/40
                           transition-all duration-500 hover:scale-105 hover:shadow-[0_0_100px_rgba(45,212,191,1)]"
              >

                {/* Inner dark circle + image */}
                <div className="w-[88%] h-[88%] rounded-full overflow-hidden bg-slate-900 transition-all duration-300 hover:scale-95">
                  <img
                    src={personal.profileImage}
                    alt={personal.name}
                    className="w-full h-full object-cover transition-all duration-500 hover:scale-110"
                    style={{
                      filter: 'brightness(1.05) contrast(1.1)',
                      backgroundColor: 'transparent'
                    }}
                  />
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
