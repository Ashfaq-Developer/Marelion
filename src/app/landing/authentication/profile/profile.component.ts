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
import { Gender } from 'src/app/shared/models/authentication.model';
import { SocialAuthService } from '../social-auth.service';
import { Profile } from 'src/app/shared/models/user.modal';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent extends Vendor {
  public profile: Profile = null;
  public profileForm: FormGroup;
  public isChangesUpdated: boolean = false;
  public genderEnum = Gender;
  public passwordForm: FormGroup;
  public readyPasswordForm: boolean = false;
  public httpProcessPassword: boolean = false;
  public passwordFieldState: any = {
    visibleField1: false,
    visibleField2: false,
    visibleField3: false,
  };
  public readonly Field1 = 'visibleField1';
  public readonly Field2 = 'visibleField2';
  public readonly Field3 = 'visibleField3';

  constructor (
    private localstorageService: LocalStorageService,
    private applicationDataService: ApplicationDataService,
    private formBuilder: FormBuilder,
    protected override router: Router,
    protected vendorServce: VendorService,
    protected override sharedService: SharedService,
    protected applicationEventService: ApplicationEventService,
    protected override alertService: AlertService,
    protected authenticationSercvice: AuthenticationService,
    private SocialAuthService: SocialAuthService
  ) {
    super(vendorServce, router, applicationEventService, sharedService, alertService, authenticationSercvice);
  }

  ngOnInit() {
    this.getCurrentProfile();
    this.initPasswordForm()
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
      FirstName: [this.profile.customerDetails.firstName, [Validators.required]],
      LastName: [this.profile.customerDetails.lastName, [Validators.required]],
      Email: [this.profile.customerDetails.email, [Validators.required]],
      Mobile: [this.profile.customerDetails.mobile, [Validators.required]],
      Birthday: [this.profile.customerDetails.birthday ? this.profile.customerDetails.birthday.split('T')[0]: '', []],
      genderId: [this.profile.customerDetails.genderId, []],

    });
    this.ready = true;
  }

  public initPasswordForm() {
    this.passwordForm = this.formBuilder.group({
      currentPassword: ['', [Validators.required]],
      newPassword: ['', [Validators.required]],
      confirmPassword: ['', [Validators.required]]
    });
    this.readyPasswordForm = true
  }

  public async updatePassword() {
    if (!this.passwordForm.valid) {
      return;
    }
    try {
      this.httpProcessPassword = true;
      const response = await this.SocialAuthService.updatePasswordAsync(this.passwordForm.value);
      this.alertService.sucessMessage('', 'Password Updated Successfully!');
      this.httpProcessPassword = false;
    } catch (error) {
      this.httpProcessPassword = false;
      if (error?.error?.errors != null && error.error.errors.length) {
        this.alertService.errorMessage('', error.error.errors[0]?.message);
      }
    }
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


  public getIcon(key: string) {
    if (this.passwordFieldState.hasOwnProperty(key) && !!this.passwordFieldState[key]) {
      return 'fa fa-eye-slash';
    } else {
      return 'fa fa-eye';
    }
  }

  public showPassword(key: any) {
    this.passwordFieldState[key] = !this.passwordFieldState[key];
  }

  public getInputType(key: string) {
    if (this.passwordFieldState.hasOwnProperty(key) && !!this.passwordFieldState[key]) {
      return 'text';
    } else {
      return 'password';
    }
  }

  public goBack() {
    history.back();
  }





}
