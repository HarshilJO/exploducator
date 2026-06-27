import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-spinning-logo',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './spinning-logo.component.html',
  styleUrl: './spinning-logo.component.scss'
})
export class SpinningLogoComponent {
  @Input() size: number = 36;
  @Input() strokeColor: string = 'var(--color-forest)';
  readonly clipId = 'topHalf-' + Math.random().toString(36).substring(2, 9);
}
