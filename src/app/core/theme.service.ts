import { Injectable } from '@angular/core';

export interface AppTheme {
  id: string;
  name: string;
  swatchPrimary: string;
  swatchSecondary?: string;
  primary: string;
  primaryDark: string;
  heading: string;
  topbarBg: string;
  topbarGlass: string;
  pageBg: string;
  tableHeadBg: string;
  borderColor: string;
  sidebarStart: string;
  sidebarEnd: string;
  softBg: string;
}

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private readonly storageKey = 'sw_selected_theme';

  readonly themes: AppTheme[] = [
    {
      id: 'crimson-vanguard',
      name: 'Crimson Vanguard',
      swatchPrimary: '#8b1e2f',
      primary: '#be123c',
      primaryDark: '#881337',
      heading: '#7f1d2e',
      topbarBg: '#ffe4e9',
      topbarGlass: 'rgba(255, 228, 233, 0.72)',
      pageBg: '#fdf6f7',
      tableHeadBg: 'rgba(251, 232, 236, 0.75)',
      borderColor: 'rgba(190, 18, 60, 0.14)',
      sidebarStart: '#681224',
      sidebarEnd: '#3a0814',
      softBg: '#fff1f3'
    },
    {
      id: 'cobalt-ocean-blue',
      name: 'Cobalt Ocean Blue',
      swatchPrimary: '#0077c8',
      primary: '#0284c7',
      primaryDark: '#0369a1',
      heading: '#0c4a6e',
      topbarBg: '#dff2fe',
      topbarGlass: 'rgba(223, 242, 254, 0.74)',
      pageBg: '#f3f9fe',
      tableHeadBg: 'rgba(224, 242, 254, 0.75)',
      borderColor: 'rgba(2, 132, 199, 0.15)',
      sidebarStart: '#07426d',
      sidebarEnd: '#042742',
      softBg: '#eef8ff'
    },
    {
      id: 'emerald-leadership',
      name: 'Emerald Leadership',
      swatchPrimary: '#0f8b5f',
      primary: '#059669',
      primaryDark: '#047857',
      heading: '#064e3b',
      topbarBg: '#d1fae5',
      topbarGlass: 'rgba(209, 250, 229, 0.72)',
      pageBg: '#f3fbf7',
      tableHeadBg: 'rgba(209, 250, 229, 0.68)',
      borderColor: 'rgba(5, 150, 105, 0.15)',
      sidebarStart: '#065239',
      sidebarEnd: '#033021',
      softBg: '#ecfdf5'
    },
    {
      id: 'executive-midnight',
      name: 'Executive Midnight',
      swatchPrimary: '#0f172a',
      swatchSecondary: '#e11d48',
      primary: '#e11d48',
      primaryDark: '#9f1239',
      heading: '#0f172a',
      topbarBg: '#e2e8f0',
      topbarGlass: 'rgba(226, 232, 240, 0.75)',
      pageBg: '#f4f6f9',
      tableHeadBg: 'rgba(226, 232, 240, 0.7)',
      borderColor: 'rgba(15, 23, 42, 0.12)',
      sidebarStart: '#0f172a',
      sidebarEnd: '#020617',
      softBg: '#fff1f2'
    },
    {
      id: 'imperial-amber',
      name: 'Imperial Amber',
      swatchPrimary: '#1e293b',
      swatchSecondary: '#d97706',
      primary: '#d97706',
      primaryDark: '#b45309',
      heading: '#7c2d12',
      topbarBg: '#fef3c7',
      topbarGlass: 'rgba(254, 243, 199, 0.72)',
      pageBg: '#fdfaf3',
      tableHeadBg: 'rgba(254, 243, 199, 0.65)',
      borderColor: 'rgba(217, 119, 6, 0.18)',
      sidebarStart: '#292018',
      sidebarEnd: '#17110c',
      softBg: '#fffbeb'
    },
    {
      id: 'royal-amethyst',
      name: 'Royal Amethyst',
      swatchPrimary: '#1e1b4b',
      swatchSecondary: '#7c3aed',
      primary: '#7c3aed',
      primaryDark: '#5b21b6',
      heading: '#4c1d95',
      topbarBg: '#ede9fe',
      topbarGlass: 'rgba(237, 233, 254, 0.74)',
      pageBg: '#f8f6fe',
      tableHeadBg: 'rgba(237, 233, 254, 0.7)',
      borderColor: 'rgba(124, 58, 237, 0.15)',
      sidebarStart: '#2e1065',
      sidebarEnd: '#170738',
      softBg: '#f5f3ff'
    },
    {
      id: 'sapphire-command',
      name: 'Sapphire Command',
      swatchPrimary: '#0b2d68',
      swatchSecondary: '#1b78f8',
      primary: '#1b78f8',
      primaryDark: '#0d62df',
      heading: '#0f274a',
      topbarBg: '#d8e3fc',
      topbarGlass: 'rgba(216, 227, 252, 0.74)',
      pageBg: '#f3f7fd',
      tableHeadBg: 'rgba(219, 234, 254, 0.7)',
      borderColor: 'rgba(27, 120, 248, 0.14)',
      sidebarStart: '#0b2d68',
      sidebarEnd: '#05183c',
      softBg: '#eef5ff'
    },
    {
      id: 'teal-horizon',
      name: 'Teal Horizon',
      swatchPrimary: '#0d9488',
      primary: '#0d9488',
      primaryDark: '#0f766e',
      heading: '#134e4a',
      topbarBg: '#ccfbf1',
      topbarGlass: 'rgba(204, 251, 241, 0.72)',
      pageBg: '#f2fbf9',
      tableHeadBg: 'rgba(204, 251, 241, 0.65)',
      borderColor: 'rgba(13, 148, 136, 0.16)',
      sidebarStart: '#115e59',
      sidebarEnd: '#083330',
      softBg: '#f0fdfa'
    },
    {
      id: 'ruby-sovereign',
      name: 'Ruby Sovereign',
      swatchPrimary: '#991b1b',
      primary: '#dc2626',
      primaryDark: '#991b1b',
      heading: '#7f1d1d',
      topbarBg: '#fee2e2',
      topbarGlass: 'rgba(254, 226, 226, 0.74)',
      pageBg: '#fdf6f6',
      tableHeadBg: 'rgba(254, 226, 226, 0.68)',
      borderColor: 'rgba(220, 38, 38, 0.15)',
      sidebarStart: '#7f1d1d',
      sidebarEnd: '#450a0a',
      softBg: '#fef2f2'
    }
  ];

  activeTheme: AppTheme = this.themes[6];

  constructor() {
    this.initTheme();
  }

  initTheme(): void {
    const savedId = localStorage.getItem(this.storageKey);
    const found = this.themes.find((t) => t.id === savedId);
    this.applyTheme(found || this.themes[6]);
  }

  applyTheme(theme: AppTheme): void {
    this.activeTheme = theme;
    localStorage.setItem(this.storageKey, theme.id);

    const root = document.documentElement.style;
    root.setProperty('--theme-primary', theme.primary);
    root.setProperty('--theme-primary-dark', theme.primaryDark);
    root.setProperty('--theme-heading', theme.heading);
    root.setProperty('--theme-topbar-bg', theme.topbarBg);
    root.setProperty('--theme-topbar-glass', theme.topbarGlass);
    root.setProperty('--theme-page-bg', theme.pageBg);
    root.setProperty('--theme-table-head', theme.tableHeadBg);
    root.setProperty('--theme-border', theme.borderColor);
    root.setProperty('--theme-sidebar-start', theme.sidebarStart);
    root.setProperty('--theme-sidebar-end', theme.sidebarEnd);
    root.setProperty('--theme-soft-bg', theme.softBg);
  }

  getSwatchBackground(theme: AppTheme): string {
    if (theme.swatchSecondary) {
      return `linear-gradient(135deg, ${theme.swatchPrimary} 50%, ${theme.swatchSecondary} 50%)`;
    }
    return theme.swatchPrimary;
  }
}
