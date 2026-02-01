import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable()
export class AuthGuard implements CanActivate {

  constructor(private router: Router) {}

  canActivate(): boolean {
    if (localStorage.getItem('loggedIn') === 'true') {
      return true;
    }
    this.router.navigate(['']);
    return false;
  }
}
