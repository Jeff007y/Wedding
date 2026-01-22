
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Countdown: React.FC = () => {
  const targetDate = new Date('February 14, 2026 12:00:00').getTime();
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        clearInterval(timer);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const Unit = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center min-w-[60px]">
      <motion.span 
        key={value}
        initial={{ y: 5, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-3xl font-cinzel font-medium text-[#3d2c25]"
      >
        {value.toString().padStart(2, '0')}
      </motion.span>
      <span className="text-[9px] uppercase tracking-[0.2em] text-[#c5a059] font-montserrat mt-1">
        {label}
      </span>
    </div>
  );

  return (
    <div className="flex gap-4 md:gap-10 justify-center mt-12 mb-4 bg-white/40 py-6 px-4 rounded-3xl backdrop-blur-sm border border-white/60">
      <Unit value={timeLeft.days} label="Days" />
      <Unit value={timeLeft.hours} label="Hours" />
      <Unit value={timeLeft.minutes} label="Mins" />
      <Unit value={timeLeft.seconds} label="Secs" />
    </div>
  );
};

export default Countdown;
