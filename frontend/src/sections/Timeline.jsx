import React from 'react';

const Timeline = () => {
  const weeks = [
    {
      num: '01',
      title: 'Introduction to AI',
      subtitle: 'Week 1',
      desc: 'Discover how computers "see" and "think". Students learn basic loops, command logic, visual block programming, and build simple machine learning models.',
      color: 'purple',
    },
    {
      num: '02',
      title: 'Robotics Fundamentals',
      subtitle: 'Week 2',
      desc: 'Understand robot joints, sensors, actuators, and signal transmissions. Kids simulate circuit boards and connect virtual components in live sandboxes.',
      color: 'teal',
    },
    {
      num: '03',
      title: 'Building Projects',
      subtitle: 'Week 3',
      desc: 'Time to assemble functional systems! Students write control codes for obstacles avoidance modules, pathfinders, and camera recognizers.',
      color: 'orange',
    },
    {
      num: '04',
      title: 'Final Showcase & Certification',
      subtitle: 'Week 4',
      desc: 'Students package their personal creations, present them in a live classroom gallery, and receive their graded workshop certificates.',
      color: 'purple',
    },
  ];

  return (
    <section className="py-20 bg-dark-900/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Workshop Schedule
          </h2>
          <p className="text-dark-300 text-lg">
            A step-by-step, 4-week structured curriculum designed to ease beginners into complex coding concepts.
          </p>
        </div>

        {/* Timeline Desktop/Mobile */}
        <div className="relative border-l border-white/10 max-w-4xl mx-auto pl-6 sm:pl-10 space-y-12">
          {weeks.map((week, idx) => (
            <div key={idx} className="relative group">
              {/* Timeline Indicator Dot */}
              <div
                className={`absolute -left-[35px] sm:-left-[51px] top-1.5 w-6 h-6 rounded-full border-4 border-dark-950 bg-gradient-to-r flex items-center justify-center transition-all duration-300 group-hover:scale-125 ${
                  week.color === 'purple'
                    ? 'from-brand-purple to-indigo-600'
                    : week.color === 'teal'
                    ? 'from-brand-teal to-cyan-500'
                    : 'from-brand-orange to-amber-500'
                }`}
              />

              <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-white/5 transition-all duration-300 hover:border-white/10 flex flex-col sm:flex-row items-start gap-6">
                <span
                  className={`text-4xl sm:text-5xl font-extrabold tracking-tight bg-gradient-to-r bg-clip-text text-transparent flex-shrink-0 ${
                    week.color === 'purple'
                      ? 'from-brand-purple to-pink-500'
                      : week.color === 'teal'
                      ? 'from-brand-teal to-emerald-400'
                      : 'from-brand-orange to-yellow-500'
                  }`}
                >
                  {week.num}
                </span>

                <div className="flex flex-col gap-2">
                  <span className="text-xs uppercase font-bold tracking-widest text-brand-teal">
                    {week.subtitle}
                  </span>
                  <h3 className="text-xl font-bold text-white">{week.title}</h3>
                  <p className="text-dark-300 text-sm leading-relaxed">{week.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;
