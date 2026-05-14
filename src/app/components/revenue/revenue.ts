import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-revenue',
  imports: [RouterLink],
  templateUrl: './revenue.html',
  styleUrl: './revenue.scss',
})
export class RevenueComponent {
  services = [
    { name: 'Social Media Management',    model: 'Monthly Retainer',             range: '₦150,000 – ₦350,000/mo',     recurring: 'Yes' },
    { name: 'Digital Marketing Strategy', model: 'Project + Optional Retainer',  range: '₦300,000 – ₦700,000',         recurring: 'Optional' },
    { name: 'Paid Advertising (Meta/Google)', model: 'Monthly Management Fee',   range: '₦200,000 – ₦500,000/mo',     recurring: 'Yes' },
    { name: 'Brand Identity & Design',    model: 'Project-Based',                range: '₦400,000 – ₦1,500,000',       recurring: 'No' },
    { name: 'Content Creation & Strategy',model: 'Retainer or Project',          range: '₦180,000 – ₦400,000/mo',     recurring: 'Optional' },
    { name: 'Email Marketing',            model: 'Retainer or Project',          range: '₦150,000 – ₦300,000/mo',     recurring: 'Optional' },
    { name: 'Legacy Branding (CEO Programme)', model: 'Premium Package (6–12 months)', range: '₦2,000,000 – ₦5,000,000', recurring: 'Yes (monthly)' },
  ];

  products = [
    { category: 'Online Courses (3 titles)',        range: '₦20,000 – ₦35,000 per unit', margin: '~85–92%' },
    { category: 'Pitch Book Templates (3 titles)',  range: '₦12,000 – ₦20,000 per unit', margin: '~90–95%' },
    { category: 'Guides & E-Books (3 titles)',      range: '₦8,000 – ₦12,000 per unit',  margin: '~92–96%' },
  ];
}
