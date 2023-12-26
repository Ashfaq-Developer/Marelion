import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AbstractBaseComponent } from 'src/app/core/class/abstract.base.component';
import { AuthenticationService } from '../authentication.service';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { SocialAuthService } from '../social-auth.service';
import { LoginSignupWithFacebookPayload } from '../authentication.model';
import { firstValueFrom } from 'rxjs';
import { ApplicationDataService } from 'src/app/core/service/application-data.service';
import { Router } from '@angular/router';
import { AlertService } from 'src/app/shared/services/alert.service';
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
  public recaptchaStatus = false;
  public store: any = null;

  constructor (
    private formBuilder: FormBuilder,
    private authenticationService: AuthenticationService,
    private socialAuthService: SocialAuthService,
    private httpClient: HttpClient,
    private appDataService: ApplicationDataService,
    private router: Router,
    private alertService: AlertService
  ) {super();}

  ngOnInit () {
    this.getStore();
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
      this.httpProcessStart();
      if (this.recaptchaStatus == false) {
        this.errorsList = ['Please Verify reCaptcha'];
        this.httpProcessEnd();
        return;
      }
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
            this.alertService.sucessMessage("Account Created!", "A verification email has been sent to your email address. Please check your inbox and follow the instructions to complete the verification process")
            this.router.navigate(['/auth']);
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
    if (event.status == "resolve") {
      this.recaptchaStatus = true;
    }
  }

  private async getStore() {
    this.store = await this.appDataService.getUserStore();
  }

}
