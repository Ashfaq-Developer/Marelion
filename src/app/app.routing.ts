import { Routes } from "@angular/router";
import { LandingWrapperComponent } from "./landing/landing-wrapper/landing-wrapper.component";

export const routes: Routes = [
    {
        path: '',
        loadChildren: () => import('./landing/landing.module').then(m => m.LandingModule),
        component: LandingWrapperComponent
    },
    {
        path: 'shop',
        loadChildren: () => import('./shop/shop.module').then(m => m.ShopModule),
        component: LandingWrapperComponent
    }

  ];
