import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SharedService } from 'src/app/shared/shared.service';
import { LocalStorageService } from '../../authentication/local-storage.service';
import { Vendor } from 'src/app/shared/Vendor';
import { AlertService } from 'src/app/shared/services/alert.service';
import { VendorService } from 'src/app/shared/services/vendor.service';
import { ApplicationEventService } from 'src/app/shared/services/applcation-event.service';
import { AuthenticationService } from '../../authentication/authentication.service';

@Component({
  selector: 'app-payment-component',
  templateUrl: './payment-component.component.html',
  styleUrls: ['./payment-component.component.css']
})
export class PaymentComponent extends Vendor {
  private readonly VENDOR_ORDER: string = "VENDOR_ORDER";
  public paymentProcessed: boolean = false;
  public uuid: string;

  constructor(
    protected override sharedService: SharedService,
    private activatedRoute: ActivatedRoute,
    private localStorageService: LocalStorageService,
    protected override alertService: AlertService,
    protected override vendorService: VendorService,
    protected override router: Router,
    protected applicationEventService: ApplicationEventService,
    protected authenticationSercvice: AuthenticationService
  ) {
    super(vendorService, router, applicationEventService, sharedService, alertService, authenticationSercvice);
  }

  ngOnInit() {
    const params = this.activatedRoute.snapshot.params;
    if (params != null) {
      this.uuid = params['uuid'];
      this.initiatePayment(params['uuid'], params['type'])
    }
  }

  public async initiatePayment(uuid: string, status: string) {
    try {
      this.loadingStart();
      const response:any = await this.vendorService.processPaymentAsync(uuid, status);
      if(response.success == true) {
        this.paymentProcessed = true;
        this.clearOrder();
      } else {
        this.alertService.errorMessage("Payment Failed!", response?.actualResponse?.message);
        this.router.navigate(['/shop/checkout']);
      }
      this.loadingFinished();
    } catch (error) {
      this.alertService.errorMessage("Payment Failed!", "Payment transaction failed. Try again!");
      this.router.navigate(['/shop/checkout']);
    }
  }

  private clearOrder() {
    this.localStorageService.clearItem(this.VENDOR_ORDER);
    this.eventService.fireGenericEvent({ name: 'payment-success-reset-order' });
  }

  public goBack() {
    history.back();
  }
}
