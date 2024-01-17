import { Component } from '@angular/core';
import { AbstractBaseComponent } from './core/class/abstract.base.component';
import { ApplicationDataService } from './core/service/application-data.service';
import { AuthenticationService } from './landing/authentication/authentication.service';
import { SharedService } from './shared/shared.service';
import { SocialAuthService } from './landing/authentication/social-auth.service';
import { ApplicationEventService } from './shared/services/applcation-event.service';
import { GenericEvent } from './shared/models/generic-event.model';
import { VendorService } from './shared/services/vendor.service';
import { OrderResponse } from './shared/models/vendor.model';
import { AlertService } from './shared/services/alert.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent extends AbstractBaseComponent{
  public megaLoading = false;
  public isShowGoogleLogin = false;

  constructor (
    private applicationDataService: ApplicationDataService,
    private authneticationService: AuthenticationService,
    private socailAuthService: SocialAuthService,
    private applicationEvent: ApplicationEventService,
    private vendorService: VendorService,
    private sharedService: SharedService,
    private alertService: AlertService
    ) {
    super();
  }
  title = 'marelion';

  ngOnInit() {
    this.applicationEvent.genericEvent.subscribe(this.handleEvent.bind(this));
    this.getApplicationData();
    this.socailAuthService.initGoogleAuthPrompt();
  }

  private async getApplicationData() {
    try {
      this.loadingStart();
      await this.applicationDataService.fetchAppDataAsync();
      if(this.authneticationService.isAuthenticated()) {
        let profile = await this.applicationDataService.getUser();
        const orderResponse: OrderResponse = await this.vendorService.getCustomerPendingOrder(profile?.customerDetails?.id || null);
        if(orderResponse.data.order != null) {
          this.vendorService.saveCurrentOrder(orderResponse.data.order);
        }
        await this.sharedService.getWishlist();
        this.isShowGoogleLogin = true;
      }
      this.loadingFinished();
    } catch (error) {
      console.log('====================================');
      console.log(error);
      console.log('====================================');
      this.alertService.errorMessage("Server Error", JSON.stringify(error));
      this.loadingFinished();
    }
  }

  private handleEvent(event: GenericEvent) {
    switch(event.name) {
      case 'mega-loading-start':
        this.megaLoading = true;
        break;
      case 'mega-loading-end':
        this.megaLoading = false;
        break;
    }
  }
}
