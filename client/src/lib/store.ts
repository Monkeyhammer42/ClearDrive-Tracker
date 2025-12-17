import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';

export type RouteOfAdministration = 'flower' | 'oil' | 'capsule' | 'other';

export interface DoseEntry {
  id: string;
  timestamp: string; // ISO string
  route: RouteOfAdministration;
  productName?: string;
  thcStrength?: number; // % for flower OR mg/unit for oils/caps
  quantity: number; // grams, ml, or capsule count depending on route
  quantityUnit: 'g' | 'ml' | 'caps';
  estimatedThcMg?: number;
  cbdMg?: number;
  notes?: string;
}

export interface SelfCheck {
  id: string;
  timestamp: string;
  sleepiness: number; // 0-4
  focus: number; // 0-4
  coordination: number; // 0-4
  anxiety: number; // 0-4
}

export interface Settings {
  inhaledWindowHours: number;
  oralWindowHours: number;
  storageLocalOnly: boolean;
}

interface AppState {
  doses: DoseEntry[];
  checks: SelfCheck[];
  settings: Settings;
  
  addDose: (dose: Omit<DoseEntry, 'id'>) => void;
  addCheck: (check: Omit<SelfCheck, 'id'>) => void;
  updateSettings: (settings: Partial<Settings>) => void;
  deleteData: () => void;
  exportData: () => string;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      doses: [],
      checks: [],
      settings: {
        inhaledWindowHours: 12,
        oralWindowHours: 24,
        storageLocalOnly: true,
      },

      addDose: (dose) => set((state) => ({
        doses: [{ ...dose, id: uuidv4() }, ...state.doses]
      })),

      addCheck: (check) => set((state) => ({
        checks: [{ ...check, id: uuidv4() }, ...state.checks]
      })),

      updateSettings: (newSettings) => set((state) => ({
        settings: { ...state.settings, ...newSettings }
      })),

      deleteData: () => set({ doses: [], checks: [] }),

      exportData: () => {
        const state = get();
        return JSON.stringify({
          doses: state.doses,
          checks: state.checks,
          settings: state.settings,
          exportDate: new Date().toISOString()
        }, null, 2);
      }
    }),
    {
      name: 'clearDrive-storage-v2', // unique name
      storage: createJSONStorage(() => localStorage),
    }
  )
);
