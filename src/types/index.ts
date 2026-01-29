// Core application types
export interface User {
  id: string;
  name: string;
  age: number;
  sex: 'male' | 'female' | 'other';
  weight: number;
  diagnosisDate: string;
  currentMedication: string;
  treatingPhysician: string;
  createdAt: string;
}

export interface DailyTracking {
  id: string;
  date: string;
  medicationTaken: boolean;
  sleepHours: number;
  physicalActivityMinutes: number;
  dietType: string;
  problematicFoods: string[];
  energyLevel: number; // 1-5
  stressLevel: number; // 1-5
  notes?: string;
}

export interface MedicalData {
  id: string;
  date: string;
  tsh: number;
  ft4: number;
  ft3: number;
  notes?: string;
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  ingredients: string[];
  instructions: string[];
  tags: string[];
  isAntiInflammatory: boolean;
  isLowGluten: boolean;
  isLowLactose: boolean;
  submittedBy?: string;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  roomId: string;
  userId: string;
  username: string;
  message: string;
  timestamp: string;
  reactions: {
    understand: number;
    beenThere: number;
  };
  tags: string[];
  isAnonymous: boolean;
}

export interface ChatRoom {
  id: string;
  name: string;
  description: string;
  category: 'general' | 'symptoms' | 'lifestyle' | 'appointments';
  messageCount: number;
}

export interface Reminder {
  id: string;
  type: 'medication' | 'sleep' | 'meal' | 'appointment';
  title: string;
  description: string;
  time: string;
  isActive: boolean;
  frequency: 'daily' | 'weekly' | 'monthly' | 'once';
}

export interface SymptomInfo {
  id: string;
  name: string;
  category: 'physical' | 'cognitive' | 'emotional';
  description: string;
  managementTips: string[];
}

export interface Exercise {
  id: string;
  name: string;
  type: 'breathing' | 'grounding' | 'movement' | 'relaxation';
  duration: number; // in minutes
  instructions: string[];
  description: string;
}

// Navigation types
export type ModuleId = 'disease-info' | 'daily-tips' | 'tracking' | 'social';

export interface NavigationItem {
  id: ModuleId;
  title: string;
  icon: string;
  path: string;
}

// Chart data types
export interface ChartDataPoint {
  date: string;
  value: number;
  normalMin?: number;
  normalMax?: number;
}

export interface MedicalChartData {
  tsh: ChartDataPoint[];
  ft4: ChartDataPoint[];
  ft3: ChartDataPoint[];
}