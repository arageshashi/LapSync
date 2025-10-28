
import React from 'react';

interface TimerDisplayProps {
  time: number;
}

const formatTime = (timeInMs: number): string => {
  const totalSeconds = Math.floor(timeInMs / 1000);
  const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
  const seconds = (totalSeconds % 60).toString().padStart(2, '0');
  const milliseconds = Math.floor((timeInMs % 1000) / 10).toString().padStart(2, '0');
  return `${minutes}:${seconds}.${milliseconds}`;
};

const TimerDisplay: React.FC<TimerDisplayProps> = ({ time }) => {
  return (
    <div className="text-center">
      <h1 className="text-6xl sm:text-7xl md:text-8xl font-mono font-bold text-cyan-500 dark:text-cyan-400 tracking-wider">
        {formatTime(time)}
      </h1>
    </div>
  );
};

export default TimerDisplay;
