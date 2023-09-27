import { Component } from '@angular/core';
import { AbstractBaseComponent } from 'src/app/core/class/abstract.base.component';
import { LocalStorageService } from '../local-storage.service';
import { Router } from '@angular/router';
import { ApplicationDataService } from 'src/app/core/service/application-data.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Vendor } from 'src/app/shared/Vendor';
import { VendorService } from 'src/app/shared/services/vendor.service';
import { ApplicationEventService } from 'src/app/shared/services/applcation-event.service';
import { SharedService } from 'src/app/shared/shared.service';
import { AlertService } from 'src/app/shared/services/alert.service';
import { AuthenticationService } from '../authentication.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent extends Vendor {
  public profile: any = null;
  public profileForm: FormGroup;
  public isChangesUpdated: boolean = false;

  constructor (
    private localstorageService: LocalStorageService,
    private applicationDataService: ApplicationDataService,
    private formBuilder: FormBuilder,
    protected override router: Router,
    protected vendorServce: VendorService,
    protected override sharedService: SharedService,
    protected applicationEventService: ApplicationEventService,
    protected override alertService: AlertService,
    protected authenticationSercvice: AuthenticationService
  ) {
    super(vendorServce, router, applicationEventService, sharedService, alertService, authenticationSercvice);
  }

  ngOnInit() {
    this.getCurrentProfile();
  }

  public logout() {
    this.localstorageService.clearItem('credentials');
    location.href = '/';
  }

  public async getCurrentProfile() {
    this.profile = await this.applicationDataService.getUser();
    this.initForm();
  }

  private initForm() {
    this.profileForm = this.formBuilder.group({
      id: [this.profile.id, []],
      FirstName: [this.profile.firstName, [Validators.required]],
      LastName: [this.profile.lastName, [Validators.required]],
      // Email: [this.profile.email, [Validators.required]],
      Mobile: [this.profile.mobile, []],
    });
    this.ready = true;
  }

  public saveChanges() {
    try {
      this.httpProcessStart();
      this.sharedService.asyncUpdateProfile(this.profileForm.value).then((response) => {
        this.isChangesUpdated = true;
        this.httpProcessEnd();
      }, (error) => {
        this.httpProcessEnd();
      });
    } catch (error) {
      this.httpProcessEnd();
    }
  }



}
