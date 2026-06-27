import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageHeroComponent } from '../../shared/components/page-hero/page-hero.component';
import { RevealComponent } from '../../shared/components/reveal/reveal.component';

@Component({
  selector: 'app-partnerships',
  standalone: true,
  imports: [CommonModule, PageHeroComponent, RevealComponent],
  templateUrl: './partnerships.component.html',
  styleUrl: './partnerships.component.scss'
})
export class PartnershipsComponent {
  readonly featuredPartners = [
    {
      name: 'University of South Wales',
      welshName: 'Prifysgol De Cymru',
      location: 'United Kingdom',
      badgeColor: 'bg-red-700 text-white',
      description: 'Our premier institutional partner for cross-border student pathways and research collaborations.'
    },
    {
      name: 'Global Edu-Tech Consortium',
      welshName: 'Transnational Network',
      location: 'Dubai & Singapore',
      badgeColor: 'bg-forest text-cream',
      description: 'Facilitating articulation agreements and digital mobility hubs across Asia and Europe.'
    }
  ];

  readonly whyChooseUs = [
    { title: 'Exclusive Partnership', desc: 'One university per region ensures 100% focus and zero conflict of interest.' },
    { title: 'Cultural Expertise', desc: 'Deep understanding of regional markets, languages, and feeder school nuances.' },
    { title: 'Dedicated Team', desc: 'Full-time operational support dedicated entirely to your institutional growth.' }
  ];

  readonly models: string[] = [
    'School & University Connect Pipelines',
    'Pathway & MOU Articulation Facilitation',
    'Market Research & Regional Affordability Insights',
    'Transnational Hub Setup',
    'Executive Co-Certification'
  ];
}
