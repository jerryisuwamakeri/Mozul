import { Component } from '@angular/core';
import { NavbarComponent } from '../../components/navbar/navbar';
import { ServicesComponent } from '../../components/services/services';
import { FooterComponent } from '../../components/footer/footer';

@Component({
  selector: 'app-services-page',
  imports: [NavbarComponent, ServicesComponent, FooterComponent],
  template: `
    <app-navbar></app-navbar>
    <main class="page-main">
      <div class="page-hero">
        <div class="container">
          <span class="section-label">What We Do</span>
          <h1 class="page-title">Our Six <span>Service Lines</span></h1>
        </div>
      </div>
      <app-services></app-services>
    </main>
    <app-footer></app-footer>
  `,
})
export class ServicesPageComponent {}
