import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AbstractBaseComponent } from 'src/app/core/class/abstract.base.component';
import { VendorService } from 'src/app/shared/services/vendor.service';

@Component({
  selector: 'app-create-update-address',
  templateUrl: './create-update-address.component.html',
  styleUrls: ['./create-update-address.component.css']
})
export class CreateUpdateAddressComponent extends AbstractBaseComponent {

  public addressForm:  FormGroup;

  constructor(
    private vendorService: VendorService,
    private formBuidler: FormBuilder
  ) {super();}

  ngOnInit() {

  }

  public intiForm() {
    this.addressForm = this.formBuidler.group({
      name: ['', [Validators.required]],

    });
  }
}
