import { Component } from '@angular/core';
import { AbstractBaseComponent } from 'src/app/core/class/abstract.base.component';
import { ApplicationEvent } from 'src/app/core/service/application-event.service';
import { LocalStorageService } from 'src/app/landing/authentication/local-storage.service';
import { GenericEvent } from 'src/app/shared/models/generic-event.model';
import { Product } from 'src/app/shared/models/product.model';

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


  constructor(
    private localStorageServce: LocalStorageService,
    private applicationEvent: ApplicationEvent
  ) {
    super();
  }

  ngOnInit() {
    this.applicationEvent.onGenericEvent.subscribe(this.eventHandler.bind(this));
    this.getCart();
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
        break;

      default:
        break;
    }
  }

  public increaseQuanity(product_: Product) {
    console.log('====================================');
    console.log("i am calling");
    console.log('====================================');
    this.cartProducts.map((product: Product) => {
      if(product.id == product_.id) {
        product.quantity = product.quantity + 1;
      }
    });
    this.localStorageServce.setItem('cart', JSON.stringify(this.cartProducts));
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
  }

  public onChangeQuanity(product_: Product, event: any) {
    let value = event.target.value;
    if(value && value < 1) {
      this.cartProducts.map((product: Product) => {
        if(product.id == product_.id) {
          if(!(product.quantity <= 1)) {
            if(value && value < 1) {
              product.quantity = value;
            } else {
              product.quantity = 1;
            }
          }
        }
      });
    }
    this.localStorageServce.setItem('cart', JSON.stringify(this.cartProducts));
  }

  public get TotalAmount() {
    let totalAmount = 0;
    this.cartProducts.forEach((product: Product) => {
      totalAmount = totalAmount + (product.retailPrice * product.quantity);
    });
    return totalAmount;
  }

  public get getGrandTotal() {
    let totalAmount = 0;
    this.cartProducts.forEach((product: Product) => {
      totalAmount = totalAmount + (product.retailPrice * product.quantity);
    });
    totalAmount = totalAmount + this.shippingFee;
    return totalAmount;
  }

  public removeProduct(product_: Product) {
    this.cartProducts = this.cartProducts.filter((product: Product) => {
      if(product.id != product_.id) {
        return product;
      }
    });
    this.localStorageServce.setItem('cart', JSON.stringify(this.cartProducts));
  }

}
