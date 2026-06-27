import { Component, HostListener, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { ThemeService, ColorPalette, FontTheme } from '../../services/theme.service';
import { SpinningLogoComponent } from '../spinning-logo/spinning-logo.component';

@Component({
  selector: 'app-theme-customizer',
  standalone: true,
  imports: [CommonModule, SpinningLogoComponent],
  templateUrl: './theme-customizer.component.html',
  styleUrl: './theme-customizer.component.scss'
})
export class ThemeCustomizerComponent implements OnInit {
  isOpen = false;
  showScrollTop = false;

  palettes: ColorPalette[] = [];
  fonts: FontTheme[] = [];

  constructor(
    public themeService: ThemeService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    this.palettes = this.themeService.availablePalettes;
    this.fonts = this.themeService.availableFonts;
  }

  @HostListener('window:scroll')
  onScroll(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.showScrollTop = window.scrollY > 250;
    }
  }

  scrollToTop(): void {
    if (isPlatformBrowser(this.platformId)) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  togglePanel(): void {
    this.isOpen = !this.isOpen;
  }

  closePanel(): void {
    this.isOpen = false;
  }

  selectPalette(p: ColorPalette): void {
    this.themeService.setPalette(p);
  }

  selectFont(f: FontTheme): void {
    this.themeService.setFont(f);
  }
}
