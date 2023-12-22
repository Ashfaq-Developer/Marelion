import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AbstractBaseComponent } from 'src/app/core/class/abstract.base.component';
import { ApplicationDataService } from 'src/app/core/service/application-data.service';
import { ApplicationEvent } from 'src/app/core/service/application-event.service';
import { AuthenticationService } from 'src/app/landing/authentication/authentication.service';
import { LocalStorageService } from 'src/app/landing/authentication/local-storage.service';
import { PostageEnum, Vendor } from 'src/app/shared/Vendor';
import { GenericEvent } from 'src/app/shared/models/generic-event.model';
import { Product } from 'src/app/shared/models/vendor.model';
import { AlertService } from 'src/app/shared/services/alert.service';
import { ApplicationEventService } from 'src/app/shared/services/applcation-event.service';
import { VendorService } from 'src/app/shared/services/vendor.service';
import { SharedService } from 'src/app/shared/shared.service';
declare const $: any;

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent extends Vendor {

  public cartProducts: Product[] = [];
  public shippingFee: number = 0;
  public total: number = 0;
  public grandTotal: number = 0;
  public tax: number = 0;
  public customerHasAddress = null;


  constructor(
    private localStorageServce: LocalStorageService,
    private applicationEvent: ApplicationEvent,
    protected override authenticationService: AuthenticationService,
    protected override router: Router,
    protected vendorServce: VendorService,
    protected applicationEventService: ApplicationEventService,
    protected override sharedService: SharedService,
    protected override alertService: AlertService,
    private applicationDataService: ApplicationDataService
  ) {
    super(vendorServce, router, applicationEventService, sharedService, alertService, authenticationService);
  }

  ngOnInit() {
    this.applicationEvent.onGenericEvent.subscribe(this.eventHandler.bind(this));
    this.getProfileAddress();
    setTimeout(() => {
      this.getShipingCost();
    }, 1000)
  }



  private eventHandler(event: GenericEvent) {
    switch (event.name) {
      case 'product-added-to-cart':
        this.getShipingCost();
        break;

      default:
        break;
    }
  }

  public async increaseQuanity(product_: Product, event: any) {
    await this.updateProductQuantity(product_.id, true, event);
    this.getShipingCost();
  }

  public async decreaseQuanity(product_: Product, event: any) {
    await this.updateProductQuantity(product_.id, false, event);
    this.getShipingCost();
  }

  public onChangeQuanity(product_: Product, event: any) {
    let value = event.target.value;
    if(value) {
      this.cartProducts.map((product: Product) => {
        if(product.id == product_.id) {
          if(value && value > 1) {
            product.quantity = Number(value);
          } else {
            event.target.value = 1;
            product.quantity = 1;
          }
        }
        return product;
      });
    }
    this.localStorageServce.setItem('cart', JSON.stringify(this.cartProducts));
    this.getShipingCost();
  }

  private getShipingCost() {
    if(this.productsCount() > 0) {
      this.calculateShippingCost(PostageEnum.DELIVERY_TO_YOUR_DOOR);
    }
  }

  public removeProduct(product_: Product) {
    this.cartProducts = this.cartProducts.filter((product: Product) => {
      if(product.id != product_.id) {
        return product;
      }
    });
    this.localStorageServce.setItem('cart', JSON.stringify(this.cartProducts));
    this.getShipingCost();
  }

  public goToCheckout() {
    if(!this.authenticationService.isAuthenticated()) {
      this.router.navigate(['/auth'], {queryParams: {message: 'Please log in to proceed to checkout.', type: 'alert'}});
    } else {
      this.router.navigate(['/shop/checkout']);
    }
  }

  private async getProfileAddress() {
    let user = await this.applicationDataService.getUser();
    this.customerHasAddress = user.customerDetails.addresses.length > 0;
  }

  public goBack() {
    history.back();
  }

}
