import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RevealComponent } from '../reveal/reveal.component';

@Component({
  selector: 'app-page-hero',
  standalone: true,
  imports: [CommonModule, RevealComponent],
  templateUrl: './page-hero.component.html',
  styleUrl: './page-hero.component.scss'
})
export class PageHeroComponent {
  @Input() eyebrow = '';
  @Input() title = '';
  @Input() description = '';
}
