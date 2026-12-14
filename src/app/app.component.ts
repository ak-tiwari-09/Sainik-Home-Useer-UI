import { Component } from '@angular/core';
import { ThemeService } from './core/theme.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'SainikWelfare_User';

  constructor(private themeService: ThemeService) {
    this.themeService.initTheme();
  }
}
