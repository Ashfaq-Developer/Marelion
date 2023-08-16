import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AbstractBaseComponent } from 'src/app/core/class/abstract.base.component';
import { AuthenticationService } from 'src/app/landing/authentication/authentication.service';
import { LocalStorageService } from 'src/app/landing/authentication/local-storage.service';
import { Product } from 'src/app/shared/models/product.model';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent extends AbstractBaseComponent{
  public viewMode = 'card';
  public cartProducts: Product[] = [];
  public totalAmount: number = 0;


  constructor(
    private localStorageService: LocalStorageService,
    private authneticationService: AuthenticationService,
    private router: Router
  ){
    super();
  }

  ngOnInit() {
    this.getCart();
    if(!this.authneticationService.isAuthenticated()) {
      this.router.navigate(['/']);
    }
    if(this.cartProducts.length == 0) {
      this.router.navigate(['/']);
    }
  }

  private getCart() {
    let cartStorage = this.localStorageService.getItem('cart');
    if(cartStorage) {
      this.cartProducts = JSON.parse(cartStorage);
    } else {
      this.cartProducts = [];
    }
    this.calculate();
  }

  private calculate() {
    this.totalAmount = 0;
    this.cartProducts.forEach((product: Product) => {
      this.totalAmount = this.totalAmount + (product.retailPrice *  product.quantity);
    });
    this.totalAmount = this.totalAmount + ((this.taxPercentage / 100) * this.totalAmount);
  }
}
