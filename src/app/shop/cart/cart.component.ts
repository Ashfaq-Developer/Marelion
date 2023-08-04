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

  public increaseQuanity(product: Product) {

  }

  public get TotalAmount() {
    let totalAmount = 0;
    this.cartProducts.forEach((product: Product) => {
      totalAmount = totalAmount + product.retailPrice;
    })
    return totalAmount;
  }

  public get getGrandTotal() {
    let totalAmount = 0;
    this.cartProducts.forEach((product: Product) => {
      totalAmount = totalAmount + product.retailPrice;
    });
    totalAmount = totalAmount + this.shippingFee;
    return totalAmount;
  }

}
