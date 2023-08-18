import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CheckoutComponent } from './checkout/checkout.component';
import { RouterModule } from '@angular/router';
import { CartComponent } from './cart/cart.component';
import { SharedModule } from '../shared/shared.module';
import { AuthenticationGuard } from '../core/service/authentication.guard';



@NgModule({
  declarations: [
    CheckoutComponent,
    CartComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    RouterModule.forChild([
      {
        path: 'checkout',
        canActivate: [AuthenticationGuard],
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
