import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { SpinningLogoComponent } from '../spinning-logo/spinning-logo.component';
import { environment } from '../../../../environments/environment';

interface FooterLink {
  to: string;
  label: string;
}

interface FooterColumn {
  title: string;
  links: FooterLink[];
}

@Component({
  selector: 'app-site-footer',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, SpinningLogoComponent],
  templateUrl: './site-footer.component.html',
  styleUrl: './site-footer.component.scss'
})
export class SiteFooterComponent {
  readonly currentYear = new Date().getFullYear();
  readonly social = environment.socialLinks;
  emailInput = '';
  subscribed = false;

  onSubscribe(): void {
    if (this.emailInput.trim()) {
      this.subscribed = true;
      this.emailInput = '';
    }
  }

  readonly cols: FooterColumn[] = [
    {
      title: 'Organization',
      links: [
        { to: '/about', label: 'About Us' },
        { to: '/founder-message', label: 'Founder Message' },
        { to: '/careers', label: 'Careers' },
        { to: '/newsroom', label: 'Newsroom' }
      ]
    },
    {
      title: 'Services',
      links: [
        { to: '/services', label: 'All Services' },
        { to: '/advisory', label: 'Advisory' },
        { to: '/academy', label: 'Academy' },
        { to: '/certifications', label: 'Certifications' }
      ]
    },
    {
      title: 'Ecosystem',
      links: [
        { to: '/blog', label: 'Vlogs & Media' },
        { to: '/partnerships', label: 'Partnerships' },
        { to: '/research', label: 'Research' },
        { to: '/events', label: 'Events & Summits' }
      ]
    }
  ];
}
