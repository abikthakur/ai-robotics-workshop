import React from 'react';
import Card from '../components/Card';
import { FiUsers, FiClock, FiTv, FiDollarSign, FiCalendar } from 'react-icons/fi';

const Details = () => {
  const detailsData = [
    {
      icon: <FiUsers className="text-brand-purple text-2xl" />,
      label: 'Age Group',
      value: '8–14 Years',
      color: 'purple',
    },
    {
      icon: <FiClock className="text-brand-teal text-2xl" />,
      label: 'Duration',
      value: '4 Weeks',
      color: 'teal',
    },
    {
      icon: <FiTv className="text-brand-orange text-2xl" />,
      label: 'Mode',
      value: 'Online (Live)',
      color: 'orange',
    },
    {
      icon: <FiDollarSign className="text-brand-pink text-2xl" />,
      label: 'Course Fee',
      value: '₹2,999',
      color: 'purple',
    },
    {
      icon: <FiCalendar className="text-brand-teal text-2xl" />,
      label: 'Start Date',
      value: '15 July 2026',
      color: 'teal',
    },
  ];

  return (
    <section id="details" className="py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Workshop Quick Details
          </h2>
          <p className="text-dark-300 text-lg">
            Everything you need to know about the upcoming summer program schedule and enrollment requirements.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {detailsData.map((detail, idx) => (
            <Card
              key={idx}
              glowColor={detail.color}
              className={`flex flex-col items-center text-center p-8 ${
                idx === 4 ? 'col-span-2 md:col-span-1 lg:col-span-1' : ''
              }`}
            >
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 mb-4">
                {detail.icon}
              </div>
              <span className="text-sm text-dark-400 font-medium uppercase tracking-wider mb-1">
                {detail.label}
              </span>
              <span className="text-xl font-bold text-white">
                {detail.value}
              </span>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Details;
