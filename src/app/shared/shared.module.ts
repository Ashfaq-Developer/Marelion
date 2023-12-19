import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LandingHeaderComponent } from './components/landing-header/landing-header.component';
import { LandingFooterComponent } from './components/landing-footer/landing-footer.component';
import { RouterModule } from '@angular/router';
import { FormErrorWrapperComponent } from './components/form-error-wrapper/form-error-wrapper.component';
import { TruncatePipe } from './pipes/truncate.pipe';
import { LoaderComponent } from './components/loader/loader.component';
import { ProductComponent } from './components/product/product.component';
import { MobileMenuComponent } from './components/mobile-menu/mobile-menu.component';
import { AutoFocusDirective } from './components/directives/auto-focus.directive';
import { CookiesComponent } from './components/cookies/cookies.component';


@NgModule({
  declarations: [
    LandingHeaderComponent,
    LandingFooterComponent,
    FormErrorWrapperComponent,
    TruncatePipe,
    LoaderComponent,
    ProductComponent,
    MobileMenuComponent,
    AutoFocusDirective,
    CookiesComponent
  ],
  imports: [
    CommonModule,
    RouterModule
  ],
  exports: [
    LandingHeaderComponent,
    LandingFooterComponent,
    FormErrorWrapperComponent,
    TruncatePipe,
    LoaderComponent,
    ProductComponent,
    MobileMenuComponent,
    AutoFocusDirective,
    CookiesComponent
  ]
})
export class SharedModule { }
