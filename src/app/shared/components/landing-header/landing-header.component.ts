import { Component } from '@angular/core';
import { AbstractBaseComponent } from 'src/app/core/class/abstract.base.component';
import { SharedService } from '../../shared.service';
import { Group, GroupPaginate } from '../../models/group.model';
import { LocalStorageService } from 'src/app/landing/authentication/local-storage.service';
import { Product } from '../../models/product.model';
import { GenericEvent } from '../../models/generic-event.model';
import { ApplicationEvent } from 'src/app/core/service/application-event.service';

@Component({
  selector: 'app-landing-header',
  templateUrl: './landing-header.component.html',
  styleUrls: ['./landing-header.component.css']
})
export class LandingHeaderComponent extends AbstractBaseComponent{

  public groups: Group[] = [];
  public cartProducts: Product[] = [];

  constructor(
    private sharedService: SharedService,
    private localStorageServce: LocalStorageService,
    private ApplicationEvent: ApplicationEvent
  ) {
    super();
  }

  ngOnInit() {
    this.ApplicationEvent.onGenericEvent.subscribe(this.eventHandler.bind(this));
    this.getGroups();
    this.getCart();
  }

  private async getGroups() {
    try {
      this.loadingStart();
      const response: GroupPaginate = await this.sharedService.getGroupsAsync();
      this.groups = response.data;
      console.log(response);

      this.loadingFinished();
    } catch (error) {
    }
  }

  private getCart() {
    let cartStorage = this.localStorageServce.getItem('cart');
    if(cartStorage) {
      this.cartProducts = JSON.parse(cartStorage);
    } else {
      this.cartProducts = [];
    }
  }

  private eventHandler(event: GenericEvent) {
    switch (event.name) {
      case 'product-added-to-cart':
        this.getCart();
        break;

      default:
        break;
    }
  }

  public clearCart() {
    this.localStorageServce.clearItem('cart');
    this.ApplicationEvent.fireGenericEvent({name: 'product-added-to-cart'})
  }

  public get TotalAmount() {
    let totalAmount = 0;
    this.cartProducts.forEach((product: Product) => {
      totalAmount = totalAmount + product.retailPrice;
    })
    return totalAmount;
  }

}
