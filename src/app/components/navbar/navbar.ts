import { Component, HostListener, signal, computed } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { LucideAngularModule, Sun, Moon } from 'lucide-angular';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, LucideAngularModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class NavbarComponent {
  readonly Sun = Sun;
  readonly Moon = Moon;

  scrolled = signal(false);
  menuOpen = signal(false);

  isDark = computed(() => this.themeService.theme() === 'dark');

  constructor(private themeService: ThemeService) {}

  @HostListener('window:scroll')
  onScroll() {
    this.scrolled.set(window.scrollY > 60);
  }

  toggleMenu() {
    this.menuOpen.update(v => {
      document.body.style.overflow = !v ? 'hidden' : '';
      return !v;
    });
  }

  closeMenu() {
    this.menuOpen.set(false);
    document.body.style.overflow = '';
  }

  toggleTheme() {
    this.themeService.toggle();
  }
}
