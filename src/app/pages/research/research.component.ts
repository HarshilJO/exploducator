import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageHeroComponent } from '../../shared/components/page-hero/page-hero.component';
import { RevealComponent } from '../../shared/components/reveal/reveal.component';

interface ReportItem {
  t: string;
  k: string;
}

@Component({
  selector: 'app-research',
  standalone: true,
  imports: [CommonModule, PageHeroComponent, RevealComponent],
  templateUrl: './research.component.html',
  styleUrl: './research.component.scss'
})
export class ResearchComponent {
  readonly reports: ReportItem[] = [
    { t: 'Annual Global Education Report', k: 'Flagship' },
    { t: 'India Mobility Report', k: 'Regional' },
    { t: 'South Asia Market Outlook', k: 'Regional' },
    { t: 'Future Skills Index', k: 'Index' },
    { t: 'Graduate Employability Report', k: 'Index' },
    { t: 'Counselor Industry Benchmark Study', k: 'Industry' }
  ];
}
