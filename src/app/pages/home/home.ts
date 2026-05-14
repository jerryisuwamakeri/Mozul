import { Component } from '@angular/core';
import { NavbarComponent } from '../../components/navbar/navbar';
import { HeroComponent } from '../../components/hero/hero';
import { StatsComponent } from '../../components/stats/stats';
import { ServicesComponent } from '../../components/services/services';
import { LegacyComponent } from '../../components/legacy/legacy';
import { FooterComponent } from '../../components/footer/footer';

@Component({
  selector: 'app-home',
  imports: [
    NavbarComponent,
    HeroComponent,
    StatsComponent,
    ServicesComponent,
    LegacyComponent,
    FooterComponent,
  ],
  template: `
    <app-navbar></app-navbar>
    <main>
      <app-hero></app-hero>
      <app-stats></app-stats>
      <app-services></app-services>
      <app-legacy></app-legacy>
    </main>
    <app-footer></app-footer>
  `,
  styles: [`main { display: block; }`]
})
export class HomeComponent {}
