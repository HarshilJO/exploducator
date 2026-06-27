import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SiteHeaderComponent } from './shared/components/site-header/site-header.component';
import { SiteFooterComponent } from './shared/components/site-footer/site-footer.component';
import { AppLoaderComponent } from './shared/components/app-loader/app-loader.component';
import { ThemeCustomizerComponent } from './shared/components/theme-customizer/theme-customizer.component';
import { ThemeService } from './shared/services/theme.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, SiteHeaderComponent, SiteFooterComponent, AppLoaderComponent, ThemeCustomizerComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'exploducator-angular';
  constructor(private themeService: ThemeService) {}
}
