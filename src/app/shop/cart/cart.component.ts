import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { AbstractBaseComponent } from 'src/app/core/class/abstract.base.component';
import { ApplicationDataService } from 'src/app/core/service/application-data.service';
import { ApplicationEvent } from 'src/app/core/service/application-event.service';
import { AuthenticationService } from 'src/app/landing/authentication/authentication.service';
import { LocalStorageService } from 'src/app/landing/authentication/local-storage.service';
import { PostageEnum, Vendor } from 'src/app/shared/Vendor';
import { AddOrderProductNoteComponent } from 'src/app/shared/components/add-order-product-note/add-order-product-note.component';
import { GenericEvent } from 'src/app/shared/models/generic-event.model';
import { Product } from 'src/app/shared/models/vendor.model';
import { AlertService } from 'src/app/shared/services/alert.service';
import { ApplicationEventService } from 'src/app/shared/services/applcation-event.service';
import { VendorService } from 'src/app/shared/services/vendor.service';
import { SharedService } from 'src/app/shared/shared.service';
declare const $: any;

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent extends Vendor {

  public cartProducts: Product[] = [];
  public shippingFee: number = 0;
  public total: number = 0;
  public grandTotal: number = 0;
  public tax: number = 0;
  public customerHasAddress = null;
  public modalRef: NgbModalRef = null;
  public noteForm: FormGroup = null;


  constructor(
    private localStorageServce: LocalStorageService,
    private applicationEvent: ApplicationEvent,
    protected override authenticationService: AuthenticationService,
    protected override router: Router,
    protected vendorServce: VendorService,
    protected applicationEventService: ApplicationEventService,
    protected override sharedService: SharedService,
    protected override alertService: AlertService,
    private applicationDataService: ApplicationDataService,
    private modalService: NgbModal,
    private formBuilder: FormBuilder
  ) {
    super(vendorServce, router, applicationEventService, sharedService, alertService, authenticationService);
  }

  ngOnInit() {
    this.applicationEvent.onGenericEvent.subscribe(this.eventHandler.bind(this));
    this.getProfileAddress();
    setTimeout(() => {
      this.getShipingCost();
      this.initForm();
    }, 500)
  }



  private eventHandler(event: GenericEvent) {
    switch (event.name) {
      case 'product-added-to-cart':
        this.getShipingCost();
        break;

      default:
        break;
    }
  }

  public async increaseQuanity(product_: Product, event: any) {
    await this.updateProductQuantity(product_.id, true, event);
    this.getShipingCost();
  }

  public async decreaseQuanity(product_: Product, event: any) {
    await this.updateProductQuantity(product_.id, false, event);
    this.getShipingCost();
  }

  public onChangeQuanity(product_: Product, event: any) {
    let value = event.target.value;
    if(value) {
      this.cartProducts.map((product: Product) => {
        if(product.id == product_.id) {
          if(value && value > 1) {
            product.quantity = Number(value);
          } else {
            event.target.value = 1;
            product.quantity = 1;
          }
        }
        return product;
      });
    }
    this.localStorageServce.setItem('cart', JSON.stringify(this.cartProducts));
    this.getShipingCost();
  }

  private getShipingCost() {
    if(this.productsCount() > 0) {
      this.calculateShippingCost(PostageEnum.DELIVERY_TO_YOUR_DOOR);
    }
  }

  public removeProduct(product_: Product) {
    this.cartProducts = this.cartProducts.filter((product: Product) => {
      if(product.id != product_.id) {
        return product;
      }
    });
    this.localStorageServce.setItem('cart', JSON.stringify(this.cartProducts));
    this.getShipingCost();
  }

  public goToCheckout() {
    if(!this.authenticationService.isAuthenticated()) {
      this.router.navigate(['/auth'], {queryParams: {message: 'Please log in to proceed to checkout.', type: 'alert'}});
    } else {
      this.router.navigate(['/shop/checkout']);
    }
  }

  private async getProfileAddress() {
    let user = await this.applicationDataService.getUser();
    this.customerHasAddress = user.customerDetails.addresses.length > 0;
  }

  public goBack() {
    history.back();
  }

  public addNoteModal(productId: number) {
    let note = null
    this.currentOrder.products.forEach((product) => {
      if(product.product.id == productId) {
        if(product.notes != null || product.notes != '') {
          note = product.notes;
          return;
        }
      }
    });
    this.modalRef = this.modalService.open(AddOrderProductNoteComponent, {
      backdrop: 'static',
      keyboard: false,
      size: 'md',
      fullscreen: 'md',
    });
    const componentInstance = this.modalRef.componentInstance;
    componentInstance.setData(productId, note);
    componentInstance.emitData.subscribe((event: any) => {
      switch(event.name) {
        case 'close':
          this.modalRef.close();
          break;
        case 'note-updated':
          this.loadOrder();
          this.modalRef.close();
          break;
      }
    })
  }

  private initForm() {
    this.noteForm = this.formBuilder.group({
      Note: [this.currentOrder.notes, [Validators.required]],
      OrderId: [this.currentOrder.id, [Validators.required]]
    });
    this.ready = true;
  }

  public async addNote() {
    try {
      this.httpProcessStart();
      const response = await this.vendorServce.postAddOrderNoteAsync(this.noteForm.value);
      this.currentOrder.notes = this.noteForm.value.Note;
      this.vendorServce.saveCurrentOrder(this.currentOrder);
      this.httpProcessEnd();
    } catch (error) {
      this.httpProcessEnd();
      this.alertService.errorMessage("", error);
    }
    console.log('====================================');
    console.log(this.noteForm.value);
    console.log('====================================');
  }

}
