import { Component } from '@angular/core';
import { LucideAngularModule, ArrowRight, CheckCircle2 } from 'lucide-angular';

@Component({
  selector: 'app-legacy',
  imports: [LucideAngularModule],
  templateUrl: './legacy.html',
  styleUrl: './legacy.scss',
})
export class LegacyComponent {
  readonly ArrowRight = ArrowRight;
  readonly CheckCircle2 = CheckCircle2;

  deliverables = [
    { title: 'Personal Brand Strategy Document', desc: 'A comprehensive document defining who you are beyond your title, your areas of authority, target audience, and positioning in the post-retirement landscape.' },
    { title: 'LinkedIn Profile Transformation', desc: 'Complete overhaul of your LinkedIn presence — headline, about section, featured content, visual design — plus a 6-month content activation plan.' },
    { title: 'Thought Leadership Content', desc: '3–6 ghostwritten, professionally published articles under your name, establishing your credibility and expertise in your chosen domain.' },
    { title: 'Speaker & Media Kit', desc: 'Professional speaker biography, one-page profile, credential summary, and media kit suitable for keynote enquiries, board roles, and advisory positions.' },
    { title: 'Post-Retirement Roadmap', desc: 'A structured 12-month plan covering consulting, mentoring, publishing, speaking, or board membership — tailored to your individual legacy objectives.' },
    { title: 'Monthly Coaching Sessions', desc: 'Ongoing monthly sessions to review brand performance, refine positioning, plan upcoming content, and keep momentum building as your platform grows.' },
  ];

  scrollTo(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }
}
