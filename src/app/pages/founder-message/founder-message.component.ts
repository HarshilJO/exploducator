import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PageHeroComponent } from '../../shared/components/page-hero/page-hero.component';
import { RevealComponent } from '../../shared/components/reveal/reveal.component';

@Component({
  selector: 'app-founder-message',
  standalone: true,
  imports: [CommonModule, PageHeroComponent, RevealComponent],
  templateUrl: './founder-message.component.html',
  styleUrl: './founder-message.component.scss'
})
export class FounderMessageComponent {}
