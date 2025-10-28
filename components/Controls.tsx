
import React from 'react';

interface ControlsProps {
  isRunning: boolean;
  hasLaps: boolean;
  time: number;
  onStartStop: () => void;
  onLap: () => void;
  onReset: () => void;
}

const Controls: React.FC<ControlsProps> = ({ isRunning, time, onStartStop, onLap, onReset }) => {
  const baseButtonClass = "w-24 h-24 rounded-full text-xl font-semibold focus:outline-none focus:ring-4 transition-all duration-200 ease-in-out flex items-center justify-center shadow-lg";
  const disabledButtonClass = "opacity-50 cursor-not-allowed";

  return (
    <div className="flex justify-center items-center space-x-4 sm:space-x-8 my-8">
      <button
        onClick={onReset}
        disabled={isRunning || time === 0}
        className={`${baseButtonClass} bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 focus:ring-gray-400 dark:focus:ring-gray-500 ${isRunning || time === 0 ? disabledButtonClass : ''}`}
      >
        Reset
      </button>

      <button
        onClick={onStartStop}
        className={`${baseButtonClass} text-white ${isRunning ? 'bg-red-600 hover:bg-red-700 focus:ring-red-400 dark:focus:ring-red-500' : 'bg-green-600 hover:bg-green-700 focus:ring-green-400 dark:focus:ring-green-500'}`}
      >
        {isRunning ? 'Stop' : 'Start'}
      </button>

      <button
        onClick={onLap}
        disabled={!isRunning}
        className={`${baseButtonClass} bg-blue-500 hover:bg-blue-600 text-white focus:ring-blue-300 dark:focus:ring-blue-800 ${!isRunning ? disabledButtonClass : ''}`}
      >
        Lap
      </button>
    </div>
  );
};

export default Controls;
