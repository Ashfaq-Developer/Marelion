import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { BaseAPIClass } from 'src/app/core/class/baseAPI.class';
import { AuthenticationService } from 'src/app/landing/authentication/authentication.service';
import { Address } from 'src/app/shared/models/customer-addresses.model';

@Injectable({
  providedIn: 'root'
})
export class OrderService extends BaseAPIClass{
  private readonly URL_GET_CUSTOMER_ADDRESS: string = 'customer-address/{id}/show';
  private readonly URL_GET_RECENT_ORDER_BY_CUSTOMER_ID: string = 'recent-orders-by-customer/{customerId}';

  constructor(
    protected override httpClient: HttpClient,
    protected authenticationService: AuthenticationService
  ) {
    super(httpClient, authenticationService);
  }

  public async getCustomerAddressAsync(customerId: number) {
    return firstValueFrom(this.getAsync<Address[]>(this.URL_GET_CUSTOMER_ADDRESS.replace('{id}', String(customerId)), {}, {}, false));
  }

  public async getRecentOrdersByCustomerId(customerId: number) {
    const url = this.URL_GET_RECENT_ORDER_BY_CUSTOMER_ID.replace('{customerId}', customerId.toString());
    return await firstValueFrom(this.getAsync<any>(url, {}, {}, true));
  }
}
