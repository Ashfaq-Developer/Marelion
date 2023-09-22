import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AbstractBaseComponent } from 'src/app/core/class/abstract.base.component';
import { AuthenticationService } from '../authentication.service';
import { HttpErrorResponse } from '@angular/common/http';
import { SocialAuthService } from '../social-auth.service';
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

  constructor (
    private formBuilder: FormBuilder,
    private authenticationService: AuthenticationService,
    private socialAuthService: SocialAuthService
  ) {super();}

  ngOnInit () {
    this.initForm();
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

  public async loginWithGoogle() {
    this.socialAuthService.signInWithGoogle().then((googleUSer)=>{
      console.log('google user',googleUSer );
      const user = googleUSer.getAuthResponse();
      console.log('actual user',user);
    }).catch(error=>{
      console.log('error is ',error);

    });
  }


  public loginWithFacebook() {
    FB.login((response: any) => {
      console.log('====================================');
      console.log(response);
      console.log('====================================');
    });
  }

}
