// A simple store to mock real-time cross-tab synchronization
// Data matches the proposed MySQL schema structure.

const STORAGE_KEY = 'smart_queue_state';

// Default State
const getInitialState = () => ({
  globalQueue: {
    currentServingNumber: 0,
    latestGeneratedNumber: 0,
    updatedAt: new Date().toISOString()
  },
  reports: []
});

export const loadStore = () => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : getInitialState();
};

export const saveStore = (state) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  window.dispatchEvent(new Event('smart-queue-sync')); // Custom event for current tab
};

export const getQueueNumber = () => {
  const state = loadStore();
  state.globalQueue.latestGeneratedNumber += 1;
  state.globalQueue.updatedAt = new Date().toISOString();
  saveStore(state);
  return state.globalQueue.latestGeneratedNumber;
};

export const nextQueue = () => {
  const state = loadStore();
  if (state.globalQueue.currentServingNumber < state.globalQueue.latestGeneratedNumber) {
    state.globalQueue.currentServingNumber += 1;
    state.globalQueue.updatedAt = new Date().toISOString();
    
    // Add to reports (simulating served ticket)
    state.reports.push({
      id: Date.now(),
      queueNumber: state.globalQueue.currentServingNumber,
      servedAt: state.globalQueue.updatedAt
    });
    
    saveStore(state);
  }
};

export const resetQueue = () => {
  const state = Object.assign({}, getInitialState());
  saveStore(state);
};

export const overrideServingNumber = (newNumber) => {
  const state = loadStore();
  if (newNumber >= 0) {
    state.globalQueue.currentServingNumber = newNumber;
    // If we override higher than what was generated, bump generated to match
    if (newNumber > state.globalQueue.latestGeneratedNumber) {
      state.globalQueue.latestGeneratedNumber = newNumber;
    }
    state.globalQueue.updatedAt = new Date().toISOString();
    saveStore(state);
    return true;
  }
  return false;
};
