import { Component, EventEmitter, Output } from '@angular/core';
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
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { LogoutConfirmationComponent } from 'src/app/shop/logout-confirmation/logout-confirmation.component';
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
  public featureGroups: Group[] = [];
  public modalRef: NgbModalRef;
  public isHovered = false;
  public isFeeatuerLoading = false;
  public profile: any = null;
  public isLogedIn = false;
  @Output() onAddToCart = new EventEmitter();
  public isLoogedIn = true;


  constructor(
    protected override sharedService: SharedService,
    private ApplicationEvent: ApplicationEvent,
    protected override router: Router,
    private activatedRoute: ActivatedRoute,
    protected override authenticationService: AuthenticationService,
    private applicationDataSerivce: ApplicationDataService,
    protected applicationEventService: ApplicationEventService,
    protected override vendorService: VendorService,
    protected override alertService: AlertService,
    private localstorageService: LocalStorageService,
    protected modalService: NgbModal,
    private applicationData: ApplicationDataService
  ) {
    super(vendorService, router, applicationEventService, sharedService, alertService, authenticationService);
  }

  ngOnInit() {
    this.activatedRoute.queryParams.subscribe((params: Params) => {
      this.setInputValue(params);
    });
    this.isLoogedIn = this.authenticationService.isAuthenticated();
    this.ApplicationEvent.onGenericEvent.subscribe(this.eventHandler.bind(this));
    this.applicationEventService.genericEvent.subscribe(this.eventHandler.bind(this));
    this.getProfile();
    this.getFeatureGroups();
    this.getCurrentUser();
    this.getGroups();
    this.getCart();
    this.loadWhishlist();
    setTimeout(() => {
      this.initJs();
    }, 3000);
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
    console.log(this.cartProducts);
    
    this.loadingFinished();
  }

  private eventHandler(event: GenericEvent) {
    switch (event.name) {
      case 'product-added-to-cart':
        this.loadOrder();
        this.getCart();
        this.loadWhishlist(true);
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

  public goToAbc() {
    if(!this.authenticationService.isAuthenticated()) {
      this.router.navigate(['/auth'], {queryParams: {message: 'Please log in', type: 'alert'}});
    } else {
      // this.router.navigate(['/shop/login']);
    }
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



  public addToCart(product: Product, event: any) {
    this.onAddToCart.emit({ product, event });
  }

  public showMobileMenu() {
    this.eventService.fireGenericEvent({name: 'open-menu', payload: {groups: this.groups}});
    $('.layer').toggleClass('show');
    $('.mobile-menu').toggleClass('show');
  }

  public onMobileMenuChange(event: GenericEvent) {
    switch(event.name) {
      case 'close-menu':
        this.showMobileMenu();
        break;
    }
  }
  
  public logout() {
    this.modalRef = this.modalService.open(LogoutConfirmationComponent, {
      backdrop: 'static',
      keyboard: false,
      size: 'md',
      fullscreen: 'md',
    });
    this.modalRef.componentInstance.emitData.subscribe((event) => {
      switch (event.name) {
        case 'close':
          this.modalRef.close();
          break;
        case 'logout':
            this.localstorageService.clearItem('credentials');
            this.modalRef.close();
            location.href = "/";
            break;
      }
    });
  }

  public async getProfile() {
    this.profile = await this.applicationData.getUser();
    if (this.profile != null) {
      this.isLogedIn = true;
    } else {
      this.isLogedIn = false;
    }
  }
}
