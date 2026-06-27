import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PageHeroComponent } from '../../shared/components/page-hero/page-hero.component';
import { RevealComponent } from '../../shared/components/reveal/reveal.component';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, PageHeroComponent, RevealComponent],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss'
})
export class ContactComponent {
  readonly contactEmail = environment.contactEmail;
  readonly intents: string[] = [
    'Book Consultation',
    'Become Certified',
    'Partner With Us',
    'Press / Media',
    'Other'
  ];

  intent = this.intents[0];
  sent = false;

  formData = {
    name: '',
    org: '',
    email: '',
    country: '',
    message: ''
  };

  selectIntent(i: string): void {
    this.intent = i;
  }

  onSubmit(): void {
    this.sent = true;
  }
}
