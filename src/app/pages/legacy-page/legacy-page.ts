import { Component } from '@angular/core';
import { NavbarComponent } from '../../components/navbar/navbar';
import { LegacyComponent } from '../../components/legacy/legacy';
import { FooterComponent } from '../../components/footer/footer';

@Component({
  selector: 'app-legacy-page',
  imports: [NavbarComponent, LegacyComponent, FooterComponent],
  template: `
    <app-navbar></app-navbar>
    <main class="page-main">
      <div class="page-hero">
        <div class="container">
          <span class="section-label">Premium Programme</span>
          <h1 class="page-title">Legacy <span>Branding</span></h1>
        </div>
      </div>
      <app-legacy></app-legacy>
    </main>
    <app-footer></app-footer>
  `,
})
export class LegacyPageComponent {}
