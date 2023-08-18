import { Component } from '@angular/core';
import { AbstractBaseComponent } from 'src/app/core/class/abstract.base.component';
import { LocalStorageService } from '../local-storage.service';
import { Router } from '@angular/router';
import { ApplicationDataService } from 'src/app/core/service/application-data.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent extends AbstractBaseComponent {
  public profile: any = null;
  public profileForm: FormGroup;

  constructor (
    private localstorageService: LocalStorageService,
    private applicationDataService: ApplicationDataService,
    private formBuilder: FormBuilder
  ) {
    super();
  }

  ngOnInit() {
    this.getCurrentProfile();
  }

  public logout() {
    this.localstorageService.clearItem('credentials');
    location.href = '/';
  }

  public async getCurrentProfile() {
    this.profile = await this.applicationDataService.getUser();
    this.initForm();
  }

  private initForm() {
    this.profileForm = this.formBuilder.group({
      firstName: [this.profile.firstName, [Validators.required]],
      lastName: [this.profile.lastName, [Validators.required]],
      email: [this.profile.email, [Validators.required]],
    });
    this.ready = true;
  }



}
