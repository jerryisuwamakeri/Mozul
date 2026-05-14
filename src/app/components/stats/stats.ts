import { Component } from '@angular/core';

@Component({
  selector: 'app-stats',
  imports: [],
  templateUrl: './stats.html',
  styleUrl: './stats.scss',
})
export class StatsComponent {
  stats = [
    { value: '10+', label: 'Brands Served', note: 'Across 3 industries in Nigeria' },
    { value: '3×', label: 'Avg. Engagement Growth', note: 'Across all managed accounts', featured: true },
    { value: '$1.1Bn+', label: "Nigeria's Digital Ad Market", note: 'Growing at 12% year-on-year' },
  ];
}
