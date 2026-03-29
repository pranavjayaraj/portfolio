// ─── Design Tokens ────────────────────────────────────────────────────────────

export const colors = {
  green:     '#00ff41',
  dimGreen:  '#00aa2b',
  bg:        '#0a0a0a',
  barBg:     '#080808',
  sidebarBg: '#0d0d0d',
  border:    '#1e1e1e',
  darkBorder:'#1a1a1a',
  accentBg:  '#0f1a0f',
  hoverBg:   '#0a150a',
  hoverSide: '#0a0f0a',
  white:     '#e8e8e8',
  dim:       '#666666',
  dimText:   '#aaaaaa',
  tagBorder: '#1a3a1a',
  tagBg:     '#050f05',
} as const;

export const typography = {
  mono: "'Courier New', Courier, monospace",
  display: "'Arial Black', 'Helvetica Neue', sans-serif",
} as const;

export const tagVariants = {
  default: { bg: colors.tagBg,     border: colors.tagBorder, color: colors.dimGreen },
  yellow:  { bg: '#1a1000',        border: '#664400',        color: '#ffaa00'       },
  dim:     { bg: 'transparent',    border: '#222222',        color: colors.dim      },
} as const;

export type TagVariant = keyof typeof tagVariants;
