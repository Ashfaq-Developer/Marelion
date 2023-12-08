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
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { SharedService } from 'src/app/shared/shared.service';
import { environment } from '@env/environment';
import { InvoiceDownloadOptions } from 'src/app/shared/models/orders.modal';
import { HttpClient } from '@angular/common/http';
import { ViewOrderComponent } from '../view-order/view-order.component';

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
  public bsModalRef: NgbModalRef;


  constructor(
    private applicationDataService: ApplicationDataService,
    protected override router: Router,
    protected override vendorService: VendorService,
    protected override eventService: ApplicationEventService,
    protected override authenticationService: AuthenticationService,
    protected modalService: NgbModal,
    protected override alertService: AlertService,
    private orderService: OrderService,
    protected override sharedService: SharedService,
    protected http: HttpClient
  ){
    super(vendorService, router, eventService, sharedService, alertService, authenticationService);
  }

  ngOnInit(){
    this.getCustomerDetails();
    this.getRecentOrders();
  }

  public async getRecentOrders() {
    this.loadingStart();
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
      this.loadingFinished();
    } catch (error) {
      this.loadingFinished();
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

  public downloadInvoice(invoiceId) {
    try {
      this.httpProcessStart();
      const options: InvoiceDownloadOptions = {
        includeThumbnails: false,
    };
      this.http.post(environment.serverUrl + `invoice/download`, {invoiceId, options}, {
        headers: this.sharedService.getAuthHeaders(),
        responseType: 'arraybuffer'
      }).subscribe(response => {
        const blob = new Blob([response], { type: 'application/pdf' });
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `INVOICE-${invoiceId}.pdf`;
        link.click();
        window.URL.revokeObjectURL(url);
      });
      this.httpProcessEnd();
    } catch (error) {
      console.log(error);
      this.httpProcessEnd();

    }
  }

  public viewInvoice(invoiceId: number) {
    this.bsModalRef = this.modalService.open(ViewOrderComponent, {
      backdrop: 'static',
      keyboard: false,
      size: 'xl'
    });
    const comp = this.bsModalRef.componentInstance;
    comp.setData(invoiceId);
    comp.emitData.subscribe(event => {
      switch (event.name) {
        case 'close':
          this.bsModalRef.close();
          break;
      }
    })
  }


}
