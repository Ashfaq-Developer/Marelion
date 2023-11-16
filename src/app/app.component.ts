import { Component } from '@angular/core';
import { AbstractBaseComponent } from './core/class/abstract.base.component';
import { ApplicationDataService } from './core/service/application-data.service';
import { AuthenticationService } from './landing/authentication/authentication.service';
import { SharedService } from './shared/shared.service';
import { SocialAuthService } from './landing/authentication/social-auth.service';
import { ApplicationEventService } from './shared/services/applcation-event.service';
import { GenericEvent } from './shared/models/generic-event.model';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent extends AbstractBaseComponent{
  public megaLoading = false;

  constructor (
    private applicationDataService: ApplicationDataService,
    private authneticationService: AuthenticationService,
    private socailAuthService: SocialAuthService,
    private applicationEvent: ApplicationEventService
    ) {
    super();
  }
  title = 'marelion';

  ngOnInit() {
    this.applicationEvent.genericEvent.subscribe(this.handleEvent.bind(this));
    this.socailAuthService.initGoogleAuthPrompt();
  }

  private async getApplicationData() {
    if(this.authneticationService.isAuthenticated()) {
      await this.applicationDataService.fetchAppDataAsync();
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
