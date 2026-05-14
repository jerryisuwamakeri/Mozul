import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, ArrowRight, ArrowUp, MapPin, Instagram, Linkedin, Facebook, Twitter } from 'lucide-angular';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, LucideAngularModule],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class FooterComponent {
  readonly ArrowRight = ArrowRight;
  readonly ArrowUp = ArrowUp;
  readonly MapPin = MapPin;
  readonly Instagram = Instagram;
  readonly Linkedin = Linkedin;
  readonly Facebook = Facebook;
  readonly Twitter = Twitter;

  year = new Date().getFullYear();

  scrollTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
