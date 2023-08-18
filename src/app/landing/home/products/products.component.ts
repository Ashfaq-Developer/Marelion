import { Component } from '@angular/core';
import { AbstractBaseComponent } from 'src/app/core/class/abstract.base.component';
import { PaginationFilter } from 'src/app/shared/models/pagination.model';
import { Product, ProductPaginate } from 'src/app/shared/models/product.model';
import { SharedService } from 'src/app/shared/shared.service';
import { LocalStorageService } from '../../authentication/local-storage.service';
import { ApplicationEvent } from 'src/app/core/service/application-event.service';
import { GenericEvent } from 'src/app/shared/models/generic-event.model';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { Category, CategoryPaginate } from 'src/app/shared/models/catgory.model';
declare const $: any;

@Component({
  selector: 'app-products',
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent extends AbstractBaseComponent {

  public filter: PaginationFilter = {
    pageSize: 8,
    pageNumber: 1
  }
  public products: Product[] = [];
  public pageTitle: string = '<span>People’s Choice</span>Bestselling Books';
  public params: any = {};
  public message: string = 'Products not found';
  public categories: Category[] = [];

  constructor (
    private sharedService: SharedService,
    private localStorageService: LocalStorageService,
    private applicationEvent: ApplicationEvent,
    private activedRoute: ActivatedRoute,
    private router: Router
  ) {
    super();
  }

  ngOnInit () {
    this.activedRoute.queryParams.subscribe((params: any) => {
      if(params && params.type == 'search') {
        this.pageTitle = '<span>Search</span>'+params.value;
        this.params = params;
      } else if(params.type == 'category') {
        this.pageTitle = '<span>Category</span>'+params.name;
        this.params = params;
      } else if(params.type == 'supplier') {
        this.pageTitle = '<span>Auther</span>'+params.name;
        this.params = params;

      } else {
        this.pageTitle = '<span>People’s Choice</span>Bestselling Books';
        this.params = {};
      }
      this.getProducts();
      this.getCategories();
    })

  }

  private async getProducts() {
    try {
      this.loadingStart();
      this.products = [];
      this.message = 'Products not found';
      let filter = this.filter;
      if(this.params && this.params.type == 'search') {
        this.products = [];
        if(String(this.params.value).length >= 3) {
          const response: ProductPaginate = await this.sharedService.asyncProductSearchAsync({value: this.params.value});
          this.products = response.data;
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

  public addToCart(product: Product) {
    this.localStorageService.addTOCart(product);
    let button = $('#product-'+product.id + '> em');
    this.applicationEvent.fireGenericEvent({name: 'product-added-to-cart'});
    button.html("Added To Basket");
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
        pageSize: 30
      }
      const response: CategoryPaginate = await this.sharedService.asyncCategoriesAsync(filter);
      this.categories = response.data;
      this.secondLoadingFinished();
    } catch (error) {
      this.secondLoadingFinished();
      console.log('====================================');
      console.log(error);
      console.log('====================================');
    }
  }

  public categoryGotoPage(category: Category) {
    this.router.navigate(['/products'], {queryParams: {type: 'category', value: category.id, name: category.name}})
  }


}
