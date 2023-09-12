import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';
import { AbstractBaseComponent } from 'src/app/core/class/abstract.base.component';
import { RecordState } from 'src/app/shared/models/record-state';
import { COUNTRIES, CustomerAddress } from 'src/app/shared/models/vendor.model';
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
  public createAddressesForm: any;
  public selectedAddressName = '';
  public countries = COUNTRIES;

  constructor(
    private vendorService: VendorService,
    private formBuidler: FormBuilder,
  ) {super();}

  ngOnInit() {
  }

  public initForm(model: CustomerAddress = null, customerId_:number) {
    this.addressForm = this.formBuidler.group({

      customerId: [customerId_, [Validators.required]],
      name: [this.getValue(model, 'name', 'home'), [Validators.required]],
      building: [this.getValue(model, 'building', ''), []],
      street: [this.getValue(model, 'street', ''), [ Validators.required]],
      postCode: [this.getValue(model, 'postCode', ''), [Validators.required]],
      city: [this.getValue(model, 'city', ''), [Validators.required]],
      province: [this.getValue(model, 'province', ''), [Validators.required]],
      area: [this.getValue(model, 'area', ''), [Validators.required]],
      country: [this.getValue(model, 'country', ''), [Validators.required]],
      flat: [this.getValue(model, 'flat', ''), []],
      isDefaultAddress: [this.getValue(model, 'isDefaultAddress', true), []],
    });
    this.changeAddressName(this.getValue(model, 'name', 'home'));
    this.ready = true;
  }

  public setData(address: CustomerAddress, customerId: number) {
    this.recordState = RecordState.Update;
    this.data = address;
    this.initForm(address, customerId);
    if(address) {
      this.addressForm.addControl('id', new FormControl(address.id, Validators.required))
    }
  }

  public close() {
    this.emitData.emit({ name: 'close' });
  }

  public changeAddressName(name:string) {
    this.selectedAddressName = name;
    this.addressForm.controls['name'].setValue(name);
  }

  public saveChanges() {
    try {
      this.httpProcessStart();
      this.vendorService.saveCustomerAddressesAsync(this.addressForm.value.customerId, this.addressForm.value).then((response) => {
        this.httpProcessEnd();
      this.emitData.emit({ name: 'changes-save' });
      }, (error) => {
        this.httpProcessEnd();
      });
    } catch (error) {
      this.httpProcessEnd();
    }
  }
}
