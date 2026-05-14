import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { ServicesPageComponent } from './pages/services-page/services-page';
import { LegacyPageComponent } from './pages/legacy-page/legacy-page';
import { ProductsPageComponent } from './pages/products-page/products-page';
import { AboutPageComponent } from './pages/about-page/about-page';
import { ContactPageComponent } from './pages/contact-page/contact-page';
import { PricingPageComponent } from './pages/pricing-page/pricing-page';
import { BlogPageComponent } from './pages/blog-page/blog-page';
import { BlogPostPageComponent } from './pages/blog-post-page/blog-post-page';
import { AdminBlogComponent } from './pages/admin-blog/admin-blog';
import { AdminLoginComponent } from './pages/admin-login/admin-login';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'services', component: ServicesPageComponent },
  { path: 'legacy-branding', component: LegacyPageComponent },
  { path: 'products', component: ProductsPageComponent },
  { path: 'about', component: AboutPageComponent },
  { path: 'contact', component: ContactPageComponent },
  { path: 'pricing', component: PricingPageComponent },
  { path: 'blog', component: BlogPageComponent },
  { path: 'blog/:slug', component: BlogPostPageComponent },
  { path: 'admin/login', component: AdminLoginComponent },
  { path: 'admin/blog', component: AdminBlogComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: '' },
];
