import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PageHeroComponent } from '../../shared/components/page-hero/page-hero.component';
import { RevealComponent } from '../../shared/components/reveal/reveal.component';

interface RoadmapItem {
  year: string;
  label: string;
}

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterLink, PageHeroComponent, RevealComponent],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {
  readonly values: string[] = [
    'Integrity',
    'Innovation',
    'Collaboration',
    'Global Citizenship',
    'Student Success',
    'Lifelong Learning',
    'Excellence'
  ];

  readonly roadmap: RoadmapItem[] = [
    { year: '2026', label: 'Brand Foundation' },
    { year: '2027', label: 'Launch Certifications' },
    { year: '2028', label: 'Publish Global Reports' },
    { year: '2029', label: 'Launch Global Summit' },
    { year: '2030', label: 'Expand into 25+ Countries' },
    { year: '2031+', label: 'Recognised Global Authority' }
  ];
}
