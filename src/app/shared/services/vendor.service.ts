import { first, firstValueFrom } from 'rxjs';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ProductsResponse, SeasonsResponse } from '../models/products.model';
import { LocalStorageService } from '../../landing/authentication/local-storage.service';
import { Checkout, IProducts, IProductsResponse, Order, PaymentRespons, RemoveAllProductPaload } from '../models/vendor.model';
import { BaseAPIClass } from 'src/app/core/class/baseAPI.class';
import { AuthenticationService } from 'src/app/landing/authentication/authentication.service';
import { environment } from '@env/environment';

@Injectable({
  providedIn: 'root'
})
export class VendorService extends BaseAPIClass {
  private readonly VENDOR_TOKEN = "credentials";
  private readonly VENDOR_ORDER = "VENDOR_ORDER";
  private readonly URL_GET_VENDOR_APP_DATA: string = "app-data";
  private readonly URL_GET_VENDOR_PING: string = "ping";
  private readonly URL_VENDOR_QUICK_LOGIN: string = "auth/quick-login";
  private readonly URL_GET_PRODUCTS_LIST: string = "open/products/list";
  private readonly URL_GET_ORDER_BY_ID: string = 'order/get/{orderId}';
  private readonly URL_ADD_PRODUCT_QUANTITY_IN_ORDER: string = 'order/add_product_quantity';
  private readonly URL_ADD_PROD_TO_ORDER: string = 'order/add_product';
  private readonly URL_REMOVE_PROD_FROM_ORDER: string = 'order/remove-product';
  private readonly URL_ASSIGN_ORDER_TO_USER: string = 'orders/{orderId}/reassign';
  private readonly URL_PROCEED_TO_CHECKOUT: string = 'pay/{orderId}/{paymentProvider}/process';
  private readonly URL_PAYMENT_PROCCESSED: string = 'payment/check/{orderUUID}/{responseType}';
  private readonly URL_GET_CUSTOMER_WITH_ADDRESSES: string = 'customers/{id}/show';
  private readonly URL_SAVE_CUSTOMER_ADDRESSES: string = 'customers-address/update-or-create';
  private readonly URL_RECALCULATE_ORDER: string = 'order/{orderId}/shipping-cost/{countryCode}';
  private readonly URL_FETCH_ORDER_BY_UUID: string = 'order/uuid/{orderUUID}';
  private readonly URL_GET_ORDER_PRODUCT_IMAGE: string = 'media/{moduleId}/{relationId}';
  private readonly URL_RECALCULATE_POSTAGE: string = 'shipping-services/{countryCode}/{city}';
  private readonly URL_RECALCULATE_POSTAGE_RATE: string = 'order/{orderId}/shipping-service/{shippingServiceId}';
  private readonly URL_REMOVE_ALL_PRODUCT_FROM_ORDER: string = 'order/remove-all-products';
  private readonly URL_GET_FEATURED_CATEGORIES: string  = 'open/category/featured';
  private readonly URL_GET_FEATURED_GROUPS: string  = 'open/groups/featured';
  private readonly URL_GET_PENDING_ORDER: string = 'order/get-by-cutomer/{customerId}';
  private readonly URL_POST_ADD_ORDER_PRODUCT_NOTE: string = 'order-product/add-note';
  private readonly URL_POST_ADD_ORDER_NOTE: string = 'order/add-note';
  private readonly URL_GET_CHANGE_PAYMENT_TYPE: string = 'change-order-payment-type/get/{orderId}/{paymentType}';
  public LANGUAGE_ENUM = { en: 'English', ja: 'Japanese', de: 'German' };

  constructor(
    httpClient: HttpClient,
    authenticationService: AuthenticationService,
    private localStorageService: LocalStorageService) {
    super(httpClient, authenticationService);
  }

  public async getProductsList() {
    return firstValueFrom(this.getAsync<IProductsResponse>(this.URL_GET_PRODUCTS_LIST, { pageSize: 20, pageNumber: 1 }, { 'Company-Id': '1' }, true));
  }

  public async getVendorAppData() {
    return firstValueFrom(this.getAsync<ProductsResponse>(this.URL_GET_VENDOR_APP_DATA, {}, {}, false));
  }

  public async getPing() {
    return firstValueFrom(this.getAsync(this.URL_GET_VENDOR_PING, {}, {}, false));
  }

  public async postPing() {
    return firstValueFrom(this.postAsync(this.URL_GET_VENDOR_PING, {}, {}, false));
  }

  public async removeProductFromOrder(orderId: number, productId: number) {
    return await firstValueFrom(this.postAsync<any>(this.URL_REMOVE_PROD_FROM_ORDER, { orderId, productId }, {}, false));
  }

  public async addProductToOrder(orderId: number, productId: number, quantity: number = 1) {
    return await firstValueFrom(this.postAsync<any>(this.URL_ADD_PROD_TO_ORDER, { orderId, productId, quantity }, {}, false));
  }

  public async signupVendorAccountAsync(user: VendorUser) {
    return firstValueFrom(this.postAsync(this.URL_VENDOR_QUICK_LOGIN, user, {}, false));
  }

  public async getOrderByUUID(orderUUID: string) {
    const url = this.URL_FETCH_ORDER_BY_UUID.replace('{orderUUID}', orderUUID);
    return await firstValueFrom(this.getAsync<any>(url, {}, {}, false));
  }

  public async getCustomerPendingOrder(customerId: number) {
    return await firstValueFrom(this.getAsync<any>(this.URL_GET_PENDING_ORDER.replace('{customerId}', customerId.toString()), {}, {}, false));
  }

  public async getPendingOrder(orderID: number) {
    const url = this.URL_GET_ORDER_BY_ID.replace('{orderId}', orderID.toString());
    return await firstValueFrom(this.getAsync<any>(url, {}, {}, false));
  }

  public async addProductQuantity(orderId: Number, productId: number, quantity: number) {
    return await firstValueFrom(this.postAsync<any>(this.URL_ADD_PRODUCT_QUANTITY_IN_ORDER, { orderId, productId, quantity }, {}, false));
  }

  public saveProfile(profile: any) {
    this.localStorageService.setItem(this.VENDOR_TOKEN, JSON.stringify(profile));
  }

  public saveCurrentOrder(order: Order) {
    this.localStorageService.setItem(this.VENDOR_ORDER, JSON.stringify(order));
  }

  public getCurrentOrder() {
    const order = this.localStorageService.getItem(this.VENDOR_ORDER);
    if (order == null) {
      return null;
    }

    return JSON.parse(order);
  }

  public removeOrder(): void {
    this.localStorageService.clearItem(this.VENDOR_ORDER);
  }

  protected override getAuthorizationHeader(token: string) {
    return `Bearer ${token}`;
  }

  public getAccessToken() {
    const profile = this.localStorageService.getItem(this.VENDOR_TOKEN);
    if (profile == null) {
      return null;
    }
    const parsedProfile = JSON.parse(profile);
    return parsedProfile.token;
  }

  protected override getAuthHeadersAsync() {
    let token = null;
    token = this.getAccessToken();
    const headers: {
      [key: string]: string
    } = {
      'no-redirect': 'true',
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Credentials": "true",
      "Access-Control-Allow-Methods": "GET,HEAD,OPTIONS,POST,PUT",
      "Access-Control-Allow-Headers": "Access-Control-Allow-Headers, Origin,Accept, X-Requested-With, Content-Type, Access-Control-Request-Method, Access-Control-Request-Headers",
      'Authorization': token ? this.getAuthorizationHeader(token) : '',
      'Company-Id': String(environment.companyId)
    };
    return headers;
  }

  public async assignOrderToUserAsync(orderId: number) {
    const url = this.URL_ASSIGN_ORDER_TO_USER.replace('{orderId}', orderId.toString());
    return await firstValueFrom(this.postAsync<Order>(url, {}, {}, false));
  }

  public async proceedOrderToCheckoutAsync(orderId: number, paymentProvider: string) {
    const url = this.URL_PROCEED_TO_CHECKOUT.replace('{orderId}', orderId.toString()).replace('{paymentProvider}', paymentProvider);
    return await firstValueFrom(this.getAsync<Checkout>(url, {}, {}, false));
  }

  public async processPaymentAsync(uuid: string, paymentProvider: string) {
    const url = this.URL_PAYMENT_PROCCESSED.replace('{orderUUID}', uuid).replace('{responseType}', paymentProvider);
    return await firstValueFrom(this.getAsync<PaymentRespons>(url, {}, {}, false));
  }

  public async getCustomerWithAddressAsync(id: number) {
    const url = this.URL_GET_CUSTOMER_WITH_ADDRESSES.replace('{id}', id.toString());
    return await firstValueFrom(this.getAsync<any>(url, {}, {}, false));
  }

  public async saveCustomerAddressesAsync(id: number, payload: any) {
    // const url = this.URL_SAVE_CUSTOMER_ADDRESSES.replace('{id}', id.toString());
    return await firstValueFrom(this.postAsync<any>(this.URL_SAVE_CUSTOMER_ADDRESSES, payload, {}, false));
  }

  public getTranslatedValue(products: IProducts[], productId: number, key: string, currentLan: string) {
    const lan = this.LANGUAGE_ENUM[currentLan];
    let product = products.find(prod => prod.id == productId);
    if (lan == 'en' || !product?.productTranslation || product?.productTranslation?.length == 0) {
      return this.getDefaultTranslation(product, key);
    } else {
      const translation = product.productTranslation.find(t => t.language == lan);
      if (translation == null) {
        return this.getDefaultTranslation(product, key);
      }
      return translation.hasOwnProperty(key) ? translation[key] : this.getDefaultTranslation(product, key);
    }
  }

  public getDefaultTranslation(product: IProducts, key: string) {
    return product[key];
  }

  public async recalculateOrderAsync(orderId: number, countryCode: string) {
    const url = this.URL_RECALCULATE_ORDER.replace('{orderId}', orderId.toString()).replace('{countryCode}', countryCode);
    return await firstValueFrom(this.getAsync<any>(url, {}, {}, false));
  }

  public async getOrderPorductImage(moduleId: number, relationId: number) {
    const url = this.URL_GET_ORDER_PRODUCT_IMAGE.replace("{moduleId}", moduleId.toString()).replace("{relationId}", relationId.toString());
    return await firstValueFrom(this.getAsync<any>(url, {}, {}, false));
  }

  public async recalculateOrderPostage(countryCode: string, city: string) {
    const url = this.URL_RECALCULATE_POSTAGE.replace('{countryCode}', countryCode).replace('{city}', city);
    return await firstValueFrom(this.getAsync<any>(url, {}, {}, false));
  }

  public async recalculateOrderPostageRate(postageId: number, orderId: number) {
    const url = this.URL_RECALCULATE_POSTAGE_RATE.replace('{shippingServiceId}', postageId.toString()).replace('{orderId}', orderId.toString());
    return await firstValueFrom(this.postAsync<any>(url, {}, {}, false));
  }

  public async removeAllProductFromOrder(payload: RemoveAllProductPaload) {
    return await firstValueFrom(this.postAsync<any>(this.URL_REMOVE_ALL_PRODUCT_FROM_ORDER, payload, {}, false));
  }

  public async getFeatureCategories() {
    return await firstValueFrom(this.getAsync<any>(this.URL_GET_FEATURED_CATEGORIES, {}, {}, true));
  }

  public async getFeatureGroups() {
    return await firstValueFrom(this.getAsync<any>(this.URL_GET_FEATURED_GROUPS, {}, {}, true));
  }

  public async postAddOrderProductNoteAsync(payload: any) {
    return await firstValueFrom(this.postAsync<any>(this.URL_POST_ADD_ORDER_PRODUCT_NOTE, payload, {}, false));
  }

  public async postAddOrderNoteAsync(payload: any) {
    return await firstValueFrom(this.postAsync<any>(this.URL_POST_ADD_ORDER_NOTE, payload, {}, false));
  }

  public async getChangePaymentTypeAsync(orderId: number, paymentType: number) {
    return await firstValueFrom(this.getAsync<any>(this.URL_GET_CHANGE_PAYMENT_TYPE.replaceAll('{orderId}', orderId.toString()).replaceAll('{paymentType}', paymentType.toString()), {}, {}, false));
  }
}
export interface VendorUser {
  username: string;
}
