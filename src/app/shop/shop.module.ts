import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CheckoutComponent } from './checkout/checkout.component';
import { RouterModule } from '@angular/router';
import { CartComponent } from './cart/cart.component';
import { SharedModule } from '../shared/shared.module';
import { ProfileComponent } from './profile/profile.component';
import { AboutComponent } from './about/about.component';



@NgModule({
  declarations: [
    CheckoutComponent,
    CartComponent,
    ProfileComponent,
    AboutComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    RouterModule.forChild([
      {
        path: 'checkout',
        component: CheckoutComponent
      },
      {
        path: 'cart',
        component: CartComponent
      }
    ])
  ]
})
export class ShopModule { }
