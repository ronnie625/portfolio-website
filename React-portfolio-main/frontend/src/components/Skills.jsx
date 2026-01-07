import React from 'react';
import { Code, Code2, FileCode, Coffee, Layout, Atom } from 'lucide-react';
import { Card } from './ui/card';
import { portfolioData } from '../mock';

const Skills = () => {
  const { skills } = portfolioData;

  const getIcon = (iconName) => {
    const icons = {
      'code': Code,
      'code-2': Code2,
      'file-code': FileCode,
      'coffee': Coffee,
      'layout': Layout,
      'javascript': Code2,
      'atom': Atom
    };
    return icons[iconName] || Code;
  };

  return (
    <section id="skills" className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16 scroll-animate">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Technical <span className="text-yellow-400">Skills</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Technologies and programming languages I work with
          </p>
        </div>

        {/* Skill Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">

          {skills.map((skill, index) => {
            const IconComponent = getIcon(skill.icon);

            return (
              <Card
                key={index}
                className="
                  group relative bg-slate-900/80 border border-yellow-400/30
                  rounded-xl p-6 flex flex-col items-center justify-center
                  transition-all duration-500 ease-out
                  hover:border-yellow-400
                  hover:shadow-[0_0_35px_rgba(255,215,100,0.75)]
                  hover:-translate-y-2
                  hover:scale-105
                  scroll-animate
                "
                style={{ animationDelay: `${index * 50}ms` }}
              >

                {/* Golden glow background inside */}
                <div
                  className="
                    absolute inset-0 rounded-xl opacity-40
                    bg-gradient-to-br from-yellow-400/20 via-yellow-300/5 to-transparent
                    blur-xl
                    transition duration-300
                  "
                />

                {/* Icon container */}
                <div
                  className="
                    relative z-10 w-16 h-16 mb-4 rounded-lg
                    flex items-center justify-center
                    bg-yellow-400/10 border border-yellow-500/30
                    shadow-[0_0_20px_rgba(255,200,0,0.3)]
                    transition-all duration-500
                    hover:bg-yellow-400/20 hover:scale-110 hover:rotate-6
                  "
                >
                  <IconComponent className="text-yellow-400 transition-all duration-300 group-hover:scale-110" size={32} />
                </div>

                {/* Title */}
                <h3 className="relative z-10 text-white font-semibold text-center text-lg transition-colors duration-300 group-hover:text-yellow-300">
                  {skill.name}
                </h3>

              </Card>
            );
          })}

        </div>

      </div>
    </section>
  );
};

export default Skills;

