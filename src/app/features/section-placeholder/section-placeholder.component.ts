import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-section-placeholder',
  template: `
    <div class="section-page">
      <div class="section-card">
        <h1>{{ title }}</h1>
        <p class="subtitle">{{ subtitle }}</p>
        <p class="description">{{ description }}</p>
        <a routerLink="/dashboard" class="back-btn">&larr; Back to Dashboard</a>
      </div>
    </div>
  `,
  styles: [`
    .section-page {
      padding: 26px;
      max-width: 1380px;
      margin: 0 auto;
    }
    .section-card {
      background: #ffffff;
      border: 1px solid #e6edf6;
      border-radius: 14px;
      padding: 28px;
      box-shadow: 0 4px 16px rgba(15, 23, 42, 0.04);
    }
    h1 {
      margin: 0;
      font-size: 24px;
      font-weight: 700;
      color: #0f172a;
    }
    .subtitle {
      margin: 6px 0 14px;
      font-size: 14px;
      color: #475569;
    }
    .description {
      margin: 0 0 20px;
      font-size: 13.5px;
      color: #64748b;
    }
    .back-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 10px 18px;
      border-radius: 9px;
      background: linear-gradient(90deg, #1b78f8 0%, #0e60dc 100%);
      color: #ffffff;
      font-size: 13.5px;
      font-weight: 600;
    }
  `]
})
export class SectionPlaceholderComponent implements OnInit {
  title = '';
  subtitle = '';
  description = '';

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.data.subscribe((data) => {
      this.title = data['title'] || 'Page';
      this.subtitle = data['subtitle'] || '';
      this.description = data['description'] || '';
    });
  }
}
