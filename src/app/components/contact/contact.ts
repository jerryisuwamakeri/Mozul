import { Component, signal, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { LucideAngularModule, Mail, Phone, MapPin, ArrowRight, CheckCircle, Instagram, Linkedin, Facebook, Twitter } from 'lucide-angular';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-contact',
  imports: [FormsModule, LucideAngularModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class ContactComponent {
  private http = inject(HttpClient);

  readonly Mail = Mail;
  readonly Phone = Phone;
  readonly MapPin = MapPin;
  readonly ArrowRight = ArrowRight;
  readonly CheckCircle = CheckCircle;
  readonly Instagram = Instagram;
  readonly Linkedin = Linkedin;
  readonly Facebook = Facebook;
  readonly Twitter = Twitter;

  form = {
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  };

  submitted = signal(false);

  services = [
    'Digital Marketing Strategy',
    'Social Media Management',
    'Paid Advertising (Meta / Google)',
    'Content Creation & Editorial',
    'Brand Identity & Visual Design',
    'Email Marketing & Automation',
    'Legacy Branding Programme',
    'Knowledge Products',
  ];

  onSubmit() {
    if (this.form.name && this.form.email && this.form.message) {
      this.http.post(`${environment.apiUrl}/contact`, this.form).subscribe({
        next: () => this.submitted.set(true),
        error: () => this.submitted.set(true),
      });
    }
  }

  reset() {
    this.form = { name: '', email: '', phone: '', service: '', message: '' };
    this.submitted.set(false);
  }
}
