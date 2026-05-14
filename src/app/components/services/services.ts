import { Component } from '@angular/core';
import { LucideAngularModule, BarChart2, Share2, TrendingUp, PenLine, Palette, Mail } from 'lucide-angular';

@Component({
  selector: 'app-services',
  imports: [LucideAngularModule],
  templateUrl: './services.html',
  styleUrl: './services.scss',
})
export class ServicesComponent {
  readonly icons = [BarChart2, Share2, TrendingUp, PenLine, Palette, Mail];

  services = [
    {
      number: '01',
      title: 'Digital Marketing Strategy',
      desc: 'Custom strategies built from the ground up — market research, audience mapping, and measurable 90-day roadmaps aligned to your business goals.',
      tags: ['Market Research', 'KPI Framework', 'Audience Mapping'],
    },
    {
      number: '02',
      title: 'Social Media Management',
      desc: 'End-to-end management across Instagram, Facebook, LinkedIn, X and TikTok. Strategy, content, community management, and monthly performance reports.',
      tags: ['Content Calendars', 'Community Mgmt', 'Performance Reports'],
    },
    {
      number: '03',
      title: 'Paid Advertising — Meta & Google',
      desc: 'Full-service paid campaigns on Facebook, Instagram, and Google. Creative development, audience targeting, A/B testing, and real ROAS reporting.',
      tags: ['Meta Ads', 'Google Ads', 'ROAS Reporting'],
    },
    {
      number: '04',
      title: 'Content Creation & Editorial',
      desc: 'Written content, video scripts, graphic briefs, and full editorial planning — positioning your brand as a credible, trusted voice in your industry.',
      tags: ['Copywriting', 'Video Scripts', 'Editorial Planning'],
    },
    {
      number: '05',
      title: 'Brand Identity & Visual Design',
      desc: 'Logos, brand guidelines, visual identity systems, and messaging architecture. Brand systems that create immediate recognisability across every touchpoint.',
      tags: ['Logo Design', 'Brand Guidelines', 'Visual Systems'],
    },
    {
      number: '06',
      title: 'Email Marketing & Automation',
      desc: 'List-building, campaign design, automation sequences, and segmentation. One of the highest-ROI channels available to Nigerian businesses.',
      tags: ['Email Campaigns', 'Automation', 'List Building'],
    },
  ];
}
