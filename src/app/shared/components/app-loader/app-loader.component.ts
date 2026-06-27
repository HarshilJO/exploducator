import { Component, OnInit, Inject, PLATFORM_ID, signal } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { SpinningLogoComponent } from '../spinning-logo/spinning-logo.component';

@Component({
  selector: 'app-loader',
  standalone: true,
  imports: [CommonModule, SpinningLogoComponent],
  templateUrl: './app-loader.component.html',
  styleUrl: './app-loader.component.scss'
})
export class AppLoaderComponent implements OnInit {
  loading = signal<boolean>(true);
  hidden = signal<boolean>(false);

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      setTimeout(() => {
        this.loading.set(false);
        setTimeout(() => {
          this.hidden.set(true);
        }, 700); // match CSS fade transition
      }, 1400);
    } else {
      this.loading.set(false);
      this.hidden.set(true);
    }
  }
}
