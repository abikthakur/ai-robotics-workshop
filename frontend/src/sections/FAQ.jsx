import React, { useState } from 'react';
import Accordion from '../components/Accordion';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: 'Do kids need prior coding experience to join?',
      answer: 'No prior coding experience is required! This workshop starts with graphical block coding logic (Week 1) before introducing text-based programming, making it perfect for absolute beginners.',
    },
    {
      question: 'What hardware/software requirements are there?',
      answer: 'Students only need a stable internet connection and a laptop or desktop computer with a working webcam. All robotics simulations, circuit building boards, and AI programming environments are web-based and provided for free.',
    },
    {
      question: 'How are the live sessions scheduled?',
      answer: 'Live sessions are held on video calls. We offer multiple batch timings during weekends and weekday evenings to accommodate school schedules and timezones. Recorded classes are also provided.',
    },
    {
      question: 'Will my child get a physical kit?',
      answer: 'This particular online program utilizes virtual simulator platforms to keep the course fee highly affordable (₹2,999). However, we provide instructions on physical components that parents can buy separately if their children want to build them offline.',
    },
  ];

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-dark-300 text-lg">
            Find answers to commonly asked questions about RoboCamp schedules, curriculum, and setup.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <Accordion
              key={idx}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === idx}
              onToggle={() => handleToggle(idx)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
