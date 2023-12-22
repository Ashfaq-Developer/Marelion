import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { LandingWrapperComponent } from './landing-wrapper/landing-wrapper.component';
import { SharedModule } from '../shared/shared.module';
import { ContactComponent } from './contact/contact.component';
import { AboutComponent } from './authentication/about/about.component';
import { CookiesComponent } from './cookies/cookies.component';
import { TermsOfUseComponent } from './terms-of-use/terms-of-use.component';
import { PrivacyPolicyComponent } from './privacy-policy/privacy-policy.component';
import { SecurityComponent } from './security/security.component';
import { EmptyRouterComponentComponent } from '../shared/components/empty-router-component/empty-router-component.component';
import { ReactiveFormsModule } from '@angular/forms';



@NgModule({
  declarations: [LandingWrapperComponent, ContactComponent, AboutComponent, CookiesComponent, TermsOfUseComponent, PrivacyPolicyComponent, SecurityComponent],
  imports: [
    CommonModule,
    SharedModule,
    ReactiveFormsModule,
    RouterModule.forChild([
      {
        path: '',
        loadChildren: () => import('./home/home.module').then(m => m.HomeModule),
        component: LandingWrapperComponent
      },
      {
        path: 'auth',
        loadChildren: () => import('./authentication/authentication.module').then(m => m.AuthenticationModule),
        component: EmptyRouterComponentComponent
      },
      {
        path: 'contact',
        component: ContactComponent
      },
      {
        path: 'about-us',
        component: AboutComponent
      },
      {
        path: 'cookies',
        component: CookiesComponent
      },
      {
        path: 'terms-of-use',
        component: TermsOfUseComponent
      },
      {
        path: 'privacy-and-personal-data-protection',
        component: PrivacyPolicyComponent
      },
      {
        path: 'transaction-security',
        component: SecurityComponent
      }
    ])
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class LandingModule { }
