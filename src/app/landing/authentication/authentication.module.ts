import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoginComponent } from './login/login.component';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from 'src/app/shared/shared.module';
import { ProfileComponent } from './profile/profile.component';
import { AuthenticationGuard } from 'src/app/core/service/authentication.guard';
import { SignUpComponent } from './sign-up/sign-up.component';
import { EmailAutoVerificationComponent } from './email-auto-verification/email-auto-verification.component';
import { HomeComponent } from '../home/home/home.component';
import { RecaptchaComponent } from './recaptcha/recaptcha.component';
import { NgxCaptchaModule } from 'ngx-captcha';



@NgModule({
  declarations: [
    LoginComponent,
    ProfileComponent,
    SignUpComponent,
    EmailAutoVerificationComponent,
    RecaptchaComponent,
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    SharedModule,
    NgxCaptchaModule,
    RouterModule.forChild([
      {
        path: '',
        component: LoginComponent
      },
      {
        path: 'signup',
        component: SignUpComponent
      },
      {
        path: 'profile',
        canActivate: [AuthenticationGuard],
        component: ProfileComponent
      },
      {
        path: 'email/confirm/:token',
        component: EmailAutoVerificationComponent
      },
      {
        path: 'home',
        component: HomeComponent
      }
    ])
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class AuthenticationModule { }
