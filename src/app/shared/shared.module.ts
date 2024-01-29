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
import { EmptyRouterComponentComponent } from './components/empty-router-component/empty-router-component.component';
import { AddOrderProductNoteComponent } from './components/add-order-product-note/add-order-product-note.component';
import { ReactiveFormsModule } from '@angular/forms';
import { BreadcrumbComponent } from './components/breadcrumb/breadcrumb.component';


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
    CookiesComponent,
    EmptyRouterComponentComponent,
    AddOrderProductNoteComponent,
    BreadcrumbComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule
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
    CookiesComponent,
    EmptyRouterComponentComponent,
    AddOrderProductNoteComponent,
    BreadcrumbComponent
  ]
})
export class SharedModule { }
