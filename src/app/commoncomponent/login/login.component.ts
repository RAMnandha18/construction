import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { LoginService } from '../../services/login.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email = '';
  password = '';
  rememberMe = false;

  constructor(private loginService: LoginService, private router: Router) {}

  onLogin() {
    if (this.email && this.password) {
      this.loginService.login(this.email);
      this.router.navigate(['/dashboard']);
    }
  }
}
