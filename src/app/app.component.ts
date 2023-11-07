import { Component } from '@angular/core';
import { AbstractBaseComponent } from './core/class/abstract.base.component';
import { ApplicationDataService } from './core/service/application-data.service';
import { AuthenticationService } from './landing/authentication/authentication.service';
import { SharedService } from './shared/shared.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent extends AbstractBaseComponent{

  constructor (
    private applicationDataService: ApplicationDataService,
    private authneticationService: AuthenticationService,
    private shartedService: SharedService
    ) {
    super();
  }
  title = 'marelion';

  ngOnInit() {
    if(this.authneticationService.isAuthenticated()) {
      this.shartedService.getWishlist();
    }
  }

  private async getApplicationData() {
    if(this.authneticationService.isAuthenticated()) {
      await this.applicationDataService.fetchAppDataAsync();
    }
  }
}
