import { Component } from '@angular/core';
import { PaginationFilter } from 'src/app/shared/models/pagination.model';
import { Product, ProductPaginate } from 'src/app/shared/models/product.model';
import { SharedService } from 'src/app/shared/shared.service';
import { LocalStorageService } from '../../authentication/local-storage.service';
import { ApplicationEvent } from 'src/app/core/service/application-event.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Category, CategoryPaginate } from 'src/app/shared/models/catgory.model';
import { Vendor } from 'src/app/shared/Vendor';
import { VendorService } from 'src/app/shared/services/vendor.service';
import { ApplicationEventService } from 'src/app/shared/services/applcation-event.service';
import { AlertService } from 'src/app/shared/services/alert.service';
import { AuthenticationService } from '../../authentication/authentication.service';
declare const $: any;

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent extends Vendor {

  public filter: PaginationFilter = {
    pageSize: 48,
    pageNumber: 1,
    sortBy: 'SortOrder'
  }
  public products: Product[] = [];
  public pageTitle: string = '<span class="pb-0">All</span>Items';
  public params: any = {};
  public message: string = 'No Item';
  public categories: Category[] = [];
  public currentSlice = 30;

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
      if(params && params.type == 'search') {
        this.pageTitle = '<span class="pb-0">Search</span>'+params.value;
        this.params = params;
      } else if(params.type == 'category') {
        this.pageTitle = '<span class="pb-0">Category</span>'+params.name;
        this.params = params;
      } else if(params.type == 'supplier') {
        this.pageTitle = '<span class="pb-0">Auther</span>'+params.name;
        this.params = params;

      } else if(params.type == 'group') {
        this.pageTitle = '<span class="pb-0">Group</span>'+params.name;
        this.params = params;

      } else {
        this.pageTitle = '<span class="pb-0">All</span>Items';
        this.params = {};
      }
      this.filter.pageNumber = params.pageNumber
      this.getCategories();
      this.getProducts();
      this.getRecentOrderWishlistProducts();
    })

  }

  private async getProducts() {
    try {
      this.loadingStart();
      this.products = [];
      this.message = 'No records';
      let filter = this.filter;
      if(this.params && this.params.type == 'search') {
        this.products = [];
        if(String(this.params.value).length >= 3) {
          const response: ProductPaginate = await this.sharedService.asyncProductSearchAsync({value: this.params.value});
          this.products = response.data;
          console.log(this.products)
          if(this.products.length == 0) {
            this.message = 'Item not found';
          }
        } else {
          this.message = 'Search terms must contain at least 3 characters';
        }
      } else if(this.params && this.params.type == 'category') {
        filter.categoryId = this.params.value;
        const response: ProductPaginate = await this.sharedService.getProductsAsync(filter);
        this.products = response.data;
        this.pageSize = response.pageSize;
        this.pageNumber = response.pageNumber;
        this.totalRecords = response.total;
      } else {
        const response: ProductPaginate = await this.sharedService.getProductsAsync(filter);
        this.products = response.data;
        this.pageSize = response.pageSize;
        this.pageNumber = response.pageNumber;
        this.totalRecords = response.total;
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
    this.applicationEvent.fireGenericEvent({name: 'product-added-to-cart'});
  }

  public applyFilter(event: any) {
    if(event.target.value != '') {
      this.filter.pageSize = event.target.value;
    } else {
      this.filter.pageSize = 10000;
    }
    this.getProducts();
  }

  public async getCategories() {
    try {
      this.secondLoadingStart();
      let category=0;
      if(this.params.value) {
        category = this.params.value;
      }
      const response: any = await this.sharedService.asyncGetCategoryHierarchy(category);
      this.categories = response.data;
      this.secondLoadingFinished();
    } catch (error) {
      this.secondLoadingFinished();
      console.log('====================================');
      console.log(error);
      console.log('====================================');
    }
  }

  public showAll() {
    this.currentSlice = this.categories.length;
  }

  onChange(event: any) {
    this.filter.pageNumber = event;
    let url = (window.location.href).split("pageNumber");
    window.history.replaceState({ additionalInformation: 'Updated the URL with JS' }, "Marelion Bookstore", url[0]+"pageNumber="+event);
    this.getProducts();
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
