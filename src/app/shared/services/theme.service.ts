import { Injectable, signal, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export interface ColorPalette {
  id: string;
  name: string;
  cream: string;
  creamWarm: string;
  sage: string;
  sageSoft: string;
  forest: string;
  forestDark: string;
  ink: string;
  blush: string;
  gold: string;
  midnight: string;
  ivory: string;
  card: string;
}

export interface FontTheme {
  id: string;
  name: string;
  display: string;
  sans: string;
  serif: string;
}

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  // DEFAULT PALETTE CONFIGURATION - Easily modified here for future defaults
  readonly defaultPalette: ColorPalette = {
    id: 'forest-sage',
    name: 'Earthy Sage (Default)',
    cream: 'oklch(0.98 0.012 90)',
    creamWarm: 'oklch(0.96 0.018 85)',
    sage: 'oklch(0.86 0.04 140)',
    sageSoft: 'oklch(0.91 0.03 140)',
    forest: 'oklch(0.38 0.08 145)',
    forestDark: 'oklch(0.28 0.07 145)',
    ink: 'oklch(0.18 0.02 150)',
    blush: 'oklch(0.88 0.04 35)',
    gold: 'oklch(0.78 0.12 85)',
    midnight: 'oklch(0.15 0.02 240)',
    ivory: 'oklch(0.99 0.005 90)',
    card: 'oklch(0.99 0.008 90)'
  };

  readonly defaultFont: FontTheme = {
    id: 'modern',
    name: 'Modern Sans & Serif',
    display: '"Outfit", sans-serif',
    sans: '"Inter", sans-serif',
    serif: '"Newsreader", serif'
  };

  readonly availablePalettes: ColorPalette[] = [
    this.defaultPalette,
    {
      id: 'ocean-breeze',
      name: 'Ocean Breeze',
      cream: 'oklch(0.97 0.015 210)',
      creamWarm: 'oklch(0.94 0.025 210)',
      sage: 'oklch(0.84 0.06 220)',
      sageSoft: 'oklch(0.90 0.04 220)',
      forest: 'oklch(0.40 0.14 250)',
      forestDark: 'oklch(0.30 0.12 250)',
      ink: 'oklch(0.16 0.03 260)',
      blush: 'oklch(0.85 0.06 190)',
      gold: 'oklch(0.75 0.14 85)',
      midnight: 'oklch(0.15 0.04 260)',
      ivory: 'oklch(0.99 0.005 210)',
      card: 'oklch(0.99 0.008 210)'
    },
    {
      id: 'midnight-cyber',
      name: 'Vibrant Cyber Dark',
      cream: 'oklch(0.16 0.02 260)',
      creamWarm: 'oklch(0.13 0.02 260)',
      sage: 'oklch(0.30 0.05 260)',
      sageSoft: 'oklch(0.22 0.04 260)',
      forest: 'oklch(0.78 0.18 190)',
      forestDark: 'oklch(0.68 0.18 190)',
      ink: 'oklch(0.98 0.01 90)',
      blush: 'oklch(0.65 0.22 340)',
      gold: 'oklch(0.85 0.18 95)',
      midnight: 'oklch(0.10 0.02 260)',
      ivory: 'oklch(0.20 0.03 260)',
      card: 'oklch(0.20 0.03 260)'
    },
    {
      id: 'warm-sunset',
      name: 'Warm Sunset Peach',
      cream: 'oklch(0.98 0.018 50)',
      creamWarm: 'oklch(0.95 0.028 45)',
      sage: 'oklch(0.86 0.06 60)',
      sageSoft: 'oklch(0.92 0.04 60)',
      forest: 'oklch(0.55 0.18 25)',
      forestDark: 'oklch(0.42 0.16 25)',
      ink: 'oklch(0.20 0.03 30)',
      blush: 'oklch(0.88 0.08 15)',
      gold: 'oklch(0.80 0.15 75)',
      midnight: 'oklch(0.18 0.03 30)',
      ivory: 'oklch(0.99 0.005 50)',
      card: 'oklch(0.99 0.008 50)'
    },
    {
      id: 'rosy-blush',
      name: 'Rosy Elegance',
      cream: 'oklch(0.98 0.015 350)',
      creamWarm: 'oklch(0.95 0.025 350)',
      sage: 'oklch(0.88 0.05 355)',
      sageSoft: 'oklch(0.93 0.03 355)',
      forest: 'oklch(0.50 0.18 350)',
      forestDark: 'oklch(0.38 0.16 350)',
      ink: 'oklch(0.20 0.03 350)',
      blush: 'oklch(0.85 0.08 340)',
      gold: 'oklch(0.78 0.12 80)',
      midnight: 'oklch(0.16 0.03 350)',
      ivory: 'oklch(0.99 0.005 350)',
      card: 'oklch(0.99 0.008 350)'
    },
    {
      id: 'royal-lavender',
      name: 'Royal Lavender',
      cream: 'oklch(0.97 0.018 290)',
      creamWarm: 'oklch(0.94 0.028 290)',
      sage: 'oklch(0.86 0.06 295)',
      sageSoft: 'oklch(0.91 0.04 295)',
      forest: 'oklch(0.45 0.18 290)',
      forestDark: 'oklch(0.35 0.16 290)',
      ink: 'oklch(0.18 0.03 290)',
      blush: 'oklch(0.85 0.08 320)',
      gold: 'oklch(0.80 0.14 85)',
      midnight: 'oklch(0.15 0.03 290)',
      ivory: 'oklch(0.99 0.005 290)',
      card: 'oklch(0.99 0.008 290)'
    }
  ];

  readonly availableFonts: FontTheme[] = [
    this.defaultFont,
    {
      id: 'geometric',
      name: 'Geometric Minimal',
      display: '"Inter", sans-serif',
      sans: '"Inter", sans-serif',
      serif: '"Inter", sans-serif'
    },
    {
      id: 'editorial',
      name: 'Editorial Serif',
      display: '"Newsreader", serif',
      sans: '"Inter", sans-serif',
      serif: '"Newsreader", serif'
    }
  ];

  activePalette = signal<ColorPalette>(this.defaultPalette);
  activeFont = signal<FontTheme>(this.defaultFont);

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    if (isPlatformBrowser(this.platformId)) {
      this.applyPalette(this.defaultPalette);
      this.applyFont(this.defaultFont);
    }
  }

  setPalette(palette: ColorPalette): void {
    this.activePalette.set(palette);
    if (isPlatformBrowser(this.platformId)) {
      this.applyPalette(palette);
    }
  }

  setFont(font: FontTheme): void {
    this.activeFont.set(font);
    if (isPlatformBrowser(this.platformId)) {
      this.applyFont(font);
    }
  }

  resetToDefault(): void {
    this.setPalette(this.defaultPalette);
    this.setFont(this.defaultFont);
  }

  private applyPalette(p: ColorPalette): void {
    const root = document.documentElement;
    root.style.setProperty('--color-cream', p.cream);
    root.style.setProperty('--color-cream-warm', p.creamWarm);
    root.style.setProperty('--color-sage', p.sage);
    root.style.setProperty('--color-sage-soft', p.sageSoft);
    root.style.setProperty('--color-forest', p.forest);
    root.style.setProperty('--color-forest-dark', p.forestDark);
    root.style.setProperty('--color-ink', p.ink);
    root.style.setProperty('--color-blush', p.blush);
    root.style.setProperty('--color-gold', p.gold);
    root.style.setProperty('--color-midnight', p.midnight);
    root.style.setProperty('--color-ivory', p.ivory);
    root.style.setProperty('--color-card', p.card);

    // Also update body background directly for instant smooth transition
    document.body.style.backgroundColor = p.cream;
    document.body.style.color = p.ink;
  }

  private applyFont(f: FontTheme): void {
    const root = document.documentElement;
    root.style.setProperty('--font-display', f.display);
    root.style.setProperty('--font-sans', f.sans);
    root.style.setProperty('--font-serif', f.serif);
    document.body.style.fontFamily = f.sans;
  }
}
