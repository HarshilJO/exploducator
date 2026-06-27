import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageHeroComponent } from '../../shared/components/page-hero/page-hero.component';
import { RevealComponent } from '../../shared/components/reveal/reveal.component';

interface LevelDetail {
  l: string;
  t: string;
  d: string;
}

@Component({
  selector: 'app-certifications',
  standalone: true,
  imports: [CommonModule, PageHeroComponent, RevealComponent],
  templateUrl: './certifications.component.html',
  styleUrl: './certifications.component.scss'
})
export class CertificationsComponent {
  readonly levels: LevelDetail[] = [
    { l: 'L1', t: 'Certified Education Counselor', d: 'Foundational framework for international recruitment standards.' },
    { l: 'L2', t: 'Certified International Recruitment Professional', d: 'Specialised strategies for market entry and expansion.' },
    { l: 'L3', t: 'Certified Student Success Advisor', d: 'Ensuring long-term graduate outcomes and employability.' },
    { l: 'L4', t: 'Certified University Partnership Specialist', d: 'Brokering transnational education and government relations.' },
    { l: 'L5', t: 'Certified Global Education Leader', d: 'Executive certification for C-suite education policymakers.' }
  ];

  readonly includes: string[] = ['Curriculum', 'Assessment', 'Case Studies', 'Digital Badge', 'Certification Renewal'];
}
