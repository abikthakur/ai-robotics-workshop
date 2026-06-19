import React from 'react';
import Card from '../components/Card';
import { FiAward, FiBookOpen, FiSmile, FiShield } from 'react-icons/fi';

const WhyJoin = () => {
  const cards = [
    {
      icon: <FiShield className="text-3xl text-brand-purple" />,
      title: 'Expert Mentors',
      description: 'Learn directly from top industry professionals and robotics experts skilled in teaching AI to kids.',
      color: 'purple',
    },
    {
      icon: <FiBookOpen className="text-3xl text-brand-teal" />,
      title: 'Hands-on Projects',
      description: 'Build functional mini AI models and simulate robotic circuits during live, guided online labs.',
      color: 'teal',
    },
    {
      icon: <FiSmile className="text-3xl text-brand-orange" />,
      title: 'Interactive Sessions',
      description: 'Collaborate with peers in team challenges, games, and friendly coding competitions.',
      color: 'orange',
    },
    {
      icon: <FiAward className="text-3xl text-brand-pink" />,
      title: 'Global Certification',
      description: 'Receive a premium certificate recognizing coding and robotics project achievements.',
      color: 'purple',
    },
  ];

  return (
    <section className="py-20 bg-dark-900/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Why Join RoboCamp?
          </h2>
          <p className="text-dark-300 text-lg">
            We provide a unique, interactive learning environment tailored specifically for young innovators to thrive.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {cards.map((card, idx) => (
            <Card key={idx} glowColor={card.color} className="p-8 flex flex-col gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                {card.icon}
              </div>
              <h3 className="text-xl font-bold text-white mt-2">
                {card.title}
              </h3>
              <p className="text-dark-300 text-sm leading-relaxed">
                {card.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyJoin;
