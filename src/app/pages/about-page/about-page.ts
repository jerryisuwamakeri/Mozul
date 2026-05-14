import { Component } from '@angular/core';
import { NavbarComponent } from '../../components/navbar/navbar';
import { MarketComponent } from '../../components/market/market';
import { AdvantagesComponent } from '../../components/advantages/advantages';
import { RoadmapComponent } from '../../components/roadmap/roadmap';
import { FooterComponent } from '../../components/footer/footer';

@Component({
  selector: 'app-about-page',
  imports: [NavbarComponent, MarketComponent, AdvantagesComponent, RoadmapComponent, FooterComponent],
  template: `
    <app-navbar></app-navbar>
    <main class="page-main">
      <div class="page-hero">
        <div class="container">
          <span class="section-label">Our Story</span>
          <h1 class="page-title">About <span>Mozul Africa</span></h1>
        </div>
      </div>
      <app-market></app-market>
      <app-advantages></app-advantages>
      <app-roadmap></app-roadmap>
    </main>
    <app-footer></app-footer>
  `,
})
export class AboutPageComponent {}
