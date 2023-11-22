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
    pageSize: 1000,
    pageNumber: 1
  }
  public products: Product[] = [];
  public pageTitle: string = '<span class="pb-0">All</span>Items';
  public params: any = {};
  public message: string = 'No Item';
  public categories: Category[] = [];
  public isGroup = false;
  public childCategories: Category[] = [];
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
      if(this.params.type != 'group') {
        this.childCategories = [];
      }
      this.getProducts();
      this.getCategories();
    })

  }

  private async getProducts() {
    try {
      this.loadingStart();
      this.products = [];
      this.message = 'No Item';
      let filter = this.filter;
      if(this.params && this.params.type == 'search') {
        this.products = [];
        if(String(this.params.value).length >= 3) {
          const response: ProductPaginate = await this.sharedService.asyncProductSearchAsync({value: this.params.value});
          this.products = response.data;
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
      } else if(this.params && this.params.type == 'supplier') {
        filter.supplierId = this.params.value;
        const response: ProductPaginate = await this.sharedService.getProductsAsync(filter);
        this.products = response.data;
      }else if(this.params && this.params.type == 'group') {
        filter.groupId = this.params.value;
        const response: ProductPaginate = await this.sharedService.getProductsAsync(filter);
        this.products = response.data;
      } else {
        const response: ProductPaginate = await this.sharedService.getProductsAsync(filter);
        this.products = response.data;
      }
      this.loadingFinished();
    } catch (error) {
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
      const filter: PaginationFilter = {
        pageNumber: 1,
        pageSize: 100,
        groupId: this.params?.groupId  || 0
      }
      const response: CategoryPaginate = await this.sharedService.asyncCategoriesAsync(filter);
      this.categories = response.data;
      this.secondLoadingFinished();
      this.getChildCategories();
    } catch (error) {
      this.secondLoadingFinished();
      console.log('====================================');
      console.log(error);
      console.log('====================================');
    }
  }




  private async getChildCategories() {
    this.isGroup = false;
    if(this.params.type == 'group') {
      const filter: PaginationFilter = {
        pageNumber: 1,
        pageSize: 100,
        groupId: this.params.value
      };
      const response: CategoryPaginate = await this.sharedService.asyncCategoriesAsync(filter);
      this.childCategories = response.data;
    }
    this.isGroup = true;
  }

  public showAll() {
    this.currentSlice = this.categories.length;
  }

}
