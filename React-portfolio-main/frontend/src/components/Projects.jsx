import React from 'react';
import { ExternalLink, Github } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { portfolioData } from '../mock';

const Projects = () => {
  const { projects } = portfolioData;

  return (
    <section id="projects" className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Featured <span className="text-white/70">Projects</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Showcasing my work in web development, IoT, and software engineering
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <Card
              key={project.id}
              className="
                group relative bg-slate-900/60 border border-white/20 rounded-xl
                overflow-hidden transition-all duration-500 ease-out
                hover:border-white/40
                hover:shadow-[0_0_60px_rgba(45,212,191,0.3)]
                hover:-translate-y-2
                hover:scale-[1.02]
                scroll-animate
              "
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* White inner glow */}
              <div
                className="
                  absolute inset-0 bg-gradient-to-br 
                  from-white/15 via-transparent to-white/10 
                  blur-xl opacity-50 pointer-events-none
                  transition-opacity duration-500
                  group-hover:opacity-70
                "
              />

              <div className="relative z-10 p-6">
                
                {/* Title + Description */}
                <div className="mb-4">
                  <h3 className="text-2xl font-bold text-white mb-3 transition-colors duration-300 group-hover:text-teal-300">
                    {project.name}
                  </h3>
                  <p className="text-slate-300 leading-relaxed transition-colors duration-300 group-hover:text-slate-200">
                    {project.description}
                  </p>
                </div>

                {/* Technologies */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-slate-400 mb-3 transition-colors duration-300 group-hover:text-teal-400">
                    Technologies Used:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <Badge
                        key={techIndex}
                        variant="secondary"
                        className="
                          bg-white/10 text-white 
                          border border-white/20 
                          hover:bg-teal-500/20 hover:border-teal-400/40 hover:text-teal-300
                          transition-all duration-300 transform hover:scale-105
                        "
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    size="sm"
                    className="
                      border-white/30 text-white hover:bg-teal-500/20 hover:border-teal-400 hover:text-teal-300
                      transition-all duration-300 transform hover:scale-105
                    "
                    onClick={() => window.open(project.repoLink, '_blank')}
                  >
                    <Github size={16} className="mr-2 transition-transform duration-300 group-hover:rotate-12" />
                    Repository
                  </Button>

                  {project.liveDemo && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="
                        border-white/50 text-white hover:bg-teal-500/20 hover:border-teal-400 hover:text-teal-300
                        transition-all duration-300 transform hover:scale-105
                      "
                      onClick={() => window.open(project.liveDemo, '_blank')}
                    >
                      <ExternalLink size={16} className="mr-2 transition-transform duration-300 group-hover:translate-x-1" />
                      Live Demo
                    </Button>
                  )}
                </div>

              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
