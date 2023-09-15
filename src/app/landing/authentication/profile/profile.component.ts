import { Component } from '@angular/core';
import { AbstractBaseComponent } from 'src/app/core/class/abstract.base.component';
import { LocalStorageService } from '../local-storage.service';
import { Router } from '@angular/router';
import { ApplicationDataService } from 'src/app/core/service/application-data.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Vendor } from 'src/app/shared/Vendor';
import { VendorService } from 'src/app/shared/services/vendor.service';
import { ApplicationEventService } from 'src/app/shared/services/applcation-event.service';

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
    protected applicationEventService: ApplicationEventService
  ) {
    super(vendorServce, router, applicationEventService);
  }

  ngOnInit() {
    this.getCurrentProfile();
  }

  public logout() {
    this.localstorageService.clearItem('credentials');
    location.href = '/';
  }

  public async getCurrentProfile() {
    if(this.currentOrder == null) {
      this.loadOrder();
    }
    const response = await this.vendorServce.getCustomerWithAddressAsync(this.currentOrder.customer.id);
    this.profile = response.data[0];
    console.log(this.profile);

    this.initForm();
  }

  private initForm() {
    this.profileForm = this.formBuilder.group({
      customerId: [this.profile.id, []],
      firstName: [this.profile.firstName, [Validators.required]],
      lastName: [this.profile.lastName, [Validators.required]],
      email: [this.profile.email, [Validators.required]],
      mobile: [this.profile.mobile, []]
    });
    this.ready = true;
  }

  public saveChanges() {
    try {
      this.httpProcessStart();
      this.vendorService.saveCustomerAddressesAsync(this.profileForm.value.customerId, this.profileForm.value).then((response) => {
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
