import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Skill, CareerGoal } from '@/data/mockData';

interface UserData {
  isLoggedIn: boolean;
  isGuest: boolean;
  name: string;
  email: string;
  hasResume: boolean;
  resumeFileName?: string;
  extractedSkills: Skill[];
  selectedCareer: CareerGoal | null;
  currentStep: number;
  isBeginnerPath: boolean;
}

interface AppContextType {
  userData: UserData;
  setUserData: React.Dispatch<React.SetStateAction<UserData>>;
  updateUser: (updates: Partial<UserData>) => void;
  resetUser: () => void;
}

const defaultUserData: UserData = {
  isLoggedIn: false,
  isGuest: false,
  name: '',
  email: '',
  hasResume: false,
  extractedSkills: [],
  selectedCareer: null,
  currentStep: 0,
  isBeginnerPath: false,
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [userData, setUserData] = useState<UserData>(defaultUserData);

  const updateUser = (updates: Partial<UserData>) => {
    setUserData(prev => ({ ...prev, ...updates }));
  };

  const resetUser = () => {
    setUserData(defaultUserData);
  };

  return (
    <AppContext.Provider value={{ userData, setUserData, updateUser, resetUser }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
