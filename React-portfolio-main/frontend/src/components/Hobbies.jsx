import React from 'react';
import { BookOpen, Music } from 'lucide-react';
import { portfolioData } from '../mock';

const Hobbies = () => {
  const { hobbies } = portfolioData;

  const getIcon = (iconName) => {
    const icons = {
      'book-open': BookOpen,
      'music': Music
    };
    return icons[iconName] || BookOpen;
  };

  return (
    <section id="hobbies" className="py-20 bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Hobbies & <span className="text-white/70">Interests</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            What I enjoy doing in my free time
          </p>
        </div>

        <div className="max-w-5xl mx-auto">

          {/* Desktop Table View */}
          <div className="hidden md:block overflow-x-auto">
            <div
              className="
                relative bg-slate-900/60 border border-white/20 rounded-lg overflow-hidden
                transition-all duration-300
                hover:border-white
                hover:shadow-[0_0_40px_rgba(255,255,255,0.6)]
              "
            >
              {/* soft white glow */}
              <div className="absolute inset-0 bg-white/10 blur-xl opacity-50 pointer-events-none" />

              <table className="relative z-10 w-full">
                <thead>
                  <tr className="bg-white/10">
                    <th className="px-6 py-4 text-left text-sm font-semibold text-white uppercase tracking-wider">
                      Hobby
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-white uppercase tracking-wider">
                      Relevant Skills & Interests
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-white/10">
                  {hobbies.map((hobby) => {
                    const IconComponent = getIcon(hobby.icon);
                    return (
                      <tr
                        key={hobby.id}
                        className="
                          hover:bg-white/10 transition-all duration-300 
                          hover:shadow-[0_0_25px_rgba(255,255,255,0.4)]
                        "
                      >
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-4">
                            <div
                              className="
                                w-12 h-12 rounded-lg bg-white/10 
                                border border-white/20
                                flex items-center justify-center flex-shrink-0
                              "
                            >
                              <IconComponent className="text-white" size={24} />
                            </div>

                            <span className="text-white font-medium text-lg">
                              {hobby.name}
                            </span>
                          </div>
                        </td>

                        <td className="px-6 py-4 text-white/80">
                          {hobby.skills}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Card View */}
          <div className="md:hidden space-y-4">
            {hobbies.map((hobby) => {
              const IconComponent = getIcon(hobby.icon);
              return (
                <div
                  key={hobby.id}
                  className="
                    relative bg-slate-900/60 border border-white/20 rounded-lg p-6
                    transition-all duration-300
                    hover:border-white
                    hover:shadow-[0_0_30px_rgba(255,255,255,0.6)]
                  "
                >
                  <div className="absolute inset-0 bg-white/10 blur-xl opacity-40 pointer-events-none" />

                  <div className="relative z-10 flex items-center gap-4 mb-4">
                    <div
                      className="
                        w-14 h-14 rounded-lg bg-white/10 border border-white/20
                        flex items-center justify-center flex-shrink-0
                      "
                    >
                      <IconComponent className="text-white" size={28} />
                    </div>

                    <h3 className="text-xl font-bold text-white">
                      {hobby.name}
                    </h3>
                  </div>

                  <div className="relative z-10 space-y-2">
                    <p className="text-sm text-white/70 font-medium">
                      Relevant Skills & Interests:
                    </p>

                    <p className="text-white/90">
                      {hobby.skills}
                    </p>
                  </div>

                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hobbies;
