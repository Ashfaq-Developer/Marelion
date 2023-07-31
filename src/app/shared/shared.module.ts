import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LandingHeaderComponent } from './components/landing-header/landing-header.component';
import { LandingFooterComponent } from './components/landing-footer/landing-footer.component';
import { RouterModule } from '@angular/router';
import { FormErrorWrapperComponent } from './components/form-error-wrapper/form-error-wrapper.component';



@NgModule({
  declarations: [
    LandingHeaderComponent,
    LandingFooterComponent,
    FormErrorWrapperComponent
  ],
  imports: [
    CommonModule,
    RouterModule
  ],
  exports: [
    LandingHeaderComponent,
    LandingFooterComponent,
    FormErrorWrapperComponent
  ]
})
export class SharedModule { }
