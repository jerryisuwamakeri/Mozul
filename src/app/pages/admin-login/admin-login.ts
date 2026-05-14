import { Component, signal, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { LucideAngularModule, Eye, EyeOff, Lock, ArrowRight } from 'lucide-angular';

@Component({
  selector: 'app-admin-login',
  imports: [FormsModule, RouterLink, LucideAngularModule],
  templateUrl: './admin-login.html',
  styleUrl: './admin-login.scss',
})
export class AdminLoginComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  readonly Eye = Eye;
  readonly EyeOff = EyeOff;
  readonly Lock = Lock;
  readonly ArrowRight = ArrowRight;

  password = '';
  showPassword = signal(false);
  loading = signal(false);
  error = signal('');

  submit() {
    if (!this.password.trim() || this.loading()) return;
    this.loading.set(true);
    this.error.set('');

    this.auth.login(this.password).subscribe({
      next: (res) => {
        this.auth.setToken(res.token);
        this.router.navigate(['/admin/blog']);
      },
      error: () => {
        this.error.set('Incorrect password. Please try again.');
        this.loading.set(false);
      },
    });
  }
}
