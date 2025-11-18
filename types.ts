export interface BatteryManager extends EventTarget {
  charging: boolean;
  chargingTime: number;
  dischargingTime: number;
  level: number;
  addEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void;
  removeEventListener(type: string, listener: EventListenerOrEventListenerObject, options?: boolean | AddEventListenerOptions): void;
}

export type NavigationTab = 'dashboard' | 'device-info' | 'tools' | 'tests' | 'quiz' | 'ai-lab';

export interface SystemInfo {
  userAgent: string;
  platform: string;
  language: string;
  hardwareConcurrency: number;
  deviceMemory?: number; // Experimental
  screenWidth: number;
  screenHeight: number;
  pixelRatio: number;
  colorDepth: number;
  orientation: string;
  touchSupport: boolean;
  online: boolean;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
  isError?: boolean;
}

export interface QuizQuestion {
  id: number;
  category: string;
  question: string;
  options: string[];
  correctAnswer: number; // index
}

export enum HardwareTestStatus {
  IDLE = 'IDLE',
  RUNNING = 'RUNNING',
  PASSED = 'PASSED',
  FAILED = 'FAILED',
}
