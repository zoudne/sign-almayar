import { SignatureData, defaultSignatureData } from '../types/signature';

const STORAGE_KEY = 'almayar-signature-data';

export const loadFromStorage = (): SignatureData => {
  if (typeof window === 'undefined') return defaultSignatureData;
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error loading from localStorage:', error);
  }
  return defaultSignatureData;
};

export const saveToStorage = (data: SignatureData) => {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
};

export const clearStorage = () => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Error clearing localStorage:', error);
  }
};

