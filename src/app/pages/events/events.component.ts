import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageHeroComponent } from '../../shared/components/page-hero/page-hero.component';
import { RevealComponent } from '../../shared/components/reveal/reveal.component';

interface EventItem {
  title: string;
  loc: string;
  date: string;
  desc: string;
}

@Component({
  selector: 'app-events',
  standalone: true,
  imports: [CommonModule, PageHeroComponent, RevealComponent],
  templateUrl: './events.component.html',
  styleUrl: './events.component.scss'
})
export class EventsComponent {
  readonly summits: EventItem[] = [
    { title: 'Global Education Leadership Summit', loc: 'Dubai, UAE', date: 'November 2026', desc: 'Our flagship annual gathering of 500+ university chancellors and policy leaders.' },
    { title: 'South Asia Mobility Forum', loc: 'New Delhi, India', date: 'February 2027', desc: 'Unpacking recruitment trends, transnational partnerships and student mobility.' },
    { title: 'European Edu-Innovation Conclave', loc: 'London, UK', date: 'May 2027', desc: 'Exploring digital transformation, credentialing and cross-border research.' }
  ];
}
