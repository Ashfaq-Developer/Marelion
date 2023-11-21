import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from '../../models/product.model';
import { Vendor } from '../../Vendor';
import { SharedService } from '../../shared.service';
import { AlertService } from '../../services/alert.service';
import { VendorService } from '../../services/vendor.service';
import { Router } from '@angular/router';
import { ApplicationEventService } from '../../services/applcation-event.service';
import { AuthenticationService } from 'src/app/landing/authentication/authentication.service';
declare const $: any;
@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css']
})
export class ProductComponent extends Vendor {
  // applicationEvent: any;

  constructor (
    protected override sharedService: SharedService,
    protected override alertService: AlertService,
    protected override vendorService: VendorService,
    protected override router: Router,
    protected applicationEventService: ApplicationEventService,
    protected authenticationSercvice: AuthenticationService
  ) {
    super(vendorService, router, applicationEventService, sharedService, alertService, authenticationSercvice);
  }

  @Input() public product: Product;
  @Output() onAddToCart = new EventEmitter();

  ngOnInit() {
    this.loadOrder();
  }

  public addToCart(product: Product, event: any) {

    this.onAddToCart.emit({ product, event });
  }

  // public async addToCart(e: any) {
  //   const product = e.product;
  //   const event = e.event;
  //   if(!this.isItemInCart(product.id)) {
  //     await this.addProductToOrder(product.id, event, true);
  //   } else {
  //     await this.updateProductQuantity(product.id, true, event);
  //   }
  //   this.alertService.sucessMessage('', 'Product added to cart.');
  //   this.applicationEvent.fireGenericEvent({name: 'product-added-to-cart'});
  // }

  


}
