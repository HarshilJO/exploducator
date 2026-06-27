import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'about',
    loadComponent: () => import('./pages/about/about.component').then(m => m.AboutComponent)
  },
  {
    path: 'advisory',
    loadComponent: () => import('./pages/advisory/advisory.component').then(m => m.AdvisoryComponent)
  },
  {
    path: 'academy',
    loadComponent: () => import('./pages/academy/academy.component').then(m => m.AcademyComponent)
  },
  {
    path: 'research',
    loadComponent: () => import('./pages/research/research.component').then(m => m.ResearchComponent)
  },
  {
    path: 'podcast',
    loadComponent: () => import('./pages/podcast/podcast.component').then(m => m.PodcastComponent)
  },
  {
    path: 'events',
    loadComponent: () => import('./pages/events/events.component').then(m => m.EventsComponent)
  },
  {
    path: 'founder-message',
    loadComponent: () => import('./pages/founder-message/founder-message.component').then(m => m.FounderMessageComponent)
  },
  {
    path: 'certifications',
    loadComponent: () => import('./pages/certifications/certifications.component').then(m => m.CertificationsComponent)
  },
  {
    path: 'careers',
    loadComponent: () => import('./pages/careers/careers.component').then(m => m.CareersComponent)
  },
  {
    path: 'contact',
    loadComponent: () => import('./pages/contact/contact.component').then(m => m.ContactComponent)
  },
  {
    path: 'services',
    loadComponent: () => import('./pages/services/services.component').then(m => m.ServicesComponent)
  },
  {
    path: 'newsroom',
    loadComponent: () => import('./pages/newsroom/newsroom.component').then(m => m.NewsroomComponent)
  },
  {
    path: 'partnerships',
    loadComponent: () => import('./pages/partnerships/partnerships.component').then(m => m.PartnershipsComponent)
  },
  {
    path: 'blog',
    loadComponent: () => import('./pages/blog/blog.component').then(m => m.BlogComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
