export { colors } from './colors';

// Helper to expose CSS variable names if needed in JS
export const tokens = {
  cssVars: {
    primary: 'var(--brand-primary)',
    secondary: 'var(--brand-secondary)',
    accent: 'var(--brand-accent)',
    success: 'var(--brand-success)',
    warning: 'var(--brand-warning)',
    danger: 'var(--brand-danger)',
    muted: 'var(--brand-muted)',
    background: 'var(--background)',
    foreground: 'var(--foreground)'
  },
};
