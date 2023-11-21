import { NgModule } from '@angular/core';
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



@NgModule({
  declarations: [
    LoginComponent,
    ProfileComponent,
    SignUpComponent,
    EmailAutoVerificationComponent,
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    SharedModule,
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
      },
    ])
  ]
})
export class AuthenticationModule { }
