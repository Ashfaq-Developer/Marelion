import { Component, EventEmitter } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { AbstractBaseComponent } from 'src/app/core/class/abstract.base.component';
import { Address } from 'src/app/shared/models/customer-addresses.model';
import { Response } from 'src/app/shared/models/response';
import { COUNTRIES } from 'src/app/shared/models/vendor.model';
import { AlertService } from 'src/app/shared/services/alert.service';
import { ShopService } from '../shop.service';
import { ApplicationDataService } from 'src/app/core/service/application-data.service';

@Component({
  selector: 'app-create-addresses',
  templateUrl: './create-addresses.component.html',
  styleUrls: ['./create-addresses.component.css']
})
export class CreateAddressesComponent extends AbstractBaseComponent{
  public addressForm: FormGroup;
  public customer: any = null;
  public address: Address = null;
  public emitData = new EventEmitter();
  public countries = COUNTRIES;

  constructor(
    private formBuilder: FormBuilder,
    private alertService: AlertService,
    private ShopService: ShopService,
    private applicationDataService: ApplicationDataService,
  ){
    super();
  }

  ngOnInit(): void {
    this.getCustomerDetails();
  }






  public initForm() {
    console.log("hgh hy",this.address)
    this.addressForm = this.formBuilder.group({
      Name: [this.customer?.firstName+" Cusotmer", [Validators.required]],
      CustomerId: [this.customer?.id, [Validators.required]],
      FirstName: [this.customer?.firstName , [Validators.required]],
      LastName: [this.customer?.lastName, [Validators.required]],
      Address_3: [!!this.address?this.address.address_3:'', []],
      Address_2: [!!this.address?this.address.address_2:'', [Validators.required]],
      Mobile: [this.customer?.mobile, []],
      Note: [!!this.address?this.address.note:''],
      City: [!!this.address?this.address.city:'', Validators.required],
      PostCode: [this.address?this.address.postCode:'', Validators.required],
      IsDefaultAddress: [!!this.address?this.address.isDefaultAddress:true],
      IsBillingAddress: [!!this.address?this.address.isBillingAddress:true],
      Country: [!!this.address?this.address.country:'', [Validators.required]],
    });
    console.log('ready');
    
    this.ready = true;
    if(this.address != null) {
      this.addressForm.addControl('Id',new FormControl(this.address?.id));
      this.addressForm.updateValueAndValidity();
    }
  }

  public close() {
    this.emitData.emit({ name: 'close' });
  }

  public async CreateOrUpdateAddress() {
    try {
      this.httpProcessStart();
      const payload = this.addressForm.value;
      const response: Response = await this.ShopService.postCreateOrUpdateCustomerAsync(payload);
      this.alertService.sucessMessage("Success", response.message);
      this.emitData.emit({name: "address-update"});
      this.httpProcessEnd();
      console.log(this.addressForm.value);
    } catch (error) {
      this.alertService.errorMessage("Failed", error.error.message);
    }
  }

  private async getCustomerDetails() {
    try {
      let userId = (await this.applicationDataService.getUser()).id;
      const response: Response = await this.ShopService.getCustomerAsync(userId);
      this.customer = response.data[0];
      this.initForm();
    } catch (error) {

    }
  }

  public setData(data: Address) {
    console.log(data)
    this.address = data;
    this.getCustomerDetails();
    this.initForm();
  }

}
