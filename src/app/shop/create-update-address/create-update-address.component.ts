import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';
import { AbstractBaseComponent } from 'src/app/core/class/abstract.base.component';
import { RecordState } from 'src/app/shared/models/record-state';
import { CustomerAddress } from 'src/app/shared/models/vendor.model';
import { VendorService } from 'src/app/shared/services/vendor.service';

@Component({
  selector: 'app-create-update-address',
  templateUrl: './create-update-address.component.html',
  styleUrls: ['./create-update-address.component.css']
})
export class CreateUpdateAddressComponent extends AbstractBaseComponent {
  @Output() emitData = new EventEmitter();
  public addressForm:  FormGroup;
  public data: any;
  createAddressesForm: any;

  constructor(
    private vendorService: VendorService,
    private formBuidler: FormBuilder,
  ) {super();}

  ngOnInit() {
    this.initForm()
  }

  public initForm(model: CustomerAddress = null, customerId:number=null) {
    this.addressForm = this.formBuidler.group({
      name: [this.getValue(model, 'name', ''), [Validators.required]],
      building: [this.getValue(model, 'building', ''), []],
      street: [this.getValue(model, 'street', ''), []],
      postCode: [this.getValue(model, 'postCode', ''), [Validators.required]],
      city: [this.getValue(model, 'city', ''), [Validators.required]],
      province: [this.getValue(model, 'province', ''), [Validators.required]],
      area: [this.getValue(model, 'area', ''), [Validators.required]],
      country: [this.getValue(model, 'country', ''), [Validators.required]],
      address: [this.getValue(model, 'address', ''), [Validators.required]],
      flat: [this.getValue(model, 'flat', ''), []],
      number: [this.getValue(model, 'number', ''), [Validators.required]],
      landmark: [this.getValue(model, 'landmark', ''), [Validators.required]],
      isDefaultAddress: [this.getValue(model, 'isDefaultAddress', false), []],
    });
    this.ready = true;
  }

  public setData(address: CustomerAddress) {
    this.recordState = RecordState.Update;
    this.data = address;
    this.initForm(address, address.customerId);
    this.createAddressesForm.addControl('id', new FormControl(address.id, Validators.required))
  }

  public close() {
    this.emitData.emit({ name: 'close' });
  }
}
