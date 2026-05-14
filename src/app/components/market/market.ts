import { Component } from '@angular/core';

@Component({
  selector: 'app-market',
  imports: [],
  templateUrl: './market.html',
  styleUrl: './market.scss',
})
export class MarketComponent {
  indicators = [
    { metric: 'Nigeria Population', value: '220M+', note: 'Africa\'s largest market' },
    { metric: 'Active Internet Users', value: '122M+', note: 'Growing at 12% YoY' },
    { metric: 'Digital Ad Spend (2025E)', value: '$1.1Bn+', note: 'Surpassed $1 billion' },
    { metric: 'Registered SMEs', value: '40M+', note: 'Core addressable market' },
    { metric: 'Meta Ads Growth', value: '+35% YoY', note: 'Nigerian businesses investing in paid social' },
    { metric: 'LinkedIn Usage (NG)', value: '+28% YoY', note: 'Executive & B2B audience growing fast' },
  ];

  trends = [
    'Instagram, LinkedIn, and TikTok usage surging among Nigeria\'s 18–45 age bracket',
    'Corporate executives increasingly prioritising personal brand and post-retirement positioning',
    'Demand for quality digital content far outpacing supply from qualified Nigerian agencies',
    'Knowledge products emerging as a significant revenue source for Nigerian creators',
    'Rise of Nigerian-owned SMEs seeking to compete with international brands online',
    'B2B brands waking up to LinkedIn as a primary lead generation channel',
  ];
}
