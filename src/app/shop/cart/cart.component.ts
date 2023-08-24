import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AbstractBaseComponent } from 'src/app/core/class/abstract.base.component';
import { ApplicationEvent } from 'src/app/core/service/application-event.service';
import { AuthenticationService } from 'src/app/landing/authentication/authentication.service';
import { LocalStorageService } from 'src/app/landing/authentication/local-storage.service';
import { GenericEvent } from 'src/app/shared/models/generic-event.model';
import { Product } from 'src/app/shared/models/product.model';
declare const $: any;

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent extends AbstractBaseComponent {

  public cartProducts: Product[] = [];
  public shippingFee: number = 0;
  public total: number = 0;
  public grandTotal: number = 0;
  public tax: number = 0;


  constructor(
    private localStorageServce: LocalStorageService,
    private applicationEvent: ApplicationEvent,
    private authenticationService: AuthenticationService,
    private router: Router
  ) {
    super();
  }

  ngOnInit() {
    this.applicationEvent.onGenericEvent.subscribe(this.eventHandler.bind(this));
    this.getCart();
    this.calculation();
  }

  private getCart() {
    let cartStorage = this.localStorageServce.getItem('cart');
    if(cartStorage) {
      this.cartProducts = JSON.parse(cartStorage);
    } else {
      this.cartProducts = [];
    }
  }

  private eventHandler(event: GenericEvent) {
    switch (event.name) {
      case 'product-added-to-cart':
        this.getCart();
        this.calculation();
        break;

      default:
        break;
    }
  }

  public increaseQuanity(product_: Product) {
    this.cartProducts.map((product: Product) => {
      if(product.id == product_.id) {
        product.quantity = product.quantity + 1;
      }
    });
    this.localStorageServce.setItem('cart', JSON.stringify(this.cartProducts));
    this.calculation();
  }

  public decreaseQuanity(product_: Product) {
    this.cartProducts.map((product: Product) => {
      if(product.id == product_.id) {
        if(!(product.quantity <= 1)) {
          product.quantity = product.quantity - 1;
        }
      }
    });
    this.localStorageServce.setItem('cart', JSON.stringify(this.cartProducts));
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
    this.cartProducts.forEach((product: Product) => {
      this.total = this.total + (product.retailPrice * product.quantity);
    });
    this.tax = (this.taxPercentage / 100) * this.total;
    this.grandTotal = this.total + this.shippingFee + this.tax;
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

}
