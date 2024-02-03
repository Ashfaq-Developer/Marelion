import { Router } from "@angular/router";
import { ApplicationEventService } from "./services/applcation-event.service";
import { MediaLink, Order, OrderProduct, OrderResponse, OrderResponseData} from "./models/vendor.model";
import { VendorService } from "./services/vendor.service";
import { AbstractBaseComponent } from "../core/class/abstract.base.component";
import { SharedService } from "./shared.service";
import { WishlistPayload } from "./models/wishlist.model";
import { AlertService } from "./services/alert.service";
import { AuthenticationService } from "../landing/authentication/authentication.service";
import { Category } from "./models/catgory.model";
import { Group } from "./models/group.model";
import { DomSanitizer } from "@angular/platform-browser";
import { environment } from "@env/environment";
import { PaginationFilter } from "./models/pagination.model";
import { Product, ProductPaginate } from "./models/product.model";
declare const $:any;

export class Vendor extends AbstractBaseComponent {
  public currentOrder: Order = null;
  public wishlist: any[] = null;
  public cartProductsList: OrderProduct[] = [];
  public addresses: any[] = []

  public wishlistProducts: Product[] = [];
  public purchasedProducts: Product[] = [];

  constructor(
    protected vendorService: VendorService,
    protected router: Router,
    protected eventService: ApplicationEventService,
    protected sharedService: SharedService,
    protected alertService: AlertService,
    protected authenticationService: AuthenticationService,
    protected sentizer?: DomSanitizer) {
    super(sentizer);
  }
  public loaderTracking: any = {};
  public async updateProductQuantity(productId: number, increase: boolean, event: any) {
    if(!!this.loaderTracking?.[productId]){
      return;
    }
    event.target.disabled = true;
    if (this.currentOrder == null) {
      this.loadOrder();
    }
    const existingOrderProduct = this.currentOrder.products.find(product => product.productId == productId);
    if (existingOrderProduct != null) {
      if (increase) {
        await this.adjustProductQuantity(existingOrderProduct, 1);
        setTimeout(() => {
          event.target.disabled = false;
        }, 500);
        this.eventService.fireGenericEvent({ name: "run-animation" });
      } else if(increase == false) {
        let quantity = existingOrderProduct.quantity-1;
        if(quantity == 0 || quantity < 0) {
          this.removeItem(this.currentOrder.id, productId);
          $('#product-quantity-'+productId).val(1);
        } else {
          await this.adjustProductQuantity(existingOrderProduct, -1);
        }
        setTimeout(() => {
          event.target.disabled = false;
        }, 500);
      } else {
        let quantity = Number($('#product-quantity-'+productId).val());
        if(quantity == 0 || quantity < 0) {
          this.removeItem(this.currentOrder.id, productId);
          $('#product-quantity-'+productId).val(1);
        } else {
          await this.adjustProductQuantity(existingOrderProduct, quantity);
        }
        setTimeout(() => {
          event.target.disabled = false;
        }, 500);
      }
    }
  }

  public async adjustProductQuantity(orderProduct: OrderProduct, unit: number) {
    this.loaderTracking[orderProduct.productId] = true;
    if (!orderProduct.quantity) {
      orderProduct.quantity = 0;
    }
    try {
      const response = await this.vendorService.addProductQuantity(this.currentOrder.id, orderProduct.productId, unit);
      if (response?.data?.currentOrder) {
        this.currentOrder = response.data.currentOrder;
        this.vendorService.saveCurrentOrder(response.data.currentOrder);
      }
      this.loaderTracking[orderProduct.productId] = false;
    } catch (error) {
      this.loaderTracking[orderProduct.productId] = false;
      this.alertService.errorMessage("Error", error.error.errors[0].message);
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

  public async addProductToOrderAsync(productId: number, quantity: number = 1) {
    try {
      if (this.currentOrder == null) {
        this.loadOrder();
      }
      const orderId = this.currentOrder == null ? -1 : this.currentOrder.id;
      const orderResponse: OrderResponse = await this.vendorService.addProductToOrder(orderId, productId, quantity);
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
    let loading = false;
    if(isForce) {
      this.wishlist = null;
    }
    if (this.authenticationService.isAuthenticated() && this.wishlist == null) {
      const response = await this.sharedService.getWishlist(isForce);
      this.wishlist = response;
    }
  }

  public getTotal() {
    return Number(this.currentOrder.subTotal);
  }

  public getTotalWithVat() {
    return Number(this.currentOrder.total);
  }

  public getShippingCost() {
    return Number(this.currentOrder.shippingCost);
  }

  public getVatAmount() {
    return Number(this.currentOrder.vatTotal);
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
      this.eventService.fireGenericEvent({ name: 'product-added-to-cart' });
      if (document.location.pathname.includes("checkout") && this.currentOrder.products.length == 0) {
        this.goHome();
      }
    }
  }

  public async addProductToOrder(productId: number, event: any, isCustomQuantity = false) {
    event.target.disabled = true;
    let existingOrderProduct = null;
    if(this.currentOrder != null) {
      existingOrderProduct = this.currentOrder.products.find(product => product.productId == productId);
    }
    let quantity = 1;
    if(isCustomQuantity) {
      quantity = Number($('#product-quantity-'+productId).val());
      if(quantity < 1) {
        quantity = 1;
      }
    }
    if (this.currentOrder == null) {
      await this.addProductToOrderAsync(productId, quantity);
    } else {
      let existingOrderProduct = this.currentOrder.products.find(product => product.productId == productId);
      if (existingOrderProduct == null) {
        await this.addProductToOrderAsync(productId, quantity);
        existingOrderProduct = this.currentOrder.products.find(product => product.productId == productId);
      }
    }
    event.target.disabled = false;
    this.loadOrder();
    this.eventService.fireGenericEvent({ name: "run-animation" });
  }

  public getOrderProducts() {
    if (this.currentOrder == null) {
      this.loadOrder();
    }
    return this.currentOrder?.products || [];
  }

  public goHome() {
    this.router.navigateByUrl("/");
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

  public async addProductToWishlist(productId: number, event: any) {
    try {
      event.target.disabled = true;
      if (this.authenticationService.isAuthenticated()) {
        if(!this.inWishlist(productId)) {
          const payload: WishlistPayload = { productId: productId };
          const response: any = await this.sharedService.asyncCreateWishlist(payload);
          this.eventService.fireGenericEvent({ name: 'wishlist-update' });
          this.alertService.sucessMessage("", "Product added to wishlist");
          $(event.target).addClass('text-danger');
        }
      } else {
        this.alertService.warningMessage("", "Login Required", "Go to Login", "/auth");

      }
      event.target.disabled = true;
    } catch (error) {
      this.httpProcessEnd();
    }
  }

  public async deleteProductToWishlist(id: number) {
    try {
      this.httpProcessStart();
      if (this.authenticationService.isAuthenticated()) {
        const response: any = await this.sharedService.asyncDeleteWishlist(id);
        this.eventService.fireGenericEvent({ name: 'wishlist-update' });
        this.alertService.sucessMessage("", "Product deleted from wishlist");
      } else {
        this.alertService.errorMessage("", "Login Required");
      }
      this.httpProcessEnd();
    } catch (error) {
      this.httpProcessEnd();
    }
  }

  public inWishlist(productId: number) {
    if(this.authenticationService.isAuthenticated()) {
      if(this.wishlist == null) {
        this.loadWhishlist();
      }
      if(this.wishlist != null) {
        let product = this.wishlist.filter(wishlist => {
          if (Number(wishlist.productId) == productId) {
            return wishlist;
          }
        });
        if(product.length > 0) {
          return true;
        }
      }
    }
    return false;
  }

  public updateProductQuantityWithoutOrder(productId, isIncrement = false, event: any) {
    let value = Number($('#product-quantity-'+productId).val());
    if(isIncrement) {
      $('#product-quantity-'+productId).val(value+1)
    } else {
      if(value > 1) {
        $('#product-quantity-'+productId).val(value-1)
      }
    }
    if(this.isItemInCart(productId)) {
      this.updateProductQuantity(productId, isIncrement, event);
    }
  }

  public categoryGotoPage(category: Category) {
    this.router.navigate(['/products'], {queryParams: {type: 'category', value: category.id, name: category.name, groupId: category.groupId, pageNumber: 1}})
  }

  public gotToGroup(group: Group) {
    this.router.navigate(['/categories'], {queryParams:{type: 'group', value: group.id, name: group.name}});
  }

  public getProductImage(uuid: string, extension: string) {
    const url = `${environment.server}www/public/storage/files/${uuid}.${extension}`;
    return url;
  }

  public getThumbnail(links: MediaLink[]) {
    let thumb: MediaLink = null;
    if(links.length > 0) {
      thumb = links[0];
      if(!thumb.uuid) {
        thumb.uuid = links[0].value;
        thumb.extension = links[0].key
      }
    } else {
      thumb = { extension: "jpg", uuid: "default", fileName: "placeholder" };
    }
    return this.getProductImage(thumb.uuid, thumb.extension);
  }

  public async calculateShippingCost(postageId: number) {
    try {
      const response:OrderResponseData = await this.vendorService.recalculateOrderPostageRate(postageId, this.currentOrder.id);
      this.currentOrder = response.order;
      this.vendorService.saveCurrentOrder(this.currentOrder);
    } catch (error) {
      this.alertService.errorMessage('Shipping calculation order', error);
      this.loadOrder();
    }
  }

  public booksSlider() {

    // Best Book Slider
	  $('.tg-bestsellingbooksslider').owlCarousel({
      nav: true,
      loop: false,
      margin: 30,
      dots: true,
      navText: [
            '<i class="fa-solid fa-arrow-left"></i>',
            '<i class="fa-solid fa-arrow-right"></i>'
          ],
      navClass: [
            'owl-prev tg-btnround tg-btnprev',
            'owl-next tg-btnround tg-btnnext'
          ],
      responsive: {
        0: { items:1 },
        480: { items:2 },
        600: { items:3 },
        1000: { items:5 },
        1200: { items:6 },
      }
    });


    /*------------------------------------------
        PRODUCT INCREASE
    ------------------------------------------*/
    $('em.minus').on('click', function () {
      $('#quantity1').val(parseInt($('#quantity1').val(), 10) - 1);
    });
    $('em.plus').on('click', function () {
      $('#quantity1').val(parseInt($('#quantity1').val(), 10) + 1);
    });
  }

  private async getRecentPurchases() {
    try {
      const filter: PaginationFilter = {
        pageNumber: 1,
        pageSize: 15,
        filter: 'recent-purchases'
      }
      const response: ProductPaginate = await this.sharedService.getProductsAsync(filter);
      this.purchasedProducts = response.data;
    } catch (error) {

    }
  }

  private async getWishlistProduct() {
    try {
      const filter: PaginationFilter = {
        pageNumber: 1,
        pageSize: 15,
        filter: 'wishlist'
      }
      const response: ProductPaginate = await this.sharedService.getProductsAsync(filter);
      this.wishlistProducts = response.data;
    } catch (error) {

    }
  }

  public async getRecentOrderWishlistProducts() {
    if(this.authenticationService.isAuthenticated()) {
      this.purchasedProducts = [];
      this.wishlistProducts = [];
      await this.getWishlistProduct();
      await this.getRecentPurchases();
      setTimeout(() => {
        this.booksSlider();
      }, 200);
    }
  }

}

export enum PostageEnum {
  DELIVERY_TO_YOUR_DOOR = 13,
  EXPRESS_BRANCH = 14
}