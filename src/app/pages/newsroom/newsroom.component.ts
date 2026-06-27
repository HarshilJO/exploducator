import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageHeroComponent } from '../../shared/components/page-hero/page-hero.component';
import { RevealComponent } from '../../shared/components/reveal/reveal.component';

interface NewsArticle {
  title: string;
  date: string;
  cat: string;
  desc: string;
}

@Component({
  selector: 'app-newsroom',
  standalone: true,
  imports: [CommonModule, PageHeroComponent, RevealComponent],
  templateUrl: './newsroom.component.html',
  styleUrl: './newsroom.component.scss'
})
export class NewsroomComponent {
  readonly articles: NewsArticle[] = [
    { title: 'Exploducator announces 2026 Global Education Summit in Dubai', date: 'June 15, 2026', cat: 'Press Release', desc: 'Over 500 university leaders and policymakers to gather for three days of strategic discussions.' },
    { title: 'New framework launched for international counselor certification', date: 'May 28, 2026', cat: 'Academy News', desc: 'Standardizing ethical recruitment and student support across 25+ countries.' },
    { title: 'India Mobility Report highlights shift toward specialized postgraduate degrees', date: 'April 10, 2026', cat: 'Research Insights', desc: 'Data shows a 35% increase in demand for transnational hybrid programs.' }
  ];
}
