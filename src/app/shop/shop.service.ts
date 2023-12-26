import { Injectable } from '@angular/core';
import { BaseAPIClass } from '../core/class/baseAPI.class';
import { HttpClient } from '@angular/common/http';
import { AuthenticationService } from '../landing/authentication/authentication.service';
import { firstValueFrom } from 'rxjs';
import { Response } from 'src/app/shared/models/response';
import { Address } from '../shared/models/customer-addresses.model';

@Injectable({
  providedIn: 'root'
})
export class ShopService extends BaseAPIClass {
  private readonly URL_CREATE_UPDATE_ADDRESS: string = 'customers-address/update-or-create';
  private readonly URL_GET_CUSTOMER: string = 'customers-by-user-id/{id}/show';
  private readonly URL_GET_CUSTOMER_ADDRESS: string = 'customer-address/{id}/show';
  private readonly URL_GET_CITIES_BY_COUNTRY: string = 'get-cities-by-country/{countryCode}';
  private readonly URL_GET_COUNTRIES: string = 'get-countries'

  constructor(
    protected override httpClient: HttpClient,
    protected authenticationService: AuthenticationService
  ) {
    super(httpClient, authenticationService);
  }


  public async postCreateOrUpdateCustomerAsync(payload: any) {
    return firstValueFrom(this.postAsync<Response>(this.URL_CREATE_UPDATE_ADDRESS, payload, {}, false));
  }

  public async getCustomerAsync(userId: number) {
    return firstValueFrom(this.getAsync<Response>(this.URL_GET_CUSTOMER.replace('{id}', String(userId)), {}, {}, false));
  }

  public async getCustomerAddressAsync(customerId: number) {
    return firstValueFrom(this.getAsync<Address[]>(this.URL_GET_CUSTOMER_ADDRESS.replace('{id}', String(customerId)), {}, {}, false));
  }

  public async getCitiesByCountry(countryCode: string) {
    console.log(countryCode);
    
    return firstValueFrom(this.getAsync<Response>(this.URL_GET_CITIES_BY_COUNTRY.replace('{countryCode}', countryCode), {},{}, false));
  }

  public async getCountry() {
    return firstValueFrom(this.getAsync<Response>(this.URL_GET_COUNTRIES));
  }
}
