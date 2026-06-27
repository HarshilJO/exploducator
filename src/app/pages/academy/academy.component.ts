import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { PageHeroComponent } from '../../shared/components/page-hero/page-hero.component';
import { RevealComponent } from '../../shared/components/reveal/reveal.component';

@Component({
  selector: 'app-academy',
  standalone: true,
  imports: [CommonModule, RouterLink, PageHeroComponent, RevealComponent],
  templateUrl: './academy.component.html',
  styleUrl: './academy.component.scss'
})
export class AcademyComponent {
  readonly formats: string[] = ['Self-Paced', 'Live Cohorts', 'Hybrid Learning', 'Executive Education'];
  readonly audience: string[] = [
    'Counselors',
    'Agency Owners',
    'University Representatives',
    'Admissions Professionals',
    'Student Success Teams'
  ];
}
