import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ApplicationDataService } from 'src/app/core/service/application-data.service';
import { AuthenticationService } from 'src/app/landing/authentication/authentication.service';
import { Vendor } from 'src/app/shared/Vendor';
import { Order } from 'src/app/shared/models/vendor.model';
import { AlertService } from 'src/app/shared/services/alert.service';
import { ApplicationEventService } from 'src/app/shared/services/applcation-event.service';
import { VendorService } from 'src/app/shared/services/vendor.service';
import { OrderService } from '../order.service';
import { Customer } from 'src/app/shared/models/authentication.model';
import { Address } from 'src/app/shared/models/customer-addresses.model';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { SharedService } from 'src/app/shared/shared.service';

@Component({
  selector: 'app-my-orders',
  templateUrl: './my-orders.component.html',
  styleUrls: ['./my-orders.component.css']
})
export class MyOrdersComponent extends Vendor{
  public customer: Customer = null;
  public recentOrders: Order[] = [];
  public loadingCustomer: boolean = false;
  addressService: any;


  constructor(
    private applicationDataService: ApplicationDataService,
    protected override router: Router,
    protected override vendorService: VendorService,
    protected override eventService: ApplicationEventService,
    protected override authenticationService: AuthenticationService,
    protected modalService: NgbModal,
    protected override alertService: AlertService,
    private orderService: OrderService,
    protected override sharedService: SharedService
  ){
    super(vendorService, router, eventService, sharedService, alertService, authenticationService);
  }

  ngOnInit(){
    this.getCustomerDetails();
    this.getRecentOrders();
  }

  public async getRecentOrders() {
    this.httpProcessStart();
    try {
      const user = await this.applicationDataService.getUser();
      if (user != null) {
        const customer: Customer = await this.applicationDataService.getCustomerProfile(user.id);
        if (customer == null) {
          this.httpProcessEnd();
          return
        }
        const response: any = await this.orderService.getRecentOrdersByCustomerId(customer.id);
        if (response?.orders != null && response?.orders?.length > 0) {
          this.recentOrders = response.orders;
        } else {
          this.recentOrders = [];
        }
      }
      this.httpProcessEnd();
    } catch (error) {
      this.httpProcessEnd();
    }
  }

  private async getCustomerDetails() {
    try {
      this.loadingCustomer = true;
      let userId = (await this.applicationDataService.getUser()).id;
      this.customer = await this.applicationDataService.getCustomerProfile(userId);
      this.loadingCustomer = false;
    } catch (error) {
      this.loadingCustomer = false;
    }
  }

  
}
