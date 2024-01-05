import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from '../../models/product.model';
import { Vendor } from '../../Vendor';
import { SharedService } from '../../shared.service';
import { AlertService } from '../../services/alert.service';
import { VendorService } from '../../services/vendor.service';
import { Router } from '@angular/router';
import { ApplicationEventService } from '../../services/applcation-event.service';
import { AuthenticationService } from 'src/app/landing/authentication/authentication.service';
import { environment } from '@env/environment';
declare const $: any;
@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css']
})
export class ProductComponent extends Vendor {

  public isDisabled = false;
  public availableStock: number = 0;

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
  @Input() public isWishlist = false;
  @Input() public wishlistId: number = null;
  @Output() onDeleteItemFromWishlist = new EventEmitter();

  ngOnInit() {
    this.loadOrder();
    this.availableStock = this.getAvailableStock();
  }

  public addToCart(product: Product, event: any) {
    if(!this.authenticationSercvice.isAuthenticated()) {
      // this.alertService.warningMessage("Login Required", "Login required to add items to your cart");
      this.router.navigate(['/auth']);
      return;
    }
    let quantity = Number($('#product-quantity-'+product.id).val());
    if(quantity > this.availableStock) {
      this.alertService.errorMessage("Error", `Sorry we do not have enough quantity available at the moment please check again later.`);
      return;
    }
    this.isDisabled = true;
    this.onAddToCart.emit({ product, event });
  }

  public deleteWIhlistItem(itemId) {
    this.onDeleteItemFromWishlist.emit(itemId);
  }

  public getAvailableStock() {
    const storeId = environment.storeId;
    if(storeId == null) {
      return 0;
    }
    const storeStocks = this.product.storeStocks;
    if(storeStocks.length == 0) {
      return 0
    }
    const storeStock = storeStocks.find(storeStock=> storeStock.storeId == storeId);
    return storeStock == null? 0: storeStock.available;
  }


}
