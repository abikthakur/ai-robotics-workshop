import React from 'react';
import Card from '../components/Card';
import { FiSliders, FiTerminal, FiCpu, FiMessageSquare, FiTarget, FiBox } from 'react-icons/fi';

const Outcomes = () => {
  const outcomes = [
    {
      icon: <FiCpu className="text-brand-purple text-xl" />,
      title: 'AI Fundamentals',
      desc: 'Understand how artificial intelligence processes data, learns patterns, and makes decisions.',
    },
    {
      icon: <FiBox className="text-brand-teal text-xl" />,
      title: 'Robotics Concepts',
      desc: 'Explore structural design, motor mechanics, actuators, and basic robotic components.',
    },
    {
      icon: <FiSliders className="text-brand-orange text-xl" />,
      title: 'Sensors & Automation',
      desc: 'Learn how smart systems detect changes using temperature, ultrasonic, and light sensors.',
    },
    {
      icon: <FiTarget className="text-brand-pink text-xl" />,
      title: 'Creative Problem Solving',
      desc: 'Deconstruct complex challenges into simple, logical algorithms and code statements.',
    },
    {
      icon: <FiMessageSquare className="text-brand-purple text-xl" />,
      title: 'Team Collaboration',
      desc: 'Work on active group coding tasks and share digital project creations with peers.',
    },
    {
      icon: <FiTerminal className="text-brand-teal text-xl" />,
      title: 'Mini AI Projects',
      desc: 'Build functional digital assets like interactive chatbots, object classifiers, and game logic.',
    },
  ];

  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            What Your Child Will Learn
          </h2>
          <p className="text-dark-300 text-lg">
            Our comprehensive curriculum covers core technical domains to help students master coding and logic principles.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {outcomes.map((item, idx) => (
            <Card
              key={idx}
              glowColor={idx % 3 === 0 ? 'purple' : idx % 3 === 1 ? 'teal' : 'orange'}
              className="p-8 flex items-start gap-5 animate-card-glow"
            >
              <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex-shrink-0">
                {item.icon}
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-lg font-bold text-white">
                  {item.title}
                </h3>
                <p className="text-dark-300 text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Outcomes;
