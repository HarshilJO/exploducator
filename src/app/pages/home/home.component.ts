import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { RevealComponent } from '../../shared/components/reveal/reveal.component';

interface Pillar {
  n: string;
  tag: string;
  title: string;
  body: string;
  to: string;
  span: string;
}

interface Stat {
  v: string;
  l: string;
}

interface Level {
  l: string;
  t: string;
}

interface Podcast {
  series: string;
  title: string;
  ep: string;
  time: string;
}

interface Report {
  title: string;
  kind: string;
  year: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, RevealComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  readonly pillars: Pillar[] = [
    { n: '01', tag: 'Advisory', title: 'Institutional strategy', body: 'Market entry, recruitment and partnership design for ambitious universities.', to: '/advisory', span: 'lg:col-span-3' },
    { n: '02', tag: 'Academy', title: 'A five-level ladder', body: 'Globally recognised certifications for the modern education professional.', to: '/academy', span: 'lg:col-span-3' },
    { n: '03', tag: 'Media', title: 'Conversations that matter', body: 'Six original podcast series. Leaders, students, policymakers.', to: '/podcast', span: 'lg:col-span-2' },
    { n: '04', tag: 'Research', title: 'Evidence first', body: 'Annual reports and indices used by governments and industry.', to: '/research', span: 'lg:col-span-2' },
    { n: '05', tag: 'Summits', title: 'Where the field meets', body: 'Flagship summits and regional forums across the world.', to: '/events', span: 'lg:col-span-2' },
    { n: '06', tag: 'Foundation', title: 'Access for all', body: 'Scholarships and impact programmes that open doors.', to: '/about', span: 'lg:col-span-6' }
  ];

  readonly stats: Stat[] = [
    { v: '25+', l: 'Countries' },
    { v: '500+', l: 'Partners' },
    { v: '12k', l: 'Graduates' },
    { v: '6', l: 'Pillars' }
  ];

  readonly levels: Level[] = [
    { l: 'L1', t: 'Education Counselor' },
    { l: 'L2', t: 'Recruitment Professional' },
    { l: 'L3', t: 'Student Success Advisor' },
    { l: 'L4', t: 'Partnership Specialist' },
    { l: 'L5', t: 'Global Education Leader' }
  ];

  readonly podcasts: Podcast[] = [
    { series: 'Leadership in Education', title: 'The future of transnational strategy', ep: 'EP 42', time: '38 min' },
    { series: 'Women in Education', title: 'Re-imagining counselor networks', ep: 'EP 18', time: '44 min' },
    { series: 'Policy Conversations', title: "South Asia's mobility decade", ep: 'EP 09', time: '29 min' }
  ];

  readonly reports: Report[] = [
    { title: 'Annual Global Education Report', kind: 'Flagship', year: '26' },
    { title: 'India Mobility Report', kind: 'Regional', year: '26' },
    { title: 'Future Skills Index', kind: 'Index', year: '26' },
    { title: 'Counselor Benchmark Study', kind: 'Industry', year: '25' },
    { title: 'South Asia Market Outlook', kind: 'Regional', year: '26' }
  ];

  readonly partners: string[] = [
    'Universitas Global',
    'British Higher Council',
    'Asia Edu Forum',
    'North America HE',
    'EuroMobility',
    'Gulf Education Alliance'
  ];

  readonly marqueeWords: string[] = [
    'Advisory', 'Academy', 'Media', 'Research', 'Summits', 'Foundation', 'Explore', 'Educate', 'Eclipse',
    'Advisory', 'Academy', 'Media', 'Research', 'Summits', 'Foundation', 'Explore', 'Educate', 'Eclipse'
  ];
}
