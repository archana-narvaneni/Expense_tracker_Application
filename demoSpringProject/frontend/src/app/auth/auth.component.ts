import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './auth.component.html'
})
export class AuthComponent {

  isLogin = true;
  message = '';
  user = { username: '', password: '' };

  constructor(private auth: AuthService, private router: Router) {}

  toggle() {
    this.isLogin = !this.isLogin;
    this.message = '';
  }

  submit() {
    if (this.isLogin) {
      this.auth.login(this.user).subscribe(ok =>
        ok ? this.router.navigate(['/items']) : this.message = 'Invalid login'
      );
    } else {
      this.auth.register(this.user).subscribe(() => {
        this.isLogin = true;
        this.message = 'Registered successfully';
      });
    }
  }
}
