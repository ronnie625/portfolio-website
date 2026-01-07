import React from 'react';
import { User, Code, Lightbulb, Heart } from 'lucide-react';
import { Card } from './ui/card';
import { portfolioData } from '../mock';

const About = () => {
  const { personal } = portfolioData;

  return (
    <section id="about" className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About <span className="text-white/70">Me</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Get to know me better
          </p>
        </div>

        <div className="max-w-5xl mx-auto">

          {/* Main About Card */}
          <Card
            className="
              relative bg-slate-900/60 border border-white/20 rounded-xl mb-8 
              transition-all duration-300

              hover:border-white 
              hover:shadow-[0_0_40px_rgba(255,255,255,0.6)]
              hover:-translate-y-1
            "
          >
            {/* Inner white glow */}
            <div
              className="
                absolute inset-0 bg-gradient-to-br 
                from-white/15 via-transparent to-white/10 
                blur-xl opacity-50 pointer-events-none
              "
            />

            <div className="relative z-10 p-8 md:p-12">
              <div className="space-y-6 text-slate-300 text-lg leading-relaxed">

                {/* Item 1 */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0 mt-1 border border-white/20">
                    <User className="text-white" size={24} />
                  </div>
                  <p>
                    Hello! I'm <span className="text-white font-semibold">{personal.name}</span>, a Computer Science and Cybersecurity Engineering student at <span className="text-white font-semibold">Symbiosis Skills and Professional University</span>.
                  </p>
                </div>

                {/* Item 2 */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0 mt-1 border border-white/20">
                    <Code className="text-white" size={24} />
                  </div>
                  <p>
                    I'm a passionate web developer with experience in <span className="text-white font-medium">C++, HTML, CSS</span>, and currently learning <span className="text-white font-medium">MongoDB & AI</span>.
                  </p>
                </div>

                {/* Item 3 */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0 mt-1 border border-white/20">
                    <Lightbulb className="text-white" size={24} />
                  </div>
                  <p>
                    I love building creative, real-world projects — especially <span className="text-white font-semibold">clean interfaces, dashboards, and modern web layouts.</span>
                  </p>
                </div>

                {/* Item 4 */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0 mt-1 border border-white/20">
                    <Heart className="text-white" size={24} />
                  </div>
                  <p>
                    I enjoy solving problems, designing UI, and writing clean code. <span className="text-white font-semibold">Let's build something amazing together!</span>
                  </p>
                </div>
              </div>
            </div>
          </Card>

          {/* Stats / Highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* Card 1 */}
            <Card
              className="
                relative bg-slate-900/60 border border-white/20 text-center rounded-xl 
                transition-all duration-300

                hover:border-white
                hover:shadow-[0_0_30px_rgba(255,255,255,0.6)]
                hover:-translate-y-1
              "
            >
              <div className="absolute inset-0 bg-white/10 blur-xl opacity-40 pointer-events-none" />
              <div className="relative z-10 p-6">
                <div className="text-3xl font-bold text-white mb-2">7+</div>
                <div className="text-slate-300">Programming Languages</div>
              </div>
            </Card>

            {/* Card 2 */}
            <Card
              className="
                relative bg-slate-900/60 border border-white/20 text-center rounded-xl
                transition-all duration-300

                hover:border-white
                hover:shadow-[0_0_30px_rgba(255,255,255,0.6)]
                hover:-translate-y-1
              "
            >
              <div className="absolute inset-0 bg-white/10 blur-xl opacity-40 pointer-events-none" />
              <div className="relative z-10 p-6">
                <div className="text-3xl font-bold text-white mb-2">4+</div>
                <div className="text-slate-300">Projects Completed</div>
              </div>
            </Card>

            {/* Card 3 */}
            <Card
              className="
                relative bg-slate-900/60 border border-white/20 text-center rounded-xl
                transition-all duration-300

                hover:border-white
                hover:shadow-[0_0_30px_rgba(255,255,255,0.6)]
                hover:-translate-y-1
              "
            >
              <div className="absolute inset-0 bg-white/10 blur-xl opacity-40 pointer-events-none" />
              <div className="relative z-10 p-6">
                <div className="text-3xl font-bold text-white mb-2">∞</div>
                <div className="text-slate-300">Passion to Learn</div>
              </div>
            </Card>

          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
