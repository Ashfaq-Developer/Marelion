import { Component } from '@angular/core';
import { AbstractBaseComponent } from 'src/app/core/class/abstract.base.component';
import { PaginationFilter } from 'src/app/shared/models/pagination.model';
import { Product, ProductPaginate } from 'src/app/shared/models/product.model';
import { SharedService } from 'src/app/shared/shared.service';
import { LocalStorageService } from '../../authentication/local-storage.service';
import { ApplicationEvent } from 'src/app/core/service/application-event.service';
import { GenericEvent } from 'src/app/shared/models/generic-event.model';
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

  constructor (
    private sharedService: SharedService,
    private localStorageService: LocalStorageService,
    private applicationEvent: ApplicationEvent
  ) {
    super();
  }

  ngOnInit () {

    this.getProducts();
  }

  private async getProducts() {
    try {
      this.loadingStart();
      const filter = this.filter;
      const response: ProductPaginate = await this.sharedService.getProductsAsync(filter);
      this.products = response.data;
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
    this.filter.pageSize = event.target.value;
    this.getProducts();
  }


}
