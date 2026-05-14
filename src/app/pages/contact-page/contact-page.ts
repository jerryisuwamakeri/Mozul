import { Component } from '@angular/core';
import { NavbarComponent } from '../../components/navbar/navbar';
import { ContactComponent } from '../../components/contact/contact';
import { FooterComponent } from '../../components/footer/footer';

@Component({
  selector: 'app-contact-page',
  imports: [NavbarComponent, ContactComponent, FooterComponent],
  template: `
    <app-navbar></app-navbar>
    <main class="page-main">
      <div class="page-hero">
        <div class="container">
          <span class="section-label">Get In Touch</span>
          <h1 class="page-title">Start a <span>Conversation</span></h1>
        </div>
      </div>
      <app-contact></app-contact>
    </main>
    <app-footer></app-footer>
  `,
})
export class ContactPageComponent {}
