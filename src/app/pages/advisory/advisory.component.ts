import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageHeroComponent } from '../../shared/components/page-hero/page-hero.component';
import { RevealComponent } from '../../shared/components/reveal/reveal.component';

@Component({
  selector: 'app-advisory',
  standalone: true,
  imports: [CommonModule, PageHeroComponent, RevealComponent],
  templateUrl: './advisory.component.html',
  styleUrl: './advisory.component.scss'
})
export class AdvisoryComponent {
  readonly services: string[] = [
    'University Market Entry',
    'International Student Recruitment',
    'University Branding',
    'Regional Representation',
    'Transnational Education Strategy',
    'Government Relations',
    'Market Intelligence',
    'Expansion Planning',
    'Partnership Development',
    'Enrollment Strategy'
  ];
}
