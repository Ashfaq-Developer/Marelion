import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Product, ProductPaginate } from 'src/app/shared/models/product.model';
import { SharedService } from 'src/app/shared/shared.service';
import { LocalStorageService } from '../../authentication/local-storage.service';
import { ApplicationEvent } from 'src/app/core/service/application-event.service';
import { Category } from 'src/app/shared/models/catgory.model';
import { Vendor } from 'src/app/shared/Vendor';
import { AlertService } from 'src/app/shared/services/alert.service';
import { VendorService } from 'src/app/shared/services/vendor.service';
import { ApplicationEventService } from 'src/app/shared/services/applcation-event.service';
import { AuthenticationService } from '../../authentication/authentication.service';
import { DomSanitizer } from '@angular/platform-browser';
import { environment } from '@env/environment';
import { RouteTypeEnum } from 'src/app/shared/models/route-type.enum';
import { ActionHistoryEnum } from 'src/app/shared/models/action-history-enum';
declare const jQuery: any;
declare const $: any;
declare const Splide: any;

@Component({
  selector: 'app-single-product',
  templateUrl: './single-product.component.html',
  styleUrls: ['./single-product.component.css']
})
export class SingleProductComponent extends Vendor {

  public product: Product;
  public products: Product[] = [];
  public availableStock: number = 0;
  public categories: Category[] = [];
  public ROUTE_TYPE_ENUM = RouteTypeEnum;

  constructor(
    protected override sharedService: SharedService,
    private activatedRoute: ActivatedRoute,
    private applicationEvent: ApplicationEvent,
    protected override alertService: AlertService,
    protected override vendorService: VendorService,
    protected override router: Router,
    protected applicationEventService: ApplicationEventService,
    protected authenticationSercvice: AuthenticationService,
    protected override sentizer: DomSanitizer
  ) {
    super(vendorService, router, applicationEventService, sharedService, alertService, authenticationSercvice, sentizer);
  }

  ngOnInit() {
    this.activatedRoute.params.subscribe(async (params: any) => {
      await this.getProduct(params.id);
      this.getRecentOrderWishlistProducts();
      this.addToHistory();
    });
  }

  public async getProduct(id: number) {
    try {
      this.loadingStart();
      const response: ProductPaginate = await this.sharedService.asyncGetSingleProductById(id);
      this.product = response.data[0];
      this.availableStock = this.getAvailableStock();
      this.loadingFinished();
      setTimeout(() => {
        this.loadImages();
      }, 100);
      this.getyRelatedProduct(this.product.categoryId);

    } catch (error) {
      this.loadingFinished();
    }
  }

  public async getyRelatedProduct(categoryId: number) {
    try {
      this.secondLoadingStart();
      this.products = [];
      const filter = {
        pageSize: 10,
        pageNumber: 1,
        categoryId: categoryId
      }
      const response: ProductPaginate = await this.sharedService.getSimilarProducts(this.product.id);
      this.products = response.data;
      this.secondLoadingFinished();
      setTimeout(() => {
        this.initRelatiedProductSlider();
      }, 500)
    } catch (error) {
      this.secondLoadingFinished();
    }
  }

  initRelatiedProductSlider() {
    jQuery('#tg-relatedproductslider').owlCarousel({
		nav: true,
		loop: false,
		margin: 30,
		dots: true,
    autoplay:true,
    autoplayTimeout:3000,
    autoplayHoverPause:true,
		navText: [
					'<i class="fa-solid fa-arrow-left"></i>',
					'<i class="fa-solid fa-arrow-right"></i>'
				],
		navClass: [
					'owl-prev tg-btnround tg-btnprev',
					'owl-next tg-btnround tg-btnnext'
				],
		responsive: {
			0: { items:1 },
      480: { items:2 },
      600: { items:3 },
      1000: { items:5 },
      1200: { items:6 },
		}
	});
  }

  public async addToCart(product: Product, event: any) {
    if(!this.authenticationSercvice.isAuthenticated()) {
      this.alertService.warningMessage("Login Required", "Login required to add items to your cart");
      this.router.navigate(['/auth']);
      return;
    }
    let quantity = Number($('#product-quantity-'+product.id).val());
    if(quantity > this.availableStock) {
      this.alertService.errorMessage("Error", `Sorry we do not have enough quantity available at the moment please check again later.`);
      return;
    }
    if(!this.isItemInCart(product.id)) {
      await this.addProductToOrder(product.id, event, true);
    } else {
      await this.updateProductQuantity(product.id, true, event);
    }
    this.alertService.sucessMessage('', 'Product added to cart.');
    this.applicationEvent.fireGenericEvent({name: 'product-added-to-cart'});
    this.loadOrder();
  }

  public async addToWithEvent(e: any) {
    const product = e.product;
    const event = e.event;
    if(!this.isItemInCart(product.id)) {
      await this.addProductToOrder(product.id, event, true);
    } else {
      await this.updateProductQuantity(product.id, true, event);
    }
    this.alertService.sucessMessage('', 'Product added to cart.');
    this.applicationEvent.fireGenericEvent({name: 'product-added-to-cart'});
  }

  public supplierGotoPage(supplierId_: number, name_: string) {
    this.router.navigate(['/products'], {queryParams: {type: 'supplier', value: supplierId_, name: name_}})
  }
  public goBack() {
    history.back();
  }

  private loadImages() {
    let main = new Splide( '#main-carousel', {
      type      : 'fade',
      rewind    : true,
      pagination: false,
      arrows    : false,
    } );
    let thumbnails = new Splide( '#thumbnail-carousel', {
      fixedWidth  : 60,
      fixedHeight : 60,
      gap         : 10,
      rewind      : true,
      pagination  : false,
      isNavigation: true,
      arrows    : false,
      direction: 'ttb',
      height: 300,
      breakpoints : {
        600: {
          fixedWidth : 44,
          fixedHeight: 44,
        },
      },
    } );
    main.sync( thumbnails );
    main.mount();
    thumbnails.mount();


    $(".images img").click(function(){
      $("#full-image").attr("src", $(this).attr("src"));
      $('#image-viewer').show();
    });

    $("#image-viewer .close").click(function(){
      $('#image-viewer').hide();
    });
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

  public async addToCartProductList(e: any) {
    const product = e.product;
    const event = e.event;
    if(!this.isItemInCart(product.id)) {
      await this.addProductToOrder(product.id, event, true);
    } else {
      await this.updateProductQuantity(product.id, true, event);
    }
    this.alertService.sucessMessage('', 'Product added to cart.');
    this.applicationEvent.fireGenericEvent({name: 'product-added-to-cart'});
  }

  public async addToHistory() {
    if(this.authenticationSercvice.isAuthenticated()) {
        await this.sharedService.addToCustomerActionHistory({relationId: this.product.id, action:ActionHistoryEnum.ProductView});
      }
  }



}
