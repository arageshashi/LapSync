
import React from 'react';

interface LapsListProps {
  laps: number[];
}

const formatTime = (timeInMs: number): string => {
    const totalSeconds = Math.floor(timeInMs / 1000);
    const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
    const seconds = (totalSeconds % 60).toString().padStart(2, '0');
    const milliseconds = Math.floor((timeInMs % 1000) / 10).toString().padStart(2, '0');
    return `${minutes}:${seconds}.${milliseconds}`;
};


const LapsList: React.FC<LapsListProps> = ({ laps }) => {
  if (laps.length === 0) {
    return null;
  }

  const reversedLaps = [...laps].reverse();

  return (
    <div className="w-full max-w-md mx-auto mt-4">
      <div className="max-h-64 overflow-y-auto bg-gray-100 dark:bg-gray-800 rounded-lg shadow-inner p-2">
        <table className="w-full text-sm text-left text-gray-700 dark:text-gray-300">
          <thead className="text-xs text-gray-500 dark:text-gray-400 uppercase bg-gray-200 dark:bg-gray-700 sticky top-0">
            <tr>
              <th scope="col" className="px-4 py-2">Lap</th>
              <th scope="col" className="px-4 py-2 text-center">Lap Time</th>
              <th scope="col" className="px-4 py-2 text-right">Total Time</th>
            </tr>
          </thead>
          <tbody>
            {reversedLaps.map((lap, index) => {
              const lapIndex = laps.length - index;
              const prevLapTime = index === laps.length - 1 ? 0 : reversedLaps[index + 1];
              const lapTime = lap - prevLapTime;
              
              const isFastest = lapTime === Math.min(...laps.map((l, i) => l - (laps[i-1] || 0)));
              const isSlowest = lapTime === Math.max(...laps.map((l, i) => l - (laps[i-1] || 0)));

              let rowClass = 'border-b border-gray-200 dark:border-gray-700';
              if (laps.length > 1) {
                  if (isFastest) rowClass += ' text-green-500 dark:text-green-400';
                  if (isSlowest) rowClass += ' text-red-500 dark:text-red-400';
              }

              return (
                <tr key={lapIndex} className={rowClass}>
                  <td className="px-4 py-2 font-medium">{lapIndex}</td>
                  <td className="px-4 py-2 text-center font-mono">{formatTime(lapTime)}</td>
                  <td className="px-4 py-2 text-right font-mono">{formatTime(lap)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LapsList;
