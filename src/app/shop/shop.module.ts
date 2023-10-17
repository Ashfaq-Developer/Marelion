import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CheckoutComponent } from './checkout/checkout.component';
import { RouterModule } from '@angular/router';
import { CartComponent } from './cart/cart.component';
import { SharedModule } from '../shared/shared.module';
import { AuthenticationGuard } from '../core/service/authentication.guard';
import { CreateUpdateAddressComponent } from './create-update-address/create-update-address.component';
import { NgbModalModule } from '@ng-bootstrap/ng-bootstrap';
import { ReactiveFormsModule } from '@angular/forms';



@NgModule({
  declarations: [
    CheckoutComponent,
    CartComponent,
    CreateUpdateAddressComponent
  ],
  imports: [
    CommonModule,
    SharedModule,
    ReactiveFormsModule,
    NgbModalModule,
    RouterModule.forChild([
      {
        path: 'checkout',
        canActivate: [AuthenticationGuard],
        component: CheckoutComponent
      },
      {
        path: 'cart',
        canActivate: [AuthenticationGuard],
        component: CartComponent
      }
    ])
  ],
  exports: [
    CreateUpdateAddressComponent
  ],
  providers: [
    CreateUpdateAddressComponent
  ]
})
export class ShopModule { }
