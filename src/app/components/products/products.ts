import { Component } from '@angular/core';
import { LucideAngularModule, GraduationCap, Presentation, BookMarked } from 'lucide-angular';

@Component({
  selector: 'app-products',
  imports: [LucideAngularModule],
  templateUrl: './products.html',
  styleUrl: './products.scss',
})
export class ProductsComponent {
  readonly categoryIcons = [GraduationCap, Presentation, BookMarked];

  categories = [
    {
      type: 'Online Courses',
      margin: '85–92% margin',
      items: [
        { title: 'Meta Ads for Nigerian SMEs', price: '₦20,000 – ₦35,000', desc: 'Run profitable Facebook & Instagram campaigns from scratch — built entirely around the Nigerian market.' },
        { title: 'Build Your Personal Brand Online', price: '₦20,000 – ₦35,000', desc: 'Step-by-step personal branding for professionals and executives seeking thought leadership.' },
        { title: 'Content Strategy for Business Growth', price: '₦20,000 – ₦35,000', desc: 'Build and execute a content strategy that consistently attracts ideal clients and grows your audience.' },
      ],
    },
    {
      type: 'Pitch Templates',
      margin: '90–95% margin',
      items: [
        { title: 'The Brand Proposal Template', price: '₦12,000 – ₦20,000', desc: 'Professional pitch deck for agencies and marketing consultants. Immediately usable with minimal customisation.' },
        { title: 'Investor Pitch Deck Template', price: '₦12,000 – ₦20,000', desc: 'Polished, investor-ready deck for Nigerian startups seeking seed or Series A funding.' },
        { title: 'Sponsorship Proposal Template', price: '₦12,000 – ₦20,000', desc: 'Compelling sponsorship deck for events, media brands, nonprofits, and content creators.' },
      ],
    },
    {
      type: 'Guides & E-Books',
      margin: '92–96% margin',
      items: [
        { title: 'Personal Branding Starter Guide', price: '₦8,000 – ₦12,000', desc: 'Build a personal brand from scratch. LinkedIn optimisation, content creation, and attracting professional opportunities.' },
        { title: 'The Nigerian SME Marketing Playbook', price: '₦8,000 – ₦12,000', desc: 'Digital marketing essentials for Nigerian small businesses with realistic budget guidance.' },
        { title: 'CEO Legacy: Plan Your Brand Before You Retire', price: '₦8,000 – ₦12,000', desc: 'E-book for Nigerian C-suite leaders navigating career transition and post-retirement positioning.' },
      ],
    },
  ];
}
