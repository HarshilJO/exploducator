import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageHeroComponent } from '../../shared/components/page-hero/page-hero.component';
import { RevealComponent } from '../../shared/components/reveal/reveal.component';

interface PodcastSeries {
  title: string;
  desc: string;
  episodes: string;
}

@Component({
  selector: 'app-podcast',
  standalone: true,
  imports: [CommonModule, PageHeroComponent, RevealComponent],
  templateUrl: './podcast.component.html',
  styleUrl: './podcast.component.scss'
})
export class PodcastComponent {
  readonly series: PodcastSeries[] = [
    { title: 'Leadership in Education', desc: 'Conversations with chancellors, deans and policymakers.', episodes: '42 Episodes' },
    { title: 'Women in Education', desc: 'Highlighting the women shaping international recruitment.', episodes: '18 Episodes' },
    { title: 'Policy Conversations', desc: 'Unpacking visas, compliance and government frameworks.', episodes: '24 Episodes' },
    { title: 'Student Voices', desc: 'Real stories from international students around the globe.', episodes: '31 Episodes' },
    { title: 'Innovation & Tech', desc: 'AI, edtech and digital transformation in higher education.', episodes: '15 Episodes' },
    { title: 'Global Careers', desc: 'Bridging the gap between degrees and employment.', episodes: '19 Episodes' }
  ];
}
