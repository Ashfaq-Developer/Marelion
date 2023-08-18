import { Component } from '@angular/core';
import { AbstractBaseComponent } from 'src/app/core/class/abstract.base.component';
import { AuthenticationService } from '../authentication.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ApplicationDataService } from 'src/app/core/service/application-data.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LocalStorageService } from '../local-storage.service';
declare const $: any;

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent extends AbstractBaseComponent{

  public currentTab = 'login-link';
  public loginForm!: FormGroup;
  public signupForm!: FormGroup;
  public routeMessage: string | null = null;
  public loginFaild: boolean = false;
  public signupFaild: boolean = false;

  constructor (
    private authenticationService: AuthenticationService,
    private router: Router,
    private appDataService: ApplicationDataService,
    private formBuilder: FormBuilder,
    private activatedRoute: ActivatedRoute,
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
    })
    this.initForm();
  }

  public changeTab(tabLink: string) {
    $('.tab-button').removeClass('active');
    $('#'+tabLink).addClass('active');
    this.currentTab = tabLink;
    this.initForm();
  }

  public async login() {
    try {
      this.httpProcessStart();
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
          error: () => {
            this.httpProcessEnd();
          }
        });
    } catch (error) {
      this.httpProcessEnd();
      this.loginFaild = true;
    }
  }

  private initForm() {
    this.ready = false;
    if(this.currentTab == 'login-link') {
      this.loginForm = this.formBuilder.group({
        Email: ['', [Validators.required]],
        Password: ['', [Validators.required]]
      });
    } else {
      this.signupForm = this.formBuilder.group({
        FirstName: ['', [Validators.required]],
        LastName: ['', [Validators.required]],
        Email: ['', [Validators.required]],
        Password: ['', [Validators.required]],
        ConfirmationPassword: ['', [Validators.required]]
      });
    }
    this.ready = true;
  }

  public async signup() {
    try {
      this.httpProcessStart();
      const payload: any = this.signupForm.value;
      this.authenticationService
        .signup(payload)
        .subscribe({
          next: async () => {
            await this.appDataService.fetchAppDataAsync();
            this.router.navigate([''], {
              replaceUrl: true
            });
            this.httpProcessEnd();
          },
          error: () => {
            this.httpProcessEnd();
          }
        });
    } catch (error) {
      this.httpProcessEnd();
      this.signupFaild = true;
    }
  }
}
