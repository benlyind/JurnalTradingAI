/**
 * Theme Constants - Single Source of Truth for Colors & Fonts
 *
 * This file contains all theme-related constants for the Trading Journal application.
 * Modify values here to quickly adjust the entire application's appearance.
 *
 * Based on user-specified dark theme palette.
 */

export const THEME_COLORS = {
  /**
   * Primary Accent Colors
   * Main interactive elements like links, buttons, highlights
   */
  primary: {
    main: '#247fff',
    dark: '#0b4eac',
    light: '#579dff',
  },

  /**
   * Secondary Accent Color
   * Used for secondary CTAs, warnings, and highlights
   */
  secondary: {
    main: '#ffab00',
  },

  /**
   * Background Colors
   * Dark theme backgrounds for different elevation levels
   */
  backgrounds: {
    bg1: '#1a1b23',  // Main background
    bg2: '#1d1e25',  // Secondary background
    bg3: '#26272c',  // Component/card background
    bg4: '#3b3c46',  // Elevated/hover background
  },

  /**
   * Text Colors
   * For different text hierarchy levels
   */
  text: {
    primary: '#f0f0f0',      // Main text color (brightest)
    secondary: '#b0b7c3',    // Secondary text
    muted: '#707077',        // Muted/disabled text
    inverse: '#1a1b23',      // Text on light backgrounds
    white: '#fff',           // Pure white for emphasis
  },

  /**
   * Status Colors
   * For alerts, notifications, and feedback
   */
  status: {
    error: '#fd6e4e',    // Errors, sell trades
    warning: '#ffab00',  // Warnings
    success: '#38cb89',  // Success, buy trades
  },

  /**
   * Trade-Specific Colors
   * For buy/sell indicators in trading UI
   */
  trade: {
    buy: '#38cb89',     // Buy/long positions
    sell: '#fd6e4e',    // Sell/short positions
  },

  /**
   * Border Colors
   * For separators and outlines
   */
  borders: {
    default: '#3b3c46',  // Standard borders
    subtle: '#26272c',   // Light/subtle borders
  },

  /**
   * Stream Flash Effects
   * For gradient overlays and animations
   */
  streamFlash: {
    grey1: '#FFFFFF66',
    grey2: '#FFFFFF33',
    grey3: '#FFFFFF0D',
    grey4: '#FFFFFF00',
  },
} as const;

/**
 * Typography
 * Font family and font-related constants
 */
export const TYPOGRAPHY = {
  fontFamily: 'Manrope, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
  baseFontSize: '14px',
} as const;

/**
 * Shadows
 * Pre-defined shadow values for dark theme
 */
export const SHADOWS = {
  default: 'rgba(0, 0, 0, 0.3)',
  light: 'rgba(0, 0, 0, 0.1)',
} as const;

/**
 * Spacing/Layout
 * Common spacing values (optional - can expand as needed)
 */
export const SPACING = {
  borderRadius: '0.5rem',
} as const;

/**
 * Helper function to get CSS variable reference
 * Usage: getCSSVar('accent-primary') => 'var(--accent-primary)'
 */
export const getCSSVar = (varName: string): string => {
  return `var(--${varName})`;
};

/**
 * Type exports for TypeScript support
 */
export type ThemeColors = typeof THEME_COLORS;
export type Typography = typeof TYPOGRAPHY;
export type Shadows = typeof SHADOWS;
