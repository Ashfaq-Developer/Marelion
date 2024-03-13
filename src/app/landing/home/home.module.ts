import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HomeComponent } from './home/home.component';
import { RouterModule } from '@angular/router';
import { ProductsComponent } from './products/products.component';
import { SingleProductComponent } from './single-product/single-product.component';
import { SharedModule } from 'src/app/shared/shared.module';
import { CategoriesComponent } from './categories/categories.component';
import { PaymentComponent } from './payment/payment-component.component';
import { ProductSearchComponent } from './product-search/product-search.component';
import { NgxPaginationModule } from 'ngx-pagination';
import { ContactComponent } from '../contact/contact.component';
import { AboutComponent } from '../authentication/about/about.component';
import { CookiesComponent } from '../cookies/cookies.component';
import { TermsOfUseComponent } from '../terms-of-use/terms-of-use.component';
import { PrivacyPolicyComponent } from '../privacy-policy/privacy-policy.component';
import { SecurityComponent } from '../security/security.component';
import { ShippingCostComponent } from '../shipping-cost/shipping-cost.component';


@NgModule({
  declarations: [
    HomeComponent,
    ProductsComponent,
    SingleProductComponent,
    CategoriesComponent,
    PaymentComponent,
    ProductSearchComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    NgxPaginationModule,
    RouterModule.forChild([
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
      },
      {
        path: 'home',
        component: HomeComponent
      },
      {
        path: 'products',
        component: ProductsComponent
      },
      {
        path: 'single-product/:id',
        component: SingleProductComponent
      },
      {
        path: 'search',
        component: ProductSearchComponent
      },
      {
        path: 'categories',
        component: CategoriesComponent
      },
      {
        path: 'payment/check/:uuid/:type',
        component: PaymentComponent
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
      },
      {
        path: 'shipping-cost',
        component: ShippingCostComponent
      }
    ])
  ]
})
export class HomeModule { }
