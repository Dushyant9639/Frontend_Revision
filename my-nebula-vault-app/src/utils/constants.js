// src/utils/constants.js
export const UNIVERSES = ['artifacts', 'creatures', 'logs'];
export const ITEMS_PER_PAGE = 5;

export const INITIAL_UNIVERSE_STATE = {
  page: 1,
  items: [],
  filter: '',
  frozen: false
};

export const STORAGE_KEYS = {
  ACTIVE_UNIVERSE: 'nebula_active_universe',
  getUniverseKey: (universe) => `nebula_${universe}`
};