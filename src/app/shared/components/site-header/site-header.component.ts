import { Component, HostListener, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { SpinningLogoComponent } from '../spinning-logo/spinning-logo.component';

interface NavItem {
  to: string;
  label: string;
}

@Component({
  selector: 'app-site-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, SpinningLogoComponent],
  templateUrl: './site-header.component.html',
  styleUrl: './site-header.component.scss'
})
export class SiteHeaderComponent implements OnInit {
  open = false;
  scrolled = false;

  readonly navItems: NavItem[] = [
    { to: '/', label: 'Home' },
    { to: '/advisory', label: 'Advisory' },
    { to: '/academy', label: 'Academy' },
    { to: '/blog', label: 'Vlogs' },
    { to: '/partnerships', label: 'Partners' },
    { to: '/research', label: 'Research' },
    { to: '/events', label: 'Summits' },
    { to: '/about', label: 'About' }
  ];

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.checkScroll();
    }
  }

  @HostListener('window:scroll')
  onScroll(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.checkScroll();
    }
  }

  private checkScroll(): void {
    this.scrolled = window.scrollY > 8;
  }

  toggleMenu(): void {
    this.open = !this.open;
  }

  closeMenu(): void {
    this.open = false;
  }
}
