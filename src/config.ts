// Update this to your backend URL
export const API_BASE = __DEV__
  ? 'http://localhost:8000'
  : 'https://api.truthlens.app';

export const WS_BASE = __DEV__
  ? 'ws://localhost:8000'
  : 'wss://api.truthlens.app';

export const COLORS = {
  bg: '#0F0F0F',
  bgCard: '#1A1A1A',
  primary: '#7C6FFE',
  text: '#FFFFFF',
  textMuted: '#999999',
  textDim: '#555555',
  success: '#4CAF50',
  warning: '#FF9800',
  danger: '#F44336',
  border: '#2A2A2A',
};

export const RISK_THRESHOLDS = {
  LOW: 0.35,
  MODERATE: 0.60,
};
