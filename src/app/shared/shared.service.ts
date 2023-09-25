import { Injectable } from '@angular/core';
import { BaseAPIClass } from '../core/class/baseAPI.class';
import { AuthenticationService } from '../landing/authentication/authentication.service';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { GroupPaginate } from './models/group.model';
import { ProductPaginate } from './models/product.model';
import { PaginationFilter } from './models/pagination.model';
import { CategoryPaginate } from './models/catgory.model';
import { EmailVerficationPayload, Response } from './models/response';

@Injectable({
  providedIn: 'root'
})
export class SharedService extends BaseAPIClass {

  protected readonly URL_GET_GROUPS: string = 'open/groups/list';
  protected readonly URL_GET_PRODUCTS: string = 'open/products/list';
  protected readonly URL_GET_PRODUCTS_SEARCH: string = 'open/products/search';
  protected readonly URL_GET_CATEGORIES: string  = 'open/categories/list';
  protected readonly URL_GET_SINGLE_PRODUCT: string  = 'open/product/{id}/view';
  private readonly URL_EMAIL_VERIFICAION: string = 'auth/verify-email';
  private readonly URL_UPDATE_PROFILE: string = 'users/{id}/update';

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

   public async asyncProductSearchAsync(filter: {value: string}) {
    return await firstValueFrom(this.getAsync<ProductPaginate>(this.URL_GET_PRODUCTS_SEARCH, filter, {}, true));
   }

   public async asyncCategoriesAsync(filter: PaginationFilter) {
    return await firstValueFrom(this.getAsync<CategoryPaginate>(this.URL_GET_CATEGORIES, filter, {}, true));
   }

   public async asyncGetSingleProductById(id: number) {
    return await firstValueFrom(this.getAsync<ProductPaginate>((this.URL_GET_SINGLE_PRODUCT.replace('{id}', String(id))), {}, {}, true));
   }

   public async asyncEmailTokenVarification(payload: EmailVerficationPayload) {
    return await firstValueFrom(this.postAsync<Response>(this.URL_EMAIL_VERIFICAION, payload, {}, true));
   }

   public async asyncUpdateProfile(payload: any) {
    return await firstValueFrom(this.postAsync((this.URL_UPDATE_PROFILE.replace('{id}', String(payload.id))), payload, {}, true));
   }
}
