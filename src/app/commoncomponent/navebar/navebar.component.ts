import { Component, OnInit } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { NavbarService } from '../../services/navbar.service';
import { LoginService } from '../../services/login.service';

@Component({
  selector: 'app-navebar',
  templateUrl: './navebar.component.html',
  styleUrls: ['./navebar.component.css']
})
export class NavebarComponent implements OnInit {
  menuItems: any[] = [];
  currentRoute = 'Dashboard';
  searchQuery = '';
  userName = 'Admin User';
  userRole = 'Lead Architect';

  constructor(
    private navbarService: NavbarService,
    private loginService: LoginService,
    private router: Router
  ) { }

  ngOnInit() {
    this.menuItems = this.navbarService.getMenuItems();
    const user = this.loginService.getCurrentUser();
    this.userName = user.name;
    this.userRole = user.role;

    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      this.updateTitleFromUrl(event.urlAfterRedirects || event.url);
    });

    this.updateTitleFromUrl(this.router.url);
  }

  updateTitleFromUrl(url: string) {
    const cleanUrl = url.split('?')[0];
    const found = this.menuItems.find(item => item.route === cleanUrl);
    if (found) {
      this.currentRoute = found.name;
    } else if (cleanUrl.includes('violation-details') || (cleanUrl.startsWith('/violations/') && cleanUrl !== '/violations')) {
      this.currentRoute = 'Violation Details';
    } else if (cleanUrl.includes('violations')) {
      this.currentRoute = 'Violations';
    }
  }

  navigate(route: string, name: string) {
    this.currentRoute = name;
    this.router.navigate([route]);
  }

  logout() {
    this.loginService.logout();
    this.router.navigate(['/login']);
  }
}
