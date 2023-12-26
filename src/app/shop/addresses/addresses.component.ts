import { Component } from '@angular/core';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { Address } from 'src/app/shared/models/customer-addresses.model';
import { AlertService } from 'src/app/shared/services/alert.service';
import { ApplicationDataService } from 'src/app/core/service/application-data.service';
import { Vendor } from 'src/app/shared/Vendor';
import { VendorService } from 'src/app/shared/services/vendor.service';
import { ApplicationEventService } from 'src/app/shared/services/applcation-event.service';
import { AuthenticationService } from 'src/app/landing/authentication/authentication.service';
import { Router } from '@angular/router';
import { Response } from "src/app/shared/models/response";
import { SharedService } from 'src/app/shared/shared.service';
import { ShopService } from '../shop.service';
import { CreateUpdateAddressComponent } from '../create-update-address/create-update-address.component';
import { Profile } from 'src/app/shared/models/user.modal';

@Component({
  selector: 'app-addresses',
  templateUrl: './addresses.component.html',
  styleUrls: ['./addresses.component.css']
})
export class AddressesComponent extends Vendor{
  public modalRef: NgbModalRef;
  public customer: any;
  public customerAddress: Address[] = [];
  public profile: Profile = null;

  constructor(
    protected override vendorService: VendorService,
    protected override router: Router,
    protected override eventService: ApplicationEventService,
    protected override sharedService: SharedService,
    protected override alertService: AlertService,
    protected override authenticationService: AuthenticationService,
    protected modalService: NgbModal,
    protected shopService: ShopService,
    protected applicationDataService: ApplicationDataService
  ){
    super(vendorService,router,eventService,sharedService,alertService,authenticationService);
  }

  ngOnInit() {
    this.getCustomerDetails();
  }



  public CreateUpdateAddress(address: Address = null) {
    this.modalRef = this.modalService.open(CreateUpdateAddressComponent, {
      backdrop: 'static',
      keyboard: false,
      size: 'lg',
    });
    const component = this.modalRef.componentInstance;
    component.setData(address, this.profile.customerDetails.id);
    component.emitData.subscribe((event: any) => {
      switch(event.name) {
        case 'close':
          this.modalRef.close();
          break;
        case 'address-update':
          this.modalRef.close();
          this.getAddress();
          break;
      }
    })
  }

  public async getAddress() {
    try {
      this.customerAddress = [];
      this.loadingStart();
      this.profile = await this.applicationDataService.getUser();
      const response: Address[] = await this.shopService.getCustomerAddressAsync(this.profile.customerDetails.id);
      this.customerAddress = response;
      this.loadingFinished();
    } catch (error) {
      this.loadingFinished();
      this.alertService.errorMessage("Error", error);
    }
  }

  private async getCustomerDetails() {
    try {
      let userId = (await this.applicationDataService.getUser()).id;
      const response: Response = await this.shopService.getCustomerAsync(userId);
      this.customer = response.data[0];
      this.getAddress();
    } catch (error) {

    }
  }
  public goBack() {
    history.back();
  }

  get getFilterAddresses(){
    return this.customerAddress.filter(address => !address.isDefaultAddress)
  }

  get getDefaultAddresses(){
    return this.customerAddress.filter(address => address.isDefaultAddress)
  }
}
