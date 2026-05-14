import { Component } from '@angular/core';
import { LucideAngularModule, MapPin, Compass, Crown, Wallet, CheckSquare, Star } from 'lucide-angular';

@Component({
  selector: 'app-advantages',
  imports: [LucideAngularModule],
  templateUrl: './advantages.html',
  styleUrl: './advantages.scss',
})
export class AdvantagesComponent {
  readonly advIcons = [MapPin, Compass, Crown, Wallet, CheckSquare, Star];

  advantages = [
    { num: '01', title: 'Built for Nigeria, Not Adapted for It', desc: 'Our strategies, creative, and targeting are native to the Nigerian market. We understand consumer behaviour, cultural nuance, and local business context — because we live and work here.' },
    { num: '02', title: 'Strategy-First Philosophy', desc: 'We never start with tactics. Every engagement begins with your business goals, audience, and competitive landscape. Every result is traceable back to a clear objective.' },
    { num: '03', title: 'Category-of-One Legacy Branding', desc: 'No other agency in Nigeria has a dedicated, structured Legacy Branding offering for senior executives. An entirely uncontested category in a high-value segment.' },
    { num: '04', title: 'Dual Revenue Resilience', desc: 'Our knowledge product catalogue makes us financially resilient and self-sustaining. Product revenue buffers against client churn and improves overall margin.' },
    { num: '05', title: 'Accountability & Transparent Reporting', desc: 'Every engagement includes KPIs set at the outset and regular performance reports in plain English. We are accountable to outcomes — not activity metrics.' },
    { num: '06', title: 'Premium Quality at Accessible Price Points', desc: 'We bring the strategic rigour and creative quality of a major agency to growing Nigerian SMEs — at price points that reflect the realities of our market.' },
  ];
}
