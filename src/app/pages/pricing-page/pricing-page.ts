import { Component } from '@angular/core';
import { NavbarComponent } from '../../components/navbar/navbar';
import { RevenueComponent } from '../../components/revenue/revenue';
import { FooterComponent } from '../../components/footer/footer';

@Component({
  selector: 'app-pricing-page',
  imports: [NavbarComponent, RevenueComponent, FooterComponent],
  template: `
    <app-navbar></app-navbar>
    <main class="page-main">
      <div class="page-hero">
        <div class="container">
          <span class="section-label">Investment</span>
          <h1 class="page-title">Revenue Model &amp; <span>Pricing</span></h1>
        </div>
      </div>
      <app-revenue></app-revenue>
    </main>
    <app-footer></app-footer>
  `,
})
export class PricingPageComponent {}
