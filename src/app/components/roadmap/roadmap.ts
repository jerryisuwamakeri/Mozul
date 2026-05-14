import { Component } from '@angular/core';
import { LucideAngularModule, Check, Network, Megaphone, RefreshCw, Handshake } from 'lucide-angular';

@Component({
  selector: 'app-roadmap',
  imports: [LucideAngularModule],
  templateUrl: './roadmap.html',
  styleUrl: './roadmap.scss',
})
export class RoadmapComponent {
  readonly Check = Check;
  readonly Network = Network;
  readonly Megaphone = Megaphone;
  readonly RefreshCw = RefreshCw;
  readonly Handshake = Handshake;

  phases = [
    {
      phase: 'Phase 1',
      name: 'Foundation',
      year: '2026',
      revenue: '₦18M+',
      clients: '8–12',
      color: '#C9A03C',
      points: [
        'Establish core client base across Abuja',
        'Launch full digital product catalogue',
        'Activate Legacy Branding with 2–3 pilot CEO engagements',
        'Build brand awareness through owned content marketing',
        'Achieve operational profitability by Q3 2026',
      ],
    },
    {
      phase: 'Phase 2',
      name: 'Growth',
      year: '2027',
      revenue: '₦45M+',
      clients: '20–25',
      color: '#D4AE4C',
      points: [
        'Scale to 20–25 active retainer clients',
        'Expand into Lagos, Port Harcourt and Enugu',
        'Hire 3–4 additional team members',
        'Launch paid membership/community programme',
        'Product revenue reaching 25–30% of total',
      ],
    },
    {
      phase: 'Phase 3',
      name: 'Scale',
      year: '2028+',
      revenue: '₦90M+',
      clients: '40+',
      color: '#A07A20',
      points: [
        'Pan-African expansion: Ghana and Kenya',
        'Launch Mozul Academy standalone platform',
        'Explore white-label service partnerships',
        '₦15M+ from digital products alone',
        'Joint ventures with pan-African media networks',
      ],
    },
  ];

  pillars = [
    {
      icon: null as any,
      title: 'Referral Network',
      desc: 'Structured partnerships with accountants, lawyers, HR firms, and financial advisers who serve the same client base.',
    },
    {
      icon: null as any,
      title: 'Content-Led Acquisition',
      desc: "Mozul Africa's own LinkedIn, Instagram, and email newsletter as the primary organic client acquisition channel.",
    },
    {
      icon: null as any,
      title: 'Product Flywheel',
      desc: 'Digital products serve as a low-cost, high-trust entry point. Product buyers become service clients.',
    },
    {
      icon: null as any,
      title: 'Strategic Partnerships',
      desc: 'Partner with coworking spaces, chambers of commerce, and corporate HR departments for pre-qualified leads.',
    },
  ];

  readonly pillarIcons = [Network, Megaphone, RefreshCw, Handshake];
}
