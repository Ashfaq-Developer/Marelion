import { Injectable } from '@angular/core';
import { BaseAPIClass } from '../core/class/baseAPI.class';
import { AuthenticationService } from '../landing/authentication/authentication.service';
import { HttpClient } from '@angular/common/http';
import { first, firstValueFrom } from 'rxjs';
import { GroupPaginate } from './models/group.model';
import { ProductPaginate } from './models/product.model';
import { PaginationFilter } from './models/pagination.model';
import { CategoryPaginate } from './models/catgory.model';
import { EmailVerficationPayload, Response } from './models/response';
import { WishlistPayload } from './models/wishlist.model';
import { ApplicationEventService } from './services/applcation-event.service';
import { GenericEvent } from './models/generic-event.model';

@Injectable({
  providedIn: 'root'
})
export class SharedService extends BaseAPIClass {

  public wishlist = [];

  protected readonly URL_GET_GROUPS: string = 'open/groups/list';
  protected readonly URL_GET_PRODUCTS: string = 'open/products/list';
  protected readonly URL_GET_PRODUCTS_SEARCH: string = 'open/products/search';
  protected readonly URL_GET_CATEGORIES: string  = 'open/categories/list';
  protected readonly URL_GET_CATEGORIES_HIERACHY: string  = 'open/categories/hierarchy/{id}';
  protected readonly URL_GET_SINGLE_PRODUCT: string  = 'open/product/{id}/view';
  private readonly URL_EMAIL_VERIFICAION: string = 'auth/verify-email';
  private readonly URL_UPDATE_PROFILE: string = 'update-customer-user/{id}';
  private readonly URL_GET_CURRENT_USER_WISHLIST: string = 'wishlist/list-by-user';
  private readonly URL_ADD_PRODUCT_IN_WISHLIST: string = 'wishlist/create';
  private readonly URL_DELETE_PRODUCT_IN_WISHLIST: string = 'wishlist/delete/{id}';
  private readonly URL_MESSAGE_REQUEST_TO_STORE_MANAGER: string = 'message-request-to-store-manager';
  private readonly URL_SEARCH_SUGGESTION: string = 'global-search?query={query}&pageSize=50&moduleId=8';
  private readonly URL_SIMILAR_PRODUCTS: string = 'open/product/{id}/similar';
  private readonly URL_ADD_TO_HISTORY: string = 'customers/add-action-to-history';


  constructor(
    protected override httpClient: HttpClient,
    protected authenticationService: AuthenticationService
  ) {
    super(httpClient, authenticationService);
   }

   public async getGroupsAsync() {
    return await firstValueFrom(this.getAsync<GroupPaginate>(this.URL_GET_GROUPS, {}, {}, true));
   }

   public getAuthHeaders() {
    return this.getAuthHeadersAsync(false);
  }


   public async getProductsAsync(filter: PaginationFilter) {
    return await firstValueFrom(this.getAsync<ProductPaginate>(this.URL_GET_PRODUCTS, filter, {}, true));
   }

   public async getSimilarProducts(productId: number) {
    const url = this.URL_SIMILAR_PRODUCTS.replace("{id}", productId.toString());
    return await firstValueFrom(this.getAsync<ProductPaginate>(url, null, {}, true));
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

   public async asyncGetCurrentUserWislist() {
    return firstValueFrom(this.getAsync<any>(this.URL_GET_CURRENT_USER_WISHLIST, {}, {}, false));
   }

   public async asyncCreateWishlist(payload: WishlistPayload) {
    return firstValueFrom(this.postAsync<Response>(this.URL_ADD_PRODUCT_IN_WISHLIST, payload, {}, false));
   }

   public async asyncMessageRequestToStoreManager(payload: any) {
    return firstValueFrom(this.postAsync<Response>(this.URL_MESSAGE_REQUEST_TO_STORE_MANAGER, payload, {}, true));
   }

   public async asyncDeleteWishlist(id: number) {
    return await firstValueFrom(this.getAsync((this.URL_DELETE_PRODUCT_IN_WISHLIST.replace('{id}', String(id))), {}, {}, true));
   }

   public async getWishlist(isForce = false) {
    if(isForce) {this.wishlist = null};
    if(this.wishlist == null) {
      this.wishlist = await this.asyncGetCurrentUserWislist();
    }
    return this.wishlist;
   }

   public async loadWishlist() {
      this.wishlist = await this.asyncGetCurrentUserWislist();
   }

   public async asyncGetCategoryHierarchy(categoryId: number) {
    return await firstValueFrom(this.getAsync<any>((this.URL_GET_CATEGORIES_HIERACHY.replace('{id}', String(categoryId))), {}, {}, true));
   }

   public async getSearchSuggestionAsync(query: string) {
    return await firstValueFrom(this.getAsync<any>(this.URL_SEARCH_SUGGESTION.replace('{query}', query), {}, {}, true));
   }

   public async addToCustomerActionHistory(payload: any) {
    return await firstValueFrom(this.postAsync<Response>(this.URL_ADD_TO_HISTORY, payload, {}, false));
  }
}
