import { Component } from '@angular/core';
import { NavbarComponent } from '../../components/navbar/navbar';
import { ProductsComponent } from '../../components/products/products';
import { FooterComponent } from '../../components/footer/footer';

@Component({
  selector: 'app-products-page',
  imports: [NavbarComponent, ProductsComponent, FooterComponent],
  template: `
    <app-navbar></app-navbar>
    <main class="page-main">
      <div class="page-hero">
        <div class="container">
          <span class="section-label">Knowledge Products</span>
          <h1 class="page-title">Courses, Templates <span>&amp; Guides</span></h1>
        </div>
      </div>
      <app-products></app-products>
    </main>
    <app-footer></app-footer>
  `,
})
export class ProductsPageComponent {}
