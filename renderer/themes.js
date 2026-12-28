// Theme palettes.
//
// Each theme names only a handful of base colours; everything else — hover
// and selection tints, badges, the JSON editor's own variables — is mixed from
// these in style.css with color-mix(), so a new theme is one entry here and
// nothing else. `mode` decides the shadow strength and tells the editor
// whether it is on a dark background.
//
// Keys: bg (editor/content), surface (sidebar, headers), border, text, muted,
// accent (+ accentText drawn on it), success, danger, and the four JSON
// syntax colours: key, str, num, bool.

export const THEMES = [
  {
    id: 'light',
    name: 'Paper',
    mode: 'light',
    bg: '#ffffff', surface: '#f5f6f8', border: '#e2e5ea', text: '#1c2026', muted: '#646c78',
    accent: '#2f6fde', accentText: '#ffffff', success: '#1f8a4c', danger: '#d1343f',
    key: '#2a5bb8', str: '#a1461f', num: '#0f7b6c', bool: '#7c3aed',
  },
  {
    id: 'nook',
    name: 'Nook',
    mode: 'light',
    bg: '#fffcf7', surface: '#f7efe4', border: '#eadfcf', text: '#3a2f25', muted: '#8a7664',
    accent: '#e0682a', accentText: '#ffffff', success: '#4f8a2b', danger: '#c8382f',
    key: '#9a4a14', str: '#4f7a2b', num: '#b4561a', bool: '#8b4f9e',
  },
  {
    id: 'mint',
    name: 'Mint',
    mode: 'light',
    bg: '#fbfefc', surface: '#eef6f1', border: '#d5e7dc', text: '#1b3328', muted: '#5f7b6c',
    accent: '#11865b', accentText: '#ffffff', success: '#11865b', danger: '#c8463d',
    key: '#0e6c79', str: '#9a5b12', num: '#11865b', bool: '#7a4fbf',
  },
  {
    id: 'solarized-light',
    name: 'Solarized Light',
    mode: 'light',
    bg: '#fdf6e3', surface: '#f2ebd6', border: '#e1d9c1', text: '#3d4f55', muted: '#7d8d8f',
    accent: '#268bd2', accentText: '#ffffff', success: '#859900', danger: '#dc322f',
    key: '#268bd2', str: '#2aa198', num: '#d33682', bool: '#cb4b16',
  },
  {
    id: 'latte',
    name: 'Latte',
    mode: 'light',
    bg: '#eff1f5', surface: '#e6e9ef', border: '#ccd0da', text: '#4c4f69', muted: '#6c6f85',
    accent: '#8839ef', accentText: '#ffffff', success: '#40a02b', danger: '#d20f39',
    key: '#1e66f5', str: '#40a02b', num: '#fe640b', bool: '#8839ef',
  },
  {
    id: 'dawn',
    name: 'Dawn',
    mode: 'light',
    bg: '#faf4ed', surface: '#f2e9e1', border: '#e4dcd6', text: '#575279', muted: '#797593',
    accent: '#d7827e', accentText: '#ffffff', success: '#286983', danger: '#b4637a',
    key: '#286983', str: '#ea9d34', num: '#d7827e', bool: '#907aa9',
  },
  {
    id: 'dark',
    name: 'Graphite',
    mode: 'dark',
    bg: '#17191e', surface: '#1e2127', border: '#2d3139', text: '#e3e6eb', muted: '#8d95a1',
    accent: '#5b9cff', accentText: '#0f1115', success: '#3fb950', danger: '#f26a6a',
    key: '#8cc4ff', str: '#e6a676', num: '#a5d6a7', bool: '#c39cff',
  },
  {
    id: 'walnut',
    name: 'Walnut',
    mode: 'dark',
    bg: '#1f1a16', surface: '#27211b', border: '#3a3129', text: '#efe6da', muted: '#a8978a',
    accent: '#f0913f', accentText: '#1f1a16', success: '#9cc069', danger: '#e86a5a',
    key: '#f2b36d', str: '#a9c97a', num: '#e9876b', bool: '#d6a0d8',
  },
  {
    id: 'midnight',
    name: 'Midnight',
    mode: 'dark',
    bg: '#1a1b26', surface: '#16161e', border: '#292e42', text: '#c0caf5', muted: '#7f87ad',
    accent: '#7aa2f7', accentText: '#16161e', success: '#9ece6a', danger: '#f7768e',
    key: '#7dcfff', str: '#9ece6a', num: '#ff9e64', bool: '#bb9af7',
  },
  {
    id: 'nord',
    name: 'Nord',
    mode: 'dark',
    bg: '#2e3440', surface: '#292e39', border: '#3b4252', text: '#e5e9f0', muted: '#9aa3b5',
    accent: '#88c0d0', accentText: '#2e3440', success: '#a3be8c', danger: '#bf616a',
    key: '#8fbcbb', str: '#a3be8c', num: '#b48ead', bool: '#81a1c1',
  },
  {
    id: 'dracula',
    name: 'Dracula',
    mode: 'dark',
    bg: '#282a36', surface: '#21222c', border: '#343746', text: '#f8f8f2', muted: '#9aa0c0',
    accent: '#bd93f9', accentText: '#21222c', success: '#50fa7b', danger: '#ff5555',
    key: '#8be9fd', str: '#f1fa8c', num: '#bd93f9', bool: '#ff79c6',
  },
  {
    id: 'solarized-dark',
    name: 'Solarized Dark',
    mode: 'dark',
    bg: '#002b36', surface: '#00232c', border: '#0d4351', text: '#c5d1d1', muted: '#7b9199',
    accent: '#268bd2', accentText: '#ffffff', success: '#859900', danger: '#dc322f',
    key: '#268bd2', str: '#2aa198', num: '#d33682', bool: '#cb4b16',
  },
  {
    id: 'gruvbox',
    name: 'Gruvbox',
    mode: 'dark',
    bg: '#282828', surface: '#1d2021', border: '#3c3836', text: '#ebdbb2', muted: '#a89984',
    accent: '#fabd2f', accentText: '#282828', success: '#b8bb26', danger: '#fb4934',
    key: '#83a598', str: '#b8bb26', num: '#d3869b', bool: '#fe8019',
  },
  {
    id: 'mocha',
    name: 'Mocha',
    mode: 'dark',
    bg: '#1e1e2e', surface: '#181825', border: '#313244', text: '#cdd6f4', muted: '#9399b2',
    accent: '#cba6f7', accentText: '#1e1e2e', success: '#a6e3a1', danger: '#f38ba8',
    key: '#89b4fa', str: '#a6e3a1', num: '#fab387', bool: '#f5c2e7',
  },
  {
    id: 'oled',
    name: 'OLED',
    mode: 'dark',
    bg: '#000000', surface: '#0b0b0c', border: '#222326', text: '#e8e8e8', muted: '#8a8a8f',
    accent: '#4cc2ff', accentText: '#000000', success: '#3ddc84', danger: '#ff5c5c',
    key: '#79c8ff', str: '#ffb86b', num: '#8be59b', bool: '#d59cff',
  },
]

// `system` is not a palette: it follows the OS between these two.
export const SYSTEM_THEME = 'system'
const SYSTEM_LIGHT = 'light'
const SYSTEM_DARK = 'dark'

const darkQuery = matchMedia('(prefers-color-scheme: dark)')

export function getTheme(id) {
  return THEMES.find((theme) => theme.id === id) ?? THEMES[0]
}

/** The palette a stored choice resolves to right now. */
export function resolveTheme(choice) {
  if (choice === SYSTEM_THEME) return getTheme(darkQuery.matches ? SYSTEM_DARK : SYSTEM_LIGHT)
  return getTheme(choice)
}

const VARS = {
  bg: '--color-bg',
  surface: '--color-bg-secondary',
  border: '--color-border',
  text: '--color-text',
  muted: '--color-text-muted',
  accent: '--color-accent',
  accentText: '--color-accent-text',
  success: '--color-success',
  danger: '--color-danger',
  key: '--syntax-key',
  str: '--syntax-string',
  num: '--syntax-number',
  bool: '--syntax-boolean',
}

/** Writes a palette onto <html>; style.css derives everything else from it. */
export function applyPalette(theme) {
  const root = document.documentElement
  for (const [key, cssVar] of Object.entries(VARS)) {
    root.style.setProperty(cssVar, theme[key])
  }
  root.dataset.theme = theme.id
  root.dataset.mode = theme.mode
  root.style.colorScheme = theme.mode
  // The editor reads this to pick its own light/dark CodeMirror styling.
  root.style.setProperty('--jse-theme', theme.mode)
  // The window has no title bar; main.js paints its buttons in this colour.
  document.querySelector('meta[name="theme-color"]').content = theme.surface
}

/** Calls back whenever the OS flips light/dark, for the `system` choice. */
export function onSystemChange(callback) {
  darkQuery.addEventListener('change', callback)
}
