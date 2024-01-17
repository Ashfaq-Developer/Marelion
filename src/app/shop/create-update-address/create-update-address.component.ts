import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, FormControl, Validators } from '@angular/forms';
import { AbstractBaseComponent } from 'src/app/core/class/abstract.base.component';
import { RecordState } from 'src/app/shared/models/record-state';
import { COUNTRIES, CustomerAddress } from 'src/app/shared/models/vendor.model';
import { VendorService } from 'src/app/shared/services/vendor.service';
import { ShopService } from '../shop.service';
import { ApplicationDataService } from 'src/app/core/service/application-data.service';
import { Customer } from 'src/app/shared/models/authentication.model';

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
  public cityByCountry: any[];
  public getCountry: any[];
  public customer: Customer = null;

  constructor(
    private vendorService: VendorService,
    private formBuidler: FormBuilder,
    private shopService: ShopService,
    private applicationData: ApplicationDataService
  ) {super();}

  ngOnInit() {
    this.getCountries()
  }

  public initForm(model: CustomerAddress = null, customerId_:number) {
    this.addressForm = this.formBuidler.group({

      customerId: [customerId_, [Validators.required]],
      name: [this.getValue(model, 'name', 'home'), [Validators.required]],
      // building: [this.getValue(model, 'building', ''), []],
      address_2: [this.getValue(model, 'address_2', ''), [ Validators.required]],
      postCode: [this.getValue(model, 'postCode', ''), [Validators.required]],
      city: [this.getValue(model, 'city', ''), [Validators.required]],
      building: [this.getValue(model, 'building', ''), [Validators.required]],
      area: [this.getValue(model, 'area', ''), [Validators.required]],
      country: [this.getValue(model, 'country', ''), [Validators.required]],
      flat: [this.getValue(model, 'flat', ''), []],
      mobile: [this.getValue(model, 'mobile', this.customer?.mobile), [Validators.required]],
      isDefaultAddress: [this.getValue(model, 'isDefaultAddress', true), []]
    });
    this.changeAddressName(this.getValue(model, 'name', 'home'));
    this.ready = true;
  }

  public setData(address: CustomerAddress = null, customerId: number) {
    this.getCustomerDetails();
    this.initForm(address, customerId);
    if(address != null) {
      this.recordState = RecordState.Update;
      this.data = address;
      this.getCitiesByCountry(this.data.country);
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
        this.emitData.emit({ name: 'address-update' });
      }, (error) => {
        this.httpProcessEnd();
      });
    } catch (error) {
      this.httpProcessEnd();
    }
  }

  public onChangeCountry(event:any){
    console.log(event.target.value);
    this.getCitiesByCountry(event.target.value);
  }

  private async getCitiesByCountry(countryCode: string) {
    const response: any = await this.shopService.getCitiesByCountry(countryCode);
    this.cityByCountry = response.cities;
  }

  public async getCountries(){
    const response: any = await this.shopService.getCountry();
    this.getCountry = response.countriesOnly;

  }

  private async getCustomerDetails() {
    this.customer = (await this.applicationData.getUser())?.customerDetails;
  }
}
