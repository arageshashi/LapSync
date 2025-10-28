
import React, { useState, useEffect, useRef, useCallback } from 'react';
import type { Settings, Theme, BeepSound } from './types';
import { playBeep, speak, cancelSpeech } from './services/audioService';
import TimerDisplay from './components/TimerDisplay';
import Controls from './components/Controls';
import LapsList from './components/LapsList';
import SettingsPanel from './components/SettingsPanel';
import { SettingsIcon } from './components/icons';

const BEEP_SOUNDS: BeepSound[] = [
  { id: 'beep1', name: 'High Pitch (A5)', frequency: 880 },
  { id: 'beep2', name: 'Medium Pitch (E5)', frequency: 659.25 },
  { id: 'beep3', name: 'Low Pitch (C4)', frequency: 261.63 },
];

const formatSpokenTime = (timeInMs: number): string => {
    const totalSeconds = Math.floor(timeInMs / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    if (minutes === 0 && seconds === 0) return "";
    
    let spokenText = '';
    if (minutes > 0) {
        spokenText += `${minutes} minute${minutes > 1 ? 's' : ''}`;
    }
    if (seconds > 0) {
        if (minutes > 0) spokenText += `, `;
        spokenText += `${seconds} second${seconds > 1 ? 's' : ''}`;
    }
    return `${spokenText} elapsed.`;
}


const App: React.FC = () => {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState<number[]>([]);
  const [theme, setTheme] = useState<Theme>('dark');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const [settings, setSettings] = useState<Settings>({
    alertInterval: 5,
    alertMode: 'beep',
    selectedBeepId: 'beep2',
    voiceVolume: 1,
    voiceRate: 1,
    voicePitch: 1,
  });

  const timerRef = useRef<number | null>(null);
  const lastAlertTimeRef = useRef<number>(0);

  useEffect(() => {
    if (isRunning) {
      const startTime = Date.now() - time;
      timerRef.current = window.setInterval(() => {
        const newTime = Date.now() - startTime;
        setTime(newTime);

        if (settings.alertInterval > 0) {
          const alertIntervalMs = settings.alertInterval * 60 * 1000;
          if (newTime >= lastAlertTimeRef.current + alertIntervalMs) {
            const roundedTime = Math.floor(newTime / alertIntervalMs) * alertIntervalMs;
            triggerAlert(roundedTime);
            lastAlertTimeRef.current = roundedTime;
          }
        }
      }, 10); // Update every 10ms for accuracy
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isRunning, settings.alertInterval, settings.alertMode, settings.selectedBeepId, settings.voicePitch, settings.voiceRate, settings.voiceVolume]);
  
  const triggerAlert = useCallback((alertTime: number) => {
      if (settings.alertMode === 'beep') {
        const selectedBeep = BEEP_SOUNDS.find(b => b.id === settings.selectedBeepId);
        if (selectedBeep) {
          playBeep(selectedBeep.frequency);
        }
      } else {
        const text = formatSpokenTime(alertTime);
        if (text) {
          speak(text, settings.voiceVolume, settings.voiceRate, settings.voicePitch);
        }
      }
  }, [settings]);

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove(theme === 'dark' ? 'light' : 'dark');
    root.classList.add(theme);
  }, [theme]);
  
  useEffect(() => {
    const handleBeforeUnload = () => cancelSpeech();
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    }
  },[]);

  const handleStartStop = () => {
    if (!isRunning && time === 0) {
        lastAlertTimeRef.current = 0;
    }
    setIsRunning(!isRunning);
  };

  const handleLap = () => {
    if (isRunning) {
      setLaps(prevLaps => [...prevLaps, time]);
    }
  };

  const handleReset = () => {
    setIsRunning(false);
    setTime(0);
    setLaps([]);
    lastAlertTimeRef.current = 0;
    cancelSpeech();
  };
  
  const handleSettingsChange = (newSettings: Partial<Settings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };
  
  const handlePreviewBeep = (beepId: string) => {
    const beep = BEEP_SOUNDS.find(b => b.id === beepId);
    if(beep) playBeep(beep.frequency);
  }

  return (
    <div className="min-h-screen text-gray-800 dark:text-gray-200 bg-white dark:bg-gray-900 transition-colors duration-300 flex flex-col items-center justify-center p-4 font-sans">
      <header className="absolute top-0 right-0 p-4">
        <button
          onClick={() => setIsSettingsOpen(true)}
          className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 dark:focus:ring-offset-gray-900 transition-colors"
          aria-label="Open settings"
        >
          <SettingsIcon className="w-7 h-7" />
        </button>
      </header>
      
      <main className="flex flex-col items-center justify-center w-full max-w-lg mx-auto">
        <TimerDisplay time={time} />
        <Controls
          isRunning={isRunning}
          hasLaps={laps.length > 0}
          time={time}
          onStartStop={handleStartStop}
          onLap={handleLap}
          onReset={handleReset}
        />
        <LapsList laps={laps} />
      </main>

      <SettingsPanel
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onSettingsChange={handleSettingsChange}
        theme={theme}
        onThemeToggle={() => setTheme(theme === 'light' ? 'dark' : 'light')}
        beepSounds={BEEP_SOUNDS}
        onPreviewBeep={handlePreviewBeep}
      />
    </div>
  );
};

export default App;
