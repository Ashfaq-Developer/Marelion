import { Component } from '@angular/core';
import { AbstractBaseComponent } from 'src/app/core/class/abstract.base.component';
import { SharedService } from '../../shared.service';
import { Group, GroupPaginate } from '../../models/group.model';
import { LocalStorageService } from 'src/app/landing/authentication/local-storage.service';
import { Product } from '../../models/product.model';
import { GenericEvent } from '../../models/generic-event.model';
import { ApplicationEvent } from 'src/app/core/service/application-event.service';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { AuthenticationService } from 'src/app/landing/authentication/authentication.service';
import { Category } from '../../models/catgory.model';
import { ApplicationDataService } from 'src/app/core/service/application-data.service';
import { Vendor } from '../../Vendor';
import { ApplicationEventService } from '../../services/applcation-event.service';
import { VendorService } from '../../services/vendor.service';
import { AlertService } from '../../services/alert.service';
import { Response } from '../../models/response';
declare const jQuery: any;
declare const $: any;

@Component({
  selector: 'app-landing-header',
  templateUrl: './landing-header.component.html',
  styleUrls: ['./landing-header.component.css']
})
export class LandingHeaderComponent extends Vendor{

  public groups: Group[] = [];
  public cartProducts: Product[] = [];
  public currentUser: any = null;
  public wishlist: any = [];
  public featureGroups: Group[] = [];
  public isHovered = false;
  public isFeeatuerLoading = false;


  constructor(
    protected override sharedService: SharedService,
    private localStorageServce: LocalStorageService,
    private ApplicationEvent: ApplicationEvent,
    protected override router: Router,
    private activatedRoute: ActivatedRoute,
    protected override authenticationService: AuthenticationService,
    private applicationDataSerivce: ApplicationDataService,
    protected applicationEventService: ApplicationEventService,
    protected override vendorService: VendorService,
    protected override alertService: AlertService
  ) {
    super(vendorService, router, applicationEventService, sharedService, alertService, authenticationService);
  }

  ngOnInit() {
    this.activatedRoute.queryParams.subscribe((params: Params) => {
      this.setInputValue(params);
    })
    this.ApplicationEvent.onGenericEvent.subscribe(this.eventHandler.bind(this));
    this.applicationEventService.genericEvent.subscribe(this.eventHandler.bind(this));
    this.getFeatureGroups();
    this.getCurrentUser();
    this.getGroups();
    this.getCart();
    this.getCurrentUserWishlist();
    setTimeout(() => {
      this.initJs();
    }, 500);
  }

  onHover() {
    this.isHovered = true;
  }

  onLeave() {
    this.isHovered = false;
  }

  private async getGroups() {
    try {
      this.loadingStart();
      const response: GroupPaginate = await this.sharedService.getGroupsAsync();
      this.groups = response.data;
      this.loadingFinished();
    } catch (error) {
    }
  }

  private async getCart() {
    this.loadingStart();
    this.cartProducts = await this.getOrderProducts();
    this.loadingFinished();
  }

  private eventHandler(event: GenericEvent) {
    switch (event.name) {
      case 'product-added-to-cart':
        this.loadOrder();
        this.getCart();
        this.getCurrentUserWishlist();
        break;

      default:
        break;
    }
  }

  public async clearCart() {
    await this.removeAllProduct();
    this.ApplicationEvent.fireGenericEvent({name: 'product-added-to-cart'})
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
    jQuery('.menu-item-has-children .tg-dropdowarrow, .menu-item-has-mega-menu .tg-dropdowarrow').on('click', function() {
			jQuery('.menu-item-has-children .tg-dropdowarrow').next().next().slideToggle(300);
			jQuery('.menu-item-has-children .tg-dropdowarrow').parent('.menu-item-has-children, .menu-item-has-mega-menu').toggleClass('tg-open');
		});


    document.addEventListener('click',function(e: any){
      // Hamburger menu
      if(e.target.classList.contains('hamburger-toggle')){
        e.target.children[0].classList.toggle('active');
      }
    })
  }

  public searchProduct() {
    let value =  jQuery('#product-search-input').val();
    if(value != '') {
      this.router.navigate(['/products'], {queryParams: {type: 'search', value: value}});
    } else {
      this.router.navigate(['/products'], {queryParams: {}});
    }
  }

  public setInputValue(value: any) {
    if(value) {
      if(value.type == 'search') {
        jQuery('#product-search-input').val(value.value);
      } else {
        jQuery('#product-search-input').val('');
      }
    }
  }

  public goToCheckout() {
    if(!this.authenticationService.isAuthenticated()) {
      this.router.navigate(['/auth'], {queryParams: {message: 'Please log in to proceed to checkout.', type: 'alert'}});
    } else {
      this.router.navigate(['/shop/checkout']);
    }
  }

  public categoryGotoPage(category: Category) {
    this.router.navigate(['/products'], {queryParams: {type: 'category', value: category.id, name: category.name}});
    this.hideMobileMenu();
  }

  private async getCurrentUser() {
    if(this.authenticationService.isAuthenticated()) {
      this.currentUser = await this.applicationDataSerivce.getUser();
    }
  }

  public goToProduct(productId: number) {
    this.router.navigate(['/single-product/'+productId], {replaceUrl: true});
    this.hideMobileMenu();
  }

  public hideMobileMenu() {
    jQuery('#tg-navigation').removeClass('in');
    jQuery('#tg-navigation').attr('aria-expanded', 'false');
  }

  private async getCurrentUserWishlist() {
    try {
      if(this.authenticationService.isAuthenticated()) {
        const response: any = await this.sharedService.asyncGetCurrentUserWislist();
        this.wishlist = response;
      } else {
        this.wishlist = [];
      }
    } catch (error) {

    }
  }

  onMegNavItemHover(groupId: number) {
    jQuery('.nav-item-mega').removeClass('active');
    jQuery('.tab-pane').removeClass('active');
    jQuery('.group-'+groupId).addClass('active');
    jQuery('.group-pine-'+groupId).addClass('active');
  }

  public async getFeatureGroups() {
    try {
      this.isFeeatuerLoading = true;
      const response: Response = await this.vendorService.getFeatureGroups();
      this.featureGroups = response.data;
      this.isFeeatuerLoading = false;
    } catch (error) {
      console.log('====================================');
      console.log(error);
      console.log('====================================');
    }
  }

  public initSubMenu() {

    $('#menu .dropdown').hover(
      function() {
        $(this).children('.submenu').slideDown('fast');
      },
      function() {
        $(this).children('.submenu').slideUp('fast');
      }
    );
  }

}
