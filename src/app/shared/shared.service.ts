import { Injectable } from '@angular/core';
import { BaseAPIClass } from '../core/class/baseAPI.class';
import { AuthenticationService } from '../landing/authentication/authentication.service';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { GroupPaginate } from './models/group.model';
import { ProductPaginate } from './models/product.model';
import { PaginationFilter } from './models/pagination.model';

@Injectable({
  providedIn: 'root'
})
export class SharedService extends BaseAPIClass {

  protected readonly URL_GET_GROUPS: string = 'open/groups/list';
  protected readonly URL_GET_PRODUCTS: string = 'open/products/list';

  constructor(
    protected override httpClient: HttpClient,
    protected authenticationService: AuthenticationService
  ) {
    super(httpClient, authenticationService)
   }

   public async getGroupsAsync() {
    return await firstValueFrom(this.getAsync<GroupPaginate>(this.URL_GET_GROUPS, {}, {}, true));
   }

   public async getProductsAsync(filter: PaginationFilter) {
    return await firstValueFrom(this.getAsync<ProductPaginate>(this.URL_GET_PRODUCTS, filter, {}, true));
   }
}
