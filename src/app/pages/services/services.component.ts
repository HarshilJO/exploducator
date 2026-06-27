import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PageHeroComponent } from '../../shared/components/page-hero/page-hero.component';
import { RevealComponent } from '../../shared/components/reveal/reveal.component';

interface ServiceOverview {
  title: string;
  desc: string;
  link: string;
}

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, RouterLink, PageHeroComponent, RevealComponent],
  templateUrl: './services.component.html',
  styleUrl: './services.component.scss'
})
export class ServicesComponent {
  readonly list: ServiceOverview[] = [
    { title: 'Strategic Advisory', desc: 'Market entry, enrollment strategies and transnational partnerships.', link: '/advisory' },
    { title: 'Professional Academy', desc: 'Five tiers of executive and operational certifications.', link: '/academy' },
    { title: 'Global Summits', desc: 'High-level gatherings and regional leadership forums.', link: '/events' },
    { title: 'Research & Insights', desc: 'Whitepapers, mobility indices and benchmark studies.', link: '/research' },
    { title: 'Media & Production', desc: 'Podcast series and thought leadership syndication.', link: '/podcast' }
  ];
}
