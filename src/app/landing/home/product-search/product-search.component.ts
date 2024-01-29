import { Component } from '@angular/core';
import { Vendor } from 'src/app/shared/Vendor';
import { Product, ProductPaginate } from 'src/app/shared/models/product.model';
import { SharedService } from 'src/app/shared/shared.service';
import { LocalStorageService } from '../../authentication/local-storage.service';
import { ApplicationEvent } from 'src/app/core/service/application-event.service';
import { ActivatedRoute, Router } from '@angular/router';
import { AlertService } from 'src/app/shared/services/alert.service';
import { VendorService } from 'src/app/shared/services/vendor.service';
import { ApplicationEventService } from 'src/app/shared/services/applcation-event.service';
import { AuthenticationService } from '../../authentication/authentication.service';
import { PaginationFilter } from 'src/app/shared/models/pagination.model';
declare const $: any;

@Component({
  selector: 'app-product-search',
  templateUrl: './product-search.component.html',
  styleUrls: ['./product-search.component.css']
})
export class ProductSearchComponent extends Vendor{

  public filter: PaginationFilter = {
    pageSize: 30,
    pageNumber: 1
  }
  public products: Product[] = [];
  public pageTitle: string = '<span class="pb-0">All</span>Items';
  public params: any = {};
  public message: string = 'No records';

  constructor (
    protected override sharedService: SharedService,
    private localStorageService: LocalStorageService,
    private applicationEvent: ApplicationEvent,
    private activedRoute: ActivatedRoute,
    protected override alertService: AlertService,
    protected override vendorService: VendorService,
    protected override router: Router,
    protected applicationEventService: ApplicationEventService,
    protected authenticationSercvice: AuthenticationService
  ) {
    super(vendorService, router, applicationEventService, sharedService, alertService, authenticationSercvice);
  }

  ngOnInit () {
    this.activedRoute.queryParams.subscribe((params: any) => {
      if(params) {
        this.pageTitle = '<span class="pb-0">Search</span>'+params.value;
        this.params = params;
        this.setSearchInputValue();
      }
      this.filter.pageNumber = 1;
      this.getProducts();
      this.getRecentOrderWishlistProducts();
    })

  }

  private async getProducts() {
    try {
      this.loadingStart();
      this.products = [];
      this.message = 'No Item';
      this.products = [];
      if(String(this.params.value).length >= 3) {
        this.filter.query = this.params.value;
        const response: ProductPaginate = await this.sharedService.getProductsAsync(this.filter);
        this.products = response.data;
        this.pageSize = response.pageSize;
        this.pageNumber = response.pageNumber;
        this.totalRecords = response.total;
        if(this.products.length == 0) {
          this.message = 'No records';
        }
      } else {
        this.message = 'Search terms must contain at least 3 characters';
      }
      this.loadingFinished();
    } catch (error) {
      this.loadingFinished();
      console.log('====================================');
      console.log(error);
      console.log('====================================');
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
    this.applicationEvent.fireGenericEvent({name: 'product-added-to-cart'});
  }

  onChange(event: any) {
    this.filter.pageNumber = event;
    this.getProducts();
  }

  private setSearchInputValue() {
    $('#product-search-input').val(this.params.value);
  }

  onChangePriceOption(event: any) {
    if(event.target.value == '') {
      this.filter.sortBy = 'retailPrice';
      this.filter.sortOrder = event.target.value;
      this.getProducts();
    } else {
      this.filter.sortBy = 'SortOrder';
      this.filter.sortOrder = null;
      this.getProducts();
    }
  }

}
