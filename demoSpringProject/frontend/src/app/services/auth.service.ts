import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class AuthService {

  private base = 'http://localhost:8080/api/auth';

  constructor(private http: HttpClient) {}

  register(user: any) {
    return this.http.post(this.base + '/register', user);
  }

  login(user: any) {
    return this.http.post<boolean>(this.base + '/login', user);
  }
}
