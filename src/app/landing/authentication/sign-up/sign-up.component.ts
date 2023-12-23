import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AbstractBaseComponent } from 'src/app/core/class/abstract.base.component';
import { AuthenticationService } from '../authentication.service';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { SocialAuthService } from '../social-auth.service';
import { LoginSignupWithFacebookPayload } from '../authentication.model';
import { firstValueFrom } from 'rxjs';
import { ApplicationDataService } from 'src/app/core/service/application-data.service';
declare const FB: any;

@Component({
  selector: 'app-sign-up',
  templateUrl: './sign-up.component.html',
  styleUrls: ['./sign-up.component.css']
})
export class SignUpComponent extends AbstractBaseComponent {

  public signupForm: FormGroup;
  public isUserExists: boolean = false;
  public isSignupFailed: boolean = false;
  public isSignSuccess: boolean = false;
  public registerEmail: string = '';
  public recaptchaStatus = false

  constructor (
    private formBuilder: FormBuilder,
    private authenticationService: AuthenticationService,
    private socialAuthService: SocialAuthService,
    private httpClient: HttpClient,
    private appDataService: ApplicationDataService,
  ) {super();}

  ngOnInit () {
    this.initForm();
    this.socialAuthService.initGoogleAuthButton();
  }

  private initForm() {
    this.signupForm = this.formBuilder.group({
      FirstName: ['', [Validators.required]],
      LastName: ['', [Validators.required]],
      Email: ['', [Validators.required]],
      Password: ['', [Validators.required]],
      ConfirmationPassword: ['', [Validators.required]],
      IsCustomer: [true, [Validators.required]]
    });
    this.ready = true;
  }

  public async signup() {
    try {
      if (this.recaptchaStatus) {
        return this.errorsList = ['Please Verify reCaptcha'];
      }
      this.httpProcessStart();
      this.isSignupFailed = false;
      this.isUserExists = false;
      this.isSignSuccess = false;
      const payload: any = this.signupForm.value;
      this.authenticationService
        .signup(payload)
        .subscribe({
          next: async () => {
            this.isSignSuccess = true;
            this.registerEmail = payload.Email;
            this.httpProcessEnd();
          },
          error: async (error: HttpErrorResponse ) => {
            if(error.status == 409) {
              this.isUserExists = true;
            } else if(error.status == 500) {
              this.isSignupFailed = true;
            }
            this.httpProcessEnd();
          }
        });
    } catch (error) {
      this.httpProcessEnd();
      this.isSignupFailed = true;
    }
  }


  public async loginWithFacebook() {
    try {
      this.httpProcessStart();
      FB.login(async (response: any) => {
        const meResponse: any = await firstValueFrom(this.httpClient.get("https://graph.facebook.com/me?fields=first_name,last_name,email,id&access_token=" + response.authResponse.accessToken));
        const payload: LoginSignupWithFacebookPayload = {
          facebookId: response.authResponse.userID,
          facebookToken: response.authResponse.accessToken,
          email: meResponse.email,
          lastName: meResponse.last_name,
          firstName: meResponse.first_name
        }
        const userResponse: any = await this.socialAuthService.loginSignupWithFacebook(payload);
        this.authenticationService.setCredentials(userResponse);
        await this.appDataService.fetchAppDataAsync();
        location.href = '/';
      }, {scope: "email"});
      this.httpProcessEnd();
    } catch (error) {
      this.httpProcessEnd();
    }
  }

  public goBack() {
    history.back();
  }

  public recaptchaConfirmed(event: any) {
    if (event.name == 'resolved' && event.payload != null) {
      this.recaptchaStatus = false;
    }
  }

}
