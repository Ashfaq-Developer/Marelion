import { Component, Input } from '@angular/core';
import { Router } from '@angular/router';
import { AuthenticationService } from 'src/app/landing/authentication/authentication.service';
import { Vendor } from 'src/app/shared/Vendor';
import { GenericEvent } from 'src/app/shared/models/generic-event.model';
import { Product } from 'src/app/shared/models/product.model';
import { AlertService } from 'src/app/shared/services/alert.service';
import { ApplicationEventService } from 'src/app/shared/services/applcation-event.service';
import { VendorService } from 'src/app/shared/services/vendor.service';
import { SharedService } from 'src/app/shared/shared.service';
declare const jQuery: any;

@Component({
  selector: 'app-wishlist',
  templateUrl: './wishlist.component.html',
  styleUrls: ['./wishlist.component.css']
})
export class WishlistComponent extends Vendor{
  public cartProducts: Product[] = [];
  @Input() public product: Product;


  ngOnInit() {
    this.getCart();
    this.loadWhishlist();
    setTimeout(() => {
      this.initJs();
    }, 3000);

  }

  constructor(
    protected override sharedService: SharedService,
    protected override router: Router,
    protected override authenticationService: AuthenticationService,
    protected applicationEventService: ApplicationEventService,
    protected override vendorService: VendorService,
    protected override alertService: AlertService
  ){
    super(vendorService, router, applicationEventService, sharedService, alertService, authenticationService);
  }




  private async getCart() {
    this.loadingStart();
    this.cartProducts = await this.getOrderProducts();
    this.loadingFinished();
  }

  private initJs() {
    jQuery('.tg-themetabnav > li > a').hover( function (obj: any) {
      jQuery(obj).tab('show');
    });

    /*--------------------------------------
        SCROLL TO TOP
    --------------------------------------*/
    var _tg_btnscrolltop = jQuery("#tg-btnbacktotop");
    _tg_btnscrolltop.on('hover', function(){
      var _scrollUp = jQuery('html, body');
      _scrollUp.animate({ scrollTop: 0 }, 'slow');
    })


    jQuery('.menu-item-has-children, .menu-item-has-mega-menu').prepend('<span class="tg-dropdowarrow"><i class="fa  fa-angle-right"></i></span>');
    jQuery('.menu-item-has-children .tg-dropdowarrow').on('click', function() {
			jQuery(this).next().next().slideToggle(300);
			jQuery(this).parent('.menu-item-has-children').toggleClass('tg-open');
		});


    document.addEventListener('click',function(e: any){
        if(e.target.classList.contains('hamburger-toggle')){
          e.target.children[0].classList.toggle('active');
        }
      })
  }


  private eventHandler(event: GenericEvent) {
    switch (event.name) {
      case 'product-added-to-cart':
        this.loadOrder();
        this.getCart();
        break;
      case 'wishlist-update':
        this.loadWhishlist(true);
        break;

      default:
        break;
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

  public deleteItemFromWishlist(event) {
    console.log(event);
    this.deleteProductToWishlist(event);
  }
  public goBack() {
    history.back();
  }
}
