
export type Theme = 'light' | 'dark';
export type AlertMode = 'beep' | 'voice';

export interface BeepSound {
  id: string;
  name: string;
  frequency: number;
}

export interface Settings {
  alertInterval: number;
  alertMode: AlertMode;
  selectedBeepId: string;
  voiceVolume: number;
  voiceRate: number;
  voicePitch: number;
}
