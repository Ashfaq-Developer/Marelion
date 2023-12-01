import { Component } from '@angular/core';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { Product } from 'src/app/shared/models/product.model';
import { CreateUpdateAddressComponent } from '../create-update-address/create-update-address.component';
import { Vendor } from 'src/app/shared/Vendor';
import { Router } from '@angular/router';
import { VendorService } from 'src/app/shared/services/vendor.service';
import { ApplicationEventService } from 'src/app/shared/services/applcation-event.service';
import { CustomerAddress } from 'src/app/shared/models/vendor.model';
import { SharedService } from 'src/app/shared/shared.service';
import { AlertService } from 'src/app/shared/services/alert.service';
import { AuthenticationService } from 'src/app/landing/authentication/authentication.service';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent extends Vendor {
  public viewMode = 'jcc';
  public cartProducts: Product[] = [];
  public totalAmount: number = 0;
  public modalRef: NgbModalRef;
  public customer;
  public addressList: CustomerAddress[];
  public defaultAddress: CustomerAddress = null;



  constructor(
    private modalService: NgbModal,
    protected override router: Router,
    protected vendorServce: VendorService,
    protected applicationEventService: ApplicationEventService,
    protected override sharedService: SharedService,
    protected override alertService: AlertService,
    protected authenticationSercvice: AuthenticationService
  ) {
    super(vendorServce, router, applicationEventService, sharedService, alertService, authenticationSercvice);

  }

  ngOnInit() {
    this.getCustomerWithAddress();
  }

  public showAddressModal(address: CustomerAddress = null) {
    this.modalRef = this.modalService.open(CreateUpdateAddressComponent, {
      // backdrop: 'static'
      size: 'lg'
    });
    this.modalRef.componentInstance.setData(address, this.currentOrder.customer.id);
    this.modalRef.componentInstance.emitData.subscribe((event: any) => {
      switch (event.name) {
        case 'close':
          this.modalRef.close();
          break;
        case 'changes-save':
          this.modalRef.close();
          this.getCustomerWithAddress();
          break;
      }
    })
  }

  public async getCustomerWithAddress() {
    try {
      this.loadingStart();
      if (this.currentOrder == null) {
        this.loadOrder();
      }
      const response = await this.vendorService.getCustomerWithAddressAsync(this.currentOrder.customer.id);
      this.customer = response.data[0];
      this.addressList = this.customer.addresses;
      if (this.addressList != null) {
        this.defaultAddress = this.addressList.find(address => address.isDefaultAddress == true);
      }
      this.loadingFinished();
    } catch (error) {
      this.loadingFinished();
    }
  }

  selectedAddress(address) {
    this.defaultAddress = address;
  }

  public async payForOrder(paymentType: string) {
    try {
      const response = await this.vendorServce.proceedOrderToCheckoutAsync(this.currentOrder.id, paymentType);
      console.log('response', response);
      if(response?.link != null){
        window.location.href = response.link;
      }
    } catch (error) {

    }
  }
}
