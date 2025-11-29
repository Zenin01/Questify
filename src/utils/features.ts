type Features = {
  useMocks?: boolean;
};

// Simple runtime feature flags - default to real backend (no MSW)
const FEATURES: Features = (window as any).__FEATURES__ || { useMocks: false };

export function useMocks() {
  return Boolean(FEATURES.useMocks);
}

export default FEATURES;
