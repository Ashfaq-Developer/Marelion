import { Router } from "@angular/router";
import { environment } from "src/environments/environment";
import { ApplicationEventService } from "./services/applcation-event.service";
import { Order, OrderProduct, OrderResponse } from "./models/vendor.model";
import { Injectable } from "@angular/core";
import { VendorService } from "./services/vendor.service";
import { AbstractBaseComponent } from "../core/class/abstract.base.component";
import { SharedService } from "./shared.service";
import { WishlistPayload } from "./models/wishlist.model";
import { AlertService } from "./services/alert.service";
import { AuthenticationService } from "../landing/authentication/authentication.service";
declare const $:any;

export class Vendor extends AbstractBaseComponent {
  public currentOrder: Order = null;
  public wishlist: any = null;

  constructor(
    protected vendorService: VendorService,
    protected router: Router,
    protected eventService: ApplicationEventService,
    protected sharedService: SharedService,
    protected alertService: AlertService,
    protected authenticationService: AuthenticationService) {
    super();
  }

  public updateProductQuantity(productId: number, increase: boolean, event: any) {
    event.target.disabled = true;
    if (this.currentOrder == null) {
      this.loadOrder();
    }
    const existingOrderProduct = this.currentOrder.products.find(product => product.productId == productId);
    if (existingOrderProduct != null) {
      if (increase) {
        this.adjustProductQuantity(existingOrderProduct, 1);
        setTimeout(() => {
          event.target.disabled = false;
        }, 500);
        this.eventService.fireGenericEvent({ name: "run-animation" });
      } else {
        this.adjustProductQuantity(existingOrderProduct, -1);
        setTimeout(() => {
          event.target.disabled = false;
        }, 500);
      }
    }
  }

  public async adjustProductQuantity(orderProduct: OrderProduct, unit: number) {
    if (!orderProduct.quantity) {
      orderProduct.quantity = 0;
    }
    try {
      const response = await this.vendorService.addProductQuantity(this.currentOrder.id, orderProduct.productId, unit);
      if (response?.data?.currentOrder) {
        this.currentOrder = response.data.currentOrder;
        this.vendorService.saveCurrentOrder(response.data.currentOrder);
      }
    } catch (error) {
    }
  }

  public getProductQuantity(productId: number) {
    if (this.currentOrder == null || this.currentOrder?.products.length == 0) {
      return 0;
    }
    const orderProduct = this.currentOrder.products.find(orderProduct => orderProduct.productId == productId);
    if (orderProduct == null) {
      return 0;
    }
    return orderProduct.quantity;
  }

  public async addProductToOrderAsync(productId: number) {
    try {
      if (this.currentOrder == null) {
        this.loadOrder();
      }
      const orderId = this.currentOrder == null ? -1 : this.currentOrder.id;
      const orderResponse: OrderResponse = await this.vendorService.addProductToOrder(orderId, productId);
      this.currentOrder = orderResponse.data.order;
      this.vendorService.saveCurrentOrder(this.currentOrder);
    } catch (error) {
    }
  }

  public adjustCartItemQuantity(orderProduct: OrderProduct, newQuantity: number) {
    if (newQuantity != null && newQuantity > 0) {
      let difference = 0;
      if (orderProduct.quantity < newQuantity) {
        difference = newQuantity - orderProduct.quantity;
      } else {
        difference = orderProduct.quantity - newQuantity;
      }
      console.log("difference: " + difference);
      if (difference != 0) {
        this.adjustProductQuantity(orderProduct, difference);
      }
    } else {
      console.log('Invalid quantity');
    }
  }

  public isItemInCart(productId: number) {
    if (this.currentOrder == null || this.currentOrder?.products.length == 0) {
      return false;
    }
    const index = this.currentOrder.products.findIndex(orderProduct => orderProduct.productId == productId);
    return index > -1;
  }

  public getNumberOfCartProducts() {
    let cartQuantity = 0;
    if (this.currentOrder == null || this.currentOrder?.products?.length == 0) {
      return cartQuantity;
    }
    this.loadOrder();
    cartQuantity = this.currentOrder.products.reduce((total, orderProduct: OrderProduct) => total + orderProduct.quantity, 0);
    return cartQuantity;
  }

  protected async getPendingOrder(orderId: number) {
    try {
      const response: OrderResponse = await this.vendorService.getPendingOrder(orderId);
      if (response != null && response?.data?.order != null) {
        this.currentOrder = response?.data?.order;
      }
    } catch (error) {
    }
  }

  protected loadOrder() {
    this.currentOrder = this.vendorService.getCurrentOrder();
  }

  protected async loadWhishlist(isForce = false) {
    if(isForce) {
      this.wishlist = null;
    }
    if (this.authenticationService.isAuthenticated() && this.wishlist == null) {
      this.wishlist = await this.sharedService.getWishlist(isForce);
    }
  }

  public getTotal() {
    let total = 0;
    if (this.currentOrder != null) total = this.currentOrder.total - (this.currentOrder.vatTotal + this.currentOrder.shippingCost);
    return total;
  }

  public getTotalWithVat() {
    return Number(this.getTotal() + this.getVatAmount()) || 0;
  }

  public getVatAmount() {
    return Number((this.getTotal() * 19) / 100);
  }

  public productsCount() {
    if (this.currentOrder == null) return 0;
    return this.currentOrder.products.length;
  }

  public async removeItem(orderId: number, productId: number) {
    const response: any = await this.vendorService.removeProductFromOrder(orderId, productId);
    if (response?.data?.currentOrder) {
      this.currentOrder = response.data.currentOrder;
      this.vendorService.saveCurrentOrder(response.data.currentOrder);
      this.eventService.fireGenericEvent({ name: 'remove-product' });
      if (document.location.pathname.includes("checkout") && this.currentOrder.products.length == 0) {
        this.goHome();
      }
    }
  }

  public async addProductToOrder(productId: number, event: any) {
    event.target.disabled = true;
    if (this.currentOrder == null) {
      await this.addProductToOrderAsync(productId);
    } else {
      const existingOrderProduct = this.currentOrder.products.find(product => product.productId == productId);
      if (existingOrderProduct == null) {
        await this.addProductToOrderAsync(productId);
      } else {
        this.adjustProductQuantity(existingOrderProduct, 1);
      }
    }
    event.target.disabled = false;
    this.eventService.fireGenericEvent({ name: "run-animation" });
  }

  public getOrderProducts() {
    if (this.currentOrder == null) {
      this.loadOrder();
    }
    return this.currentOrder?.products || [];
  }

  public goHome() {
    if (document.location.hostname == "localhost") {
      this.router.navigateByUrl("/");
    } else {
      document.location = "http://wartags.wotma-events.com";
    }
  }

  public async removeAllProduct() {
    try {
      if (this.currentOrder == null) {
        this.loadOrder();
      }
      const response: any = await this.vendorService.removeAllProductFromOrder({ orderId: this.currentOrder.id });
      if (response) {
        this.vendorService.removeOrder();
      }
    } catch (error) {
    }

  }

  public async addProductToWishlist(productId: number) {
    try {
      this.httpProcessStart();
      if (this.authenticationService.isAuthenticated()) {
        let button = $('#product-wishlsit-'+productId + '> em');
        button.html("Adding...");
        const payload: WishlistPayload = { productId: productId };
        const response: any = await this.sharedService.asyncCreateWishlist(payload);
        this.loadWhishlist(true);
        this.eventService.fireGenericEvent({ name: 'product-added-to-cart' });
        this.alertService.sucessMessage("", "Product added to wishlist");
        button.html("Add To Wishlit");
      } else {
        this.alertService.errorMessage("", "Login Required", "Go to Login", "/auth");
        let button = $('#product-wishlsit-'+productId + '> em');
        button.html("Add To Wishlit");
      }
      this.httpProcessEnd();
    } catch (error) {
      this.httpProcessEnd();
    }
  }

  public async deleteProductToWishlist(id: number) {
    try {
      this.httpProcessStart();
      if (this.authenticationService.isAuthenticated()) {
        const response: any = await this.sharedService.asyncDeleteWishlist(id);
        this.eventService.fireGenericEvent({ name: 'product-added-to-cart' });
        this.alertService.sucessMessage("", "Product deleted from wishlist");
      } else {
        this.alertService.errorMessage("", "Login Required");
      }
      this.httpProcessEnd();
    } catch (error) {
      this.httpProcessEnd();
    }
  }

  // public getPorductImage(key: string, value: string) {
  //   return `${environment.vendorBaseUrl}www/public/storage/files/${value}.${key}`;
  // }



  public inWishlist(productId: number) {
    if(this.authenticationService.isAuthenticated()) {
      if(this.wishlist != null) {
        this.getCurrentUserWishlist();
      }
      if(this.wishlist != null) {
        this.wishlist.forEach(wishlist => {
          if (Number(wishlist.productid) == productId) {
            return true;
          }
        });
      }
    }
    return false;
  }

  public getCurrentUserWishlist(isForce = false) {
    if (this.wishlist == null) {
      this.loadWhishlist(isForce ? true : false);
    }
    return this.wishlist;
  }
}