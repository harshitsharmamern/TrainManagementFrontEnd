import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';

export interface User {
  id?: number;
  username?: string;
  role?: string;
  name?: string;
  email?: string;
  mobile?: string;
  address?: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private api = 'http://localhost:8080'; // backend base - proxy or full URL (http://localhost:8080) if not proxied

  constructor(private http: HttpClient, private router: Router) {}


  register(user: User): Observable<User> {
    return this.http.post<User>(`${this.api}/users/create`, user);
  }
  
  login(username: string, password: string, role: string): Observable<User> {
    // http://localhost:8080/users/loginuser
    return this.http.post<User>(`${this.api}/users/loginuser`, { email : username, password, role })
  }

  EditUser(user: User): Observable<User> {
    //http://localhost:8080/users/editUser
    const userobj = {
       email : user.email,
       name : user.name,
           phoneNumber: user.mobile ? Number(user.mobile) : null, // 👈 convert string → number
       address : user.address}
    return this.http.put<User>(`${this.api}/users/editUser`,userobj);
  }

  logout() {
    sessionStorage.clear();
    this.router.navigate(['/']);
  }

  getUser(): User | null {
    const raw = sessionStorage.getItem('user');
    return raw ? JSON.parse(raw) : null;
  }

  isLoggedIn(): boolean {
    return !!sessionStorage.getItem('loggedIn');
  }

  getRole(): string | null {
    const u = this.getUser();
    return u?.role ?? null;
  }
}