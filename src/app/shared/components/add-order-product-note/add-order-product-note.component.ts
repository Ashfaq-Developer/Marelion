import { Component, EventEmitter, Output } from '@angular/core';
import { Vendor } from '../../Vendor';
import { AuthenticationService } from 'src/app/landing/authentication/authentication.service';
import { Router } from '@angular/router';
import { VendorService } from '../../services/vendor.service';
import { ApplicationEventService } from '../../services/applcation-event.service';
import { SharedService } from '../../shared.service';
import { AlertService } from '../../services/alert.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-add-order-product-note',
  templateUrl: './add-order-product-note.component.html',
  styleUrls: ['./add-order-product-note.component.css']
})
export class AddOrderProductNoteComponent extends Vendor{

  public productId: number = null;
  public noteForm: FormGroup = null;
  @Output() public emitData = new EventEmitter();

  constructor(
    protected override authenticationService: AuthenticationService,
    protected override router: Router,
    protected vendorServce: VendorService,
    protected applicationEventService: ApplicationEventService,
    protected override sharedService: SharedService,
    protected override alertService: AlertService,
    private formBuilder: FormBuilder
  ) {
    super(vendorServce, router, applicationEventService, sharedService, alertService, authenticationService);
  }

  ngOnInit() {
  }

  private initForm(note: string = null) {
    this.noteForm = this.formBuilder.group({
      Note: [note != null ? note : '', [Validators.required]],
      OrderId: [this.currentOrder?.id, [Validators.required]],
      ProductId: [this.productId, [Validators.required]]
    });
    this.ready = true;
  }

  public setData(productId: number, note: string = null) {
    this.productId = productId;
    this.loadOrder();
    this.initForm(note);
  }

  public close() {
    this.emitData.emit({name: 'close'});
  }

  public async addOrUpdateNote() {
    try {
      this.httpProcessStart();
      const response = await this.vendorServce.postAddOrderProductNoteAsync(this.noteForm.value);
      this.currentOrder.products.map((product) => {
        if(product.product.id == this.productId) {
          product.notes = this.noteForm.value.Note;
          return;
        }
      });
      this.vendorServce.saveCurrentOrder(this.currentOrder);
      this.emitData.emit({name: 'note-updated'});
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
