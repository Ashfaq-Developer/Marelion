import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthenticationService } from 'src/app/authentication/authentication.service';

@Injectable()
export class LoggedInGuard {
  constructor(
    private router: Router,
    private authenticationService: AuthenticationService
  ) {}

  canActivate(): boolean {
    if (!this.authenticationService.isAuthenticated()) {
      return true;
    }
    this.router.navigate(['/dashboard'], {
      replaceUrl: true,
    });
    return false;
  }
}
