import { Component } from '@angular/core';
import { AbstractBaseComponent } from 'src/app/core/class/abstract.base.component';
import { AuthenticationService } from '../authentication.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ApplicationDataService } from 'src/app/core/service/application-data.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { SocialAuthService } from '../social-auth.service';
import { LoginSignupWithFacebookPayload } from '../authentication.model';
import { firstValueFrom } from 'rxjs';
declare const FB: any;

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent extends AbstractBaseComponent{

  public loginForm!: FormGroup;
  public routeMessage: string | null = null;
  public isLoginFaild: boolean = false;
  public isDetailWrong: boolean = false;
  public message: string = '';
  public type: string = '';
  public user: any;
  public loggedIn: boolean;
  private readonly FACEBOOK_APP_ID: string = '121101894426635';
  private readonly FACEBOOK_SECRET: string = 'e89380a49cd48531caf54b0b5f2dd7e9';


  constructor (
    private authenticationService: AuthenticationService,
    private router: Router,
    private appDataService: ApplicationDataService,
    private formBuilder: FormBuilder,
    private activatedRoute: ActivatedRoute,
    private socialAuthService: SocialAuthService,
    private httpClient: HttpClient
  ) {super();}

  ngOnInit(): void {
    if(this.authenticationService.isAuthenticated()) {
      this.router.navigate(['/auth/profile'], {replaceUrl: true})
    }
    this.activatedRoute.queryParams.subscribe((params: any) => {
      if(params.message) {
        this.routeMessage = params.message;
      } else {
        this.routeMessage = null;
      }
      switch (params.type) {
        case 'alert':
          this.type = 'warning';
          break;
        case 'success':
          this.type = 'success';
          break;
        case 'error':
          this.type = 'danger';
          break;
        default:
          this.type = '';
          break;
      }
    })
    this.initForm();
  }

  public async login() {
    try {
      this.httpProcessStart();
      this.isDetailWrong = false;
      this.message = '';
      const credentials: any = this.loginForm.value;
      this.authenticationService
        .login(credentials)
        .subscribe({
          next: async () => {
            await this.appDataService.fetchAppDataAsync();
            if(this.routeMessage == 'Please log in to proceed to checkout.') {
              location.href = '/shop/checkout';
            } else {
              location.href = '/';
            }
            this.httpProcessEnd();
          },
          error: (error: HttpErrorResponse) => {
            if(error.status == 401) {
              this.isDetailWrong = true;
              this.message = error.error.message;
            }
            this.httpProcessEnd();
          }
        });
    } catch (error) {
      this.httpProcessEnd();
      this.isLoginFaild = true;
    }
  }

  private initForm() {
    this.loginForm = this.formBuilder.group({
      Email: ['', [Validators.required]],
      Password: ['', [Validators.required]]
    });
    this.ready = true;
  }

  public async loginWithGoogle() {
    this.socialAuthService.signInWithGoogle().then((googleUSer)=>{
    }).catch(error=>{
      console.log('error is ',error);
    });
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
        if(this.routeMessage == 'Please log in to proceed to checkout.') {
          location.href = '/shop/checkout';
        } else {
          location.href = '/';
        }
      }, {scope: "email"});
      this.httpProcessEnd();
    } catch (error) {
      this.httpProcessEnd();
      this.isLoginFaild = true;
    }
  }


}
