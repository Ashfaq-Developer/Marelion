import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css']
})
export class ProductComponent {
  @Input() public product: Product;
  @Output() onAddToCart = new EventEmitter();

  public addToCart(product: Product, event: any) {
    this.onAddToCart.emit({ product, event });
  }
}
