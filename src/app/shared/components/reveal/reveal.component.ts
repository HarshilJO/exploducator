import { Component, ElementRef, Input, OnInit, OnDestroy, Inject, PLATFORM_ID, signal } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

export type RevealVariant = 'fade' | 'up' | 'down' | 'left' | 'right' | 'scale';

@Component({
  selector: 'app-reveal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reveal.component.html',
  styleUrl: './reveal.component.scss',
  host: {
    '[attr.data-reveal]': 'variant',
    '[style.transitionDelay]': 'delay + "ms"'
  }
})
export class RevealComponent implements OnInit, OnDestroy {
  @Input() variant: RevealVariant = 'up';
  @Input() delay: number = 0;
  @Input() once: boolean = true;

  isVisible = signal<boolean>(false);
  private observer?: IntersectionObserver;

  constructor(
    private el: ElementRef,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit(): void {
    if (isPlatformBrowser(this.platformId)) {
      this.setupObserver();
    } else {
      this.isVisible.set(true);
    }
  }

  private setupObserver(): void {
    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.isVisible.set(true);
            if (this.once && this.observer) {
              this.observer.disconnect();
            }
          } else if (!this.once) {
            this.isVisible.set(false);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
      }
    );

    this.observer.observe(this.el.nativeElement);
  }

  ngOnDestroy(): void {
    if (this.observer) {
      this.observer.disconnect();
    }
  }
}
