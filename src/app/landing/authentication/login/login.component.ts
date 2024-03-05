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
import { SharedService } from 'src/app/shared/shared.service';
import { ActionHistoryEnum } from 'src/app/shared/models/action-history-enum';
declare const FB: any;
declare const google: any;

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
  private readonly FACEBOOK_APP_ID: string = '692921015698151';
  private readonly FACEBOOK_SECRET: string = '297706b4711c0bd75688dd842de6b91b';
  public passwordFieldState: any = {
    visibleField1: false,
    visibleField2: false,
    visibleField3: false,
  };
  public readonly Field1 = 'visibleField1';
  public store: any = null;


  constructor (
    private authenticationService: AuthenticationService,
    private router: Router,
    private appDataService: ApplicationDataService,
    private formBuilder: FormBuilder,
    private activatedRoute: ActivatedRoute,
    private socialAuthService: SocialAuthService,
    private httpClient: HttpClient,
    private sharedService: SharedService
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
    });
    this.getStore();
    this.initForm();
    setTimeout(()=> {
      this.socialAuthService.initGoogleAuthButton();
    }, 500)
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
            await this.addLoginToActionHistory();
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

  public goBack() {
    history.back();
  }

  public getInputType(key: string) {
    if (this.passwordFieldState.hasOwnProperty(key) && !!this.passwordFieldState[key]) {
      return 'text';
    } else {
      return 'password';
    }
  }

  public showPassword(key: any) {
    this.passwordFieldState[key] = !this.passwordFieldState[key];
  }

  public getIcon(key: string) {
    if (this.passwordFieldState.hasOwnProperty(key) && !!this.passwordFieldState[key]) {
      return 'fa fa-eye-slash';
    } else {
      return 'fa fa-eye';
    }
  }

  private async getStore() {
    this.store = await this.appDataService.getUserStore();
  }
  public async addLoginToActionHistory() {
    await this.sharedService.addToCustomerActionHistory({action:ActionHistoryEnum.LoggedIn});
  }


}
