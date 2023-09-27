import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Product, ProductPaginate } from 'src/app/shared/models/product.model';
import { SharedService } from 'src/app/shared/shared.service';
import { LocalStorageService } from '../../authentication/local-storage.service';
import { ApplicationEvent } from 'src/app/core/service/application-event.service';
import { PaginationFilter } from 'src/app/shared/models/pagination.model';
import { Category, CategoryPaginate } from 'src/app/shared/models/catgory.model';
import { Vendor } from 'src/app/shared/Vendor';
import { AlertService } from 'src/app/shared/services/alert.service';
import { VendorService } from 'src/app/shared/services/vendor.service';
import { ApplicationEventService } from 'src/app/shared/services/applcation-event.service';
import { AuthenticationService } from '../../authentication/authentication.service';
declare const jQuery: any;
declare const $: any;

@Component({
  selector: 'app-single-product',
  templateUrl: './single-product.component.html',
  styleUrls: ['./single-product.component.css']
})
export class SingleProductComponent extends Vendor {

  public product: Product;
  public products: Product[] = [];
  public categories: Category[] = [];

  constructor(
    protected override sharedService: SharedService,
    private activatedRoute: ActivatedRoute,
    private localStorageService: LocalStorageService,
    private applicationEvent: ApplicationEvent,
    protected override alertService: AlertService,
    protected override vendorService: VendorService,
    protected override router: Router,
    protected applicationEventService: ApplicationEventService,
    protected authenticationSercvice: AuthenticationService
  ) {
    super(vendorService, router, applicationEventService, sharedService, alertService, authenticationSercvice);
  }

  ngOnInit() {
    this.activatedRoute.params.subscribe((params: any) => {
      this.getProduct(params.id);
    });
  }

  public async getProduct(id: number) {
    try {
      this.loadingStart();
      const response: ProductPaginate = await this.sharedService.asyncGetSingleProductById(id);
      this.product = response.data[0];
      this.loadingFinished();
      this.getyRelatedProduct(this.product.categoryId);
    } catch (error) {
      this.loadingFinished();
      console.log('====================================');
      console.log(error);
      console.log('====================================');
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
      const response: ProductPaginate = await this.sharedService.getProductsAsync(filter);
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
			568: { items:2 },
			768: { items:2 },
			992: { items:3 },
			1200: { items:4 },
		}
	});
  }

  public async addToCart(product: Product, event: any) {
    let button = $('#product-'+product.id + '> em');
    button.html("Adding...");
    if(!this.isItemInCart(product.id)) {
      await this.addProductToOrder(product.id, event);
    } else {
      await this.updateProductQuantity(product.id, true, event);
    }
    this.alertService.sucessMessage('', 'Product added to cart.');
    this.applicationEvent.fireGenericEvent({name: 'product-added-to-cart'});
    button.html("Added To Basket");
    button.css({ 'font-size': '11px' });
  }

  public categoryGotoPage(categoryId: number, categoryName: string) {
    this.router.navigate(['/products'], {queryParams: {type: 'category', value: categoryId, name: categoryName}})
  }

  public supplierGotoPage(supplierId_: number, name_: string) {
    this.router.navigate(['/products'], {queryParams: {type: 'supplier', value: supplierId_, name: name_}})
  }

  public goBack() {
    history.back();
  }
}
