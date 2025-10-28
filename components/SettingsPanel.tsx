
import React from 'react';
import type { Settings, Theme, AlertMode, BeepSound } from '../types';
import { SunIcon, MoonIcon, CloseIcon, VolumeUpIcon } from './icons';

interface SettingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  settings: Settings;
  onSettingsChange: (newSettings: Partial<Settings>) => void;
  theme: Theme;
  onThemeToggle: () => void;
  beepSounds: BeepSound[];
  onPreviewBeep: (beepId: string) => void;
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({
  isOpen,
  onClose,
  settings,
  onSettingsChange,
  theme,
  onThemeToggle,
  beepSounds,
  onPreviewBeep
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 transition-opacity duration-300" aria-labelledby="settings-panel" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-black/60" onClick={onClose}></div>
      <div className={`fixed top-0 right-0 h-full w-full max-w-sm bg-white dark:bg-gray-800 shadow-xl transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="p-6 h-full flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Settings</h2>
            <button onClick={onClose} className="p-1 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 dark:focus:ring-offset-gray-800">
              <CloseIcon className="w-6 h-6" />
            </button>
          </div>

          <div className="flex-grow overflow-y-auto pr-2 -mr-2 space-y-6 text-gray-700 dark:text-gray-300">
            {/* Theme Settings */}
            <div className="space-y-2">
              <label className="text-lg font-semibold">Theme</label>
              <div className="flex items-center justify-between p-2 bg-gray-100 dark:bg-gray-700 rounded-lg">
                <span className="flex items-center"><SunIcon className="w-5 h-5 mr-2" /> Light</span>
                <button onClick={onThemeToggle} className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 dark:focus:ring-offset-gray-800 ${theme === 'dark' ? 'bg-cyan-500' : 'bg-gray-300'}`}>
                  <span className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${theme === 'dark' ? 'translate-x-6' : 'translate-x-1'}`} />
                </button>
                <span className="flex items-center">Dark <MoonIcon className="w-5 h-5 ml-2" /></span>
              </div>
            </div>

            {/* Alert Settings */}
            <div className="space-y-2 border-t border-gray-200 dark:border-gray-700 pt-4">
              <label htmlFor="alert-interval" className="text-lg font-semibold">Alert Interval</label>
              <div className="flex items-center space-x-2">
                <input
                  type="number"
                  id="alert-interval"
                  min="1"
                  value={settings.alertInterval}
                  onChange={(e) => onSettingsChange({ alertInterval: parseInt(e.target.value, 10) || 1 })}
                  className="w-24 p-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-md focus:ring-cyan-500 focus:border-cyan-500"
                />
                <span>minutes</span>
              </div>
            </div>

            <div className="space-y-2">
                <label className="text-lg font-semibold">Alert Mode</label>
                <div className="flex space-x-4">
                    <label className="flex items-center">
                        <input type="radio" name="alertMode" value="beep" checked={settings.alertMode === 'beep'} onChange={() => onSettingsChange({ alertMode: 'beep' })} className="form-radio h-4 w-4 text-cyan-600 focus:ring-cyan-500 border-gray-300" />
                        <span className="ml-2">Beep</span>
                    </label>
                    <label className="flex items-center">
                        <input type="radio" name="alertMode" value="voice" checked={settings.alertMode === 'voice'} onChange={() => onSettingsChange({ alertMode: 'voice' })} className="form-radio h-4 w-4 text-cyan-600 focus:ring-cyan-500 border-gray-300" />
                        <span className="ml-2">Voice</span>
                    </label>
                </div>
            </div>

            {/* Beep Settings */}
            {settings.alertMode === 'beep' && (
              <div className="space-y-2 p-4 bg-gray-100 dark:bg-gray-700/50 rounded-lg">
                <label htmlFor="beep-sound" className="font-semibold">Beep Sound</label>
                <div className="flex items-center space-x-2">
                    <select
                        id="beep-sound"
                        value={settings.selectedBeepId}
                        onChange={(e) => onSettingsChange({ selectedBeepId: e.target.value })}
                        className="flex-grow p-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 rounded-md focus:ring-cyan-500 focus:border-cyan-500"
                    >
                        {beepSounds.map(sound => <option key={sound.id} value={sound.id}>{sound.name}</option>)}
                    </select>
                    <button onClick={() => onPreviewBeep(settings.selectedBeepId)} className="p-2 bg-cyan-500 text-white rounded-md hover:bg-cyan-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 dark:focus:ring-offset-gray-800">
                      <VolumeUpIcon className="w-5 h-5"/>
                    </button>
                </div>
              </div>
            )}

            {/* Voice Settings */}
            {settings.alertMode === 'voice' && (
              <div className="space-y-4 p-4 bg-gray-100 dark:bg-gray-700/50 rounded-lg">
                <div className="space-y-2">
                    <label htmlFor="voice-volume" className="font-semibold">Volume: {Math.round(settings.voiceVolume * 100)}%</label>
                    <input type="range" id="voice-volume" min="0" max="1" step="0.1" value={settings.voiceVolume} onChange={(e) => onSettingsChange({ voiceVolume: parseFloat(e.target.value) })} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-600"/>
                </div>
                <div className="space-y-2">
                    <label htmlFor="voice-rate" className="font-semibold">Rate: {settings.voiceRate.toFixed(1)}x</label>
                    <input type="range" id="voice-rate" min="0.5" max="2" step="0.1" value={settings.voiceRate} onChange={(e) => onSettingsChange({ voiceRate: parseFloat(e.target.value) })} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-600"/>
                </div>
                <div className="space-y-2">
                    <label htmlFor="voice-pitch" className="font-semibold">Pitch: {settings.voicePitch.toFixed(1)}</label>
                    <input type="range" id="voice-pitch" min="0" max="2" step="0.1" value={settings.voicePitch} onChange={(e) => onSettingsChange({ voicePitch: parseFloat(e.target.value) })} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-600"/>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;
