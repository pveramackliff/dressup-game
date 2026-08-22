import { getDefaultOutfit } from './assetCatalog.js';

const STORAGE_KEY = 'kawaii_doll_studio_outfit';

export const outfitStorage = {
  loadOutfit() {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (!stored) return getDefaultOutfit();
      return JSON.parse(stored);
    } catch (e) {
      console.warn('Could not load outfit state from localStorage:', e);
      return getDefaultOutfit();
    }
  },

  saveOutfit(outfitState) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(outfitState));
    } catch (e) {
      console.warn('Could not save outfit state to localStorage:', e);
    }
  },

  clearOutfit() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      console.warn('Could not clear outfit state from localStorage:', e);
    }
    return getDefaultOutfit();
  }
};
