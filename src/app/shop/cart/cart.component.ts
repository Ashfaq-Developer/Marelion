import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AbstractBaseComponent } from 'src/app/core/class/abstract.base.component';
import { ApplicationEvent } from 'src/app/core/service/application-event.service';
import { AuthenticationService } from 'src/app/landing/authentication/authentication.service';
import { LocalStorageService } from 'src/app/landing/authentication/local-storage.service';
import { Vendor } from 'src/app/shared/Vendor';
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


  constructor(
    private localStorageServce: LocalStorageService,
    private applicationEvent: ApplicationEvent,
    protected override authenticationService: AuthenticationService,
    protected override router: Router,
    protected vendorServce: VendorService,
    protected applicationEventService: ApplicationEventService,
    protected override sharedService: SharedService,
    protected override alertService: AlertService
  ) {
    super(vendorServce, router, applicationEventService, sharedService, alertService, authenticationService);
  }

  ngOnInit() {
    this.applicationEvent.onGenericEvent.subscribe(this.eventHandler.bind(this));
    this.calculation();
  }



  private eventHandler(event: GenericEvent) {
    switch (event.name) {
      case 'product-added-to-cart':
        this.calculation();
        break;

      default:
        break;
    }
  }

  public async increaseQuanity(product_: Product, event: any) {
    await this.updateProductQuantity(product_.id, true, event);
    this.calculation();
  }

  public async decreaseQuanity(product_: Product, event: any) {
    await this.updateProductQuantity(product_.id, false, event);
    this.calculation();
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
    this.calculation();
  }

  private calculation() {
    this.total = 0;

  }

  public removeProduct(product_: Product) {
    this.cartProducts = this.cartProducts.filter((product: Product) => {
      if(product.id != product_.id) {
        return product;
      }
    });
    this.localStorageServce.setItem('cart', JSON.stringify(this.cartProducts));
    this.calculation();
  }

  public goToCheckout() {
    if(!this.authenticationService.isAuthenticated()) {
      this.router.navigate(['/auth'], {queryParams: {message: 'Please log in to proceed to checkout.', type: 'alert'}});
    } else {
      this.router.navigate(['/shop/checkout']);
    }
  }
  public goBack() {
    history.back();
  }

}
