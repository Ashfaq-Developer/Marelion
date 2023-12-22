import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AbstractBaseComponent } from 'src/app/core/class/abstract.base.component';
import { Response } from 'src/app/shared/models/response';
import { AlertService } from 'src/app/shared/services/alert.service';
import { SharedService } from 'src/app/shared/shared.service';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent extends AbstractBaseComponent {

  public contactForm: FormGroup;

  constructor(
    private formBuilder: FormBuilder,
    private alertService: AlertService,
    private sharedService: SharedService
  ){super();}

  ngOnInit() {
    this.initForm();
  }

  private initForm() {
    this.contactForm = this.formBuilder.group({
      firstName: ['', [Validators.required]],
      lastName: ['', [Validators.required]],
      email: ['', [Validators.required]],
      subject: ['', [Validators.required]],
      message: ['', [Validators.required]]
    });
    this.ready = true;
  }

  public async sendContactRequest() {
    try {
      this.httpProcessStart();
      if(!this.contactForm.valid) {
        this.alertService.warningMessage('Form Incomplete', "Please fill required fields.");
        this.httpProcessEnd();
        return;
      }
      const response: Response = await this.sharedService.asyncMessageRequestToStoreManager(this.contactForm.value);
      this.alertService.sucessMessage('Request Sent!', response.message);
      this.initForm();
      this.httpProcessEnd();
    } catch(error) {
      console.log(error);
      this.httpProcessEnd();
    }
  }

}
