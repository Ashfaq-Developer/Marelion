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
import { WishlistComponent } from './wishlist/wishlist.component';
import { LogoutConfirmationComponent } from './logout-confirmation/logout-confirmation.component';
import { AddressesComponent } from './addresses/addresses.component';
import { CreateAddressesComponent } from './create-addresses/create-addresses.component';
import { ProfileComponent } from '../landing/authentication/profile/profile.component';
import { MyOrdersComponent } from './orders/my-orders/my-orders.component';



@NgModule({
  declarations: [
    CheckoutComponent,
    CartComponent,
    CreateUpdateAddressComponent,
    WishlistComponent,
    LogoutConfirmationComponent,
    CreateAddressesComponent,
    AddressesComponent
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
      },
      {
        path: 'wishlist',
        component: WishlistComponent
      },
      {
        path: 'my-addresses',
        component: AddressesComponent
      },
      {
        path: 'profile',
        component: ProfileComponent
      },
      {
        path: "my-orders",
        loadChildren: ()=>import('./orders/orders.module').then(m=>m.OrdersModule)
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
