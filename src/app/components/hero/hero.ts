import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LucideAngularModule, ArrowRight, ChevronDown } from 'lucide-angular';

@Component({
  selector: 'app-hero',
  imports: [LucideAngularModule, RouterLink],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class HeroComponent implements OnInit {
  readonly ArrowRight = ArrowRight;
  readonly ChevronDown = ChevronDown;

  words = ['Visibility.', 'Engagement.', 'Growth.', 'Legacy.'];
  currentWord = signal('Visibility.');
  private idx = 0;

  tickerItems = [
    'Digital Marketing Strategy',
    'Social Media Management',
    'Paid Advertising',
    'Content Creation',
    'Brand Identity',
    'Email Marketing',
    'Legacy Branding',
    'Knowledge Products',
  ];

  ngOnInit() {
    setInterval(() => {
      this.idx = (this.idx + 1) % this.words.length;
      this.currentWord.set(this.words[this.idx]);
    }, 2600);
  }

  scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }
}
