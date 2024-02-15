import { ChangeDetectorRef, Component } from '@angular/core';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { CreateUpdateAddressComponent } from '../create-update-address/create-update-address.component';
import { PostageEnum, Vendor } from 'src/app/shared/Vendor';
import { Router } from '@angular/router';
import { VendorService } from 'src/app/shared/services/vendor.service';
import { ApplicationEventService } from 'src/app/shared/services/applcation-event.service';
import { CustomerAddress, Product } from 'src/app/shared/models/vendor.model';
import { SharedService } from 'src/app/shared/shared.service';
import { AlertService } from 'src/app/shared/services/alert.service';
import { AuthenticationService } from 'src/app/landing/authentication/authentication.service';
import { ApplicationDataService } from 'src/app/core/service/application-data.service';
import { Profile } from 'src/app/shared/models/user.modal';
import { LocalStorageService } from 'src/app/landing/authentication/local-storage.service';
import { PaymentTypeEnum } from 'src/app/shared/models/payment-type.enum';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent extends Vendor {
  public viewMode = '';
  public cartProducts: Product[] = [];
  public totalAmount: number = 0;
  public modalRef: NgbModalRef;
  public profile: Profile = null;
  public addressList: CustomerAddress[];
  public defaultAddress: CustomerAddress = null;
  public postages: any[] = [];
  public postageEnum = PostageEnum;
  private readonly VENDOR_ORDER: string = "VENDOR_ORDER";
  public isSelctPostage = false;
  public paymentType = PaymentTypeEnum;
  public checkoutLoadTrack:any = {};
  public selectedPostage = null;

  constructor(
    private modalService: NgbModal,
    protected override router: Router,
    protected vendorServce: VendorService,
    protected applicationEventService: ApplicationEventService,
    protected override sharedService: SharedService,
    protected override alertService: AlertService,
    protected authenticationSercvice: AuthenticationService,
    private applicationData: ApplicationDataService,
    private cdr: ChangeDetectorRef,
    private localStorageService: LocalStorageService
  ) {
    super(vendorServce, router, applicationEventService, sharedService, alertService, authenticationSercvice);

  }

  ngOnInit() {
    this.checkSelecyPaymentType();
    this.getCart();
    this.getCustomerWithAddress();
    this.getRecentOrderWishlistProducts();
  }

  public showAddressModal(address: CustomerAddress = null) {
    this.modalRef = this.modalService.open(CreateUpdateAddressComponent, {
      backdrop: 'static',
      size: 'lg',
      keyboard: false
    });
    this.modalRef.componentInstance.setData(address, this.profile.customerDetails.id);
    this.modalRef.componentInstance.emitData.subscribe((event: any) => {
      switch (event.name) {
        case 'close':
          this.modalRef.close();
          break;
        case 'address-update':
          this.modalRef.close();
          this.getCustomerWithAddress();
          break;
      }
    })
  }

  public async getCustomerWithAddress() {
    try {
      this.loadingStart();
      this.profile = await this.applicationData.getUser();
      const response = await this.vendorService.getCustomerWithAddressAsync(this.profile.customerDetails.id);
      this.addressList = response.data[0].addresses;
      this.loadingFinished();
      this.cdr.checkNoChanges();
    } catch (error) {
      this.loadingFinished();
    }
  }

  selectedAddress(address) {
    this.defaultAddress = address;
    this.getPostage(this.defaultAddress.country);
  }

  public async payForOrder(paymentType: string) {
    try {
      if(this.defaultAddress == null) {
        this.alertService.warningMessage("Address Required!", "Please select your shipping address.");
        return ;
      }
      if(this.defaultAddress.mobile == null || this.defaultAddress.mobile == '') {
        this.alertService.warningMessage("Mobile Required!", "Please add your mobile details in selected shipping address.");
        return ;
      }
      if(!this.isSelctPostage) {
        this.alertService.warningMessage("Shipping Method Required!", "Please select your shipping method.");
        return ;
      }
      this.httpProcessStart();
      const response = await this.vendorServce.proceedOrderToCheckoutAsync(this.currentOrder.id, paymentType);
      if(this.viewMode != 'cod') {
        if(response?.link != null){
          window.location.href = response.link;
        }
      } else {
        this.clearOrder();
        this.alertService.sucessMessage("Order Placed!", `Your order ${this.currentOrder.uuid} has completed`);
        this.router.navigate(['/shop/my-orders']);
      }
      this.httpProcessEnd();
    } catch (error) {
      this.httpProcessEnd();
    }
  }

  private clearOrder() {
    this.localStorageService.clearItem(this.VENDOR_ORDER);
    this.eventService.fireGenericEvent({ name: 'payment-success-reset-order' });
  }

  private async getCart() {
    this.loadingStart();
    this.cartProducts = await this.getOrderProducts();
    if(this.cartProducts.length == 0) {
      this.alertService.warningMessage("Cart is Empty", null, null);
      this.router.navigate(['/home']);
    }
    this.loadingFinished();
  }

  public async changePostage(postage: any) {
    if(this.checkoutLoadTrack?.['potsage-change'] == true) {
      return;
    }
    this.checkoutLoadTrack['potsage-change'] = true;
    await this.calculateShippingCost(postage.id);
    this.loadOrder();
    this.isSelctPostage = true;
    this.selectedPostage = postage;
    this.checkoutLoadTrack['potsage-change'] = false;
  }

  private async getPostage(countryCode: string) {
    try {
      this.secondLoadingStart();
      const response: any = await this.vendorServce.recalculateOrderPostage(countryCode, 'any');
      this.postages = response.postages;
      this.secondLoadingFinished();
    } catch (error) {

    }
  }

  public async addToCart(e: any) {
    const product = e.product;
    const event = e.event;
    if(!this.isItemInCart(product.id)) {
      await this.addProductToOrder(product.id, event, true);
    } else {
      await this.updateProductQuantity(product.id, true, event);
    }
    this.alertService.sucessMessage('', 'Product added to cart.');
    this.applicationEventService.fireGenericEvent({name: 'product-added-to-cart'});
  }

  public async changeOrderPaymentType(paymentTypeId: PaymentTypeEnum, viewMode: string) {
    if(this.checkoutLoadTrack?.['paymentType'] == true) {
      return;
    }
    this.checkoutLoadTrack['paymentType'] = true;
    if(this.currentOrder == null) {
      this.loadOrder();
    }
    const response = await this.vendorService.getChangePaymentTypeAsync(this.currentOrder.id, paymentTypeId);
    if(response?.data?.order) {
      this.currentOrder = response.data.order;
      this.vendorService.saveCurrentOrder(this .currentOrder);
      this.viewMode = viewMode;
    }
    this.checkoutLoadTrack['paymentType'] = false;
  }

  public checkSelecyPaymentType() {
    if(this.currentOrder == null) {
      this.loadOrder();
    }
    switch(this.currentOrder?.paymentType) {
      case PaymentTypeEnum.CASH:
        this.viewMode = 'jcc';
        break;
      case PaymentTypeEnum.COD:
        this.viewMode = 'cod';
        break;
    }
  }

}
