import { ChangeDetectorRef, Component } from '@angular/core';
import { PaginationFilter } from 'src/app/shared/models/pagination.model';
import { Product, ProductPaginate } from 'src/app/shared/models/product.model';
import { SharedService } from 'src/app/shared/shared.service';
import { ApplicationEvent } from 'src/app/core/service/application-event.service';
import { AlertService } from 'src/app/shared/services/alert.service';
import { Vendor } from 'src/app/shared/Vendor';
import { VendorService } from 'src/app/shared/services/vendor.service';
import { Router } from '@angular/router';
import { ApplicationEventService } from 'src/app/shared/services/applcation-event.service';
import { AuthenticationService } from '../../authentication/authentication.service';
import { Category } from 'src/app/shared/models/catgory.model';
import { Response } from 'src/app/shared/models/response';
import { Group } from 'src/app/shared/models/group.model';
import { GenericEvent } from 'src/app/shared/models/generic-event.model';
import { environment } from '@env/environment';
declare const jQuery: any;
declare const $: any;

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent extends Vendor{

  public products: Product[] = [];
  public featureCats: Category[] = [];
  public selectedCatId: number = null;
  public bookSlide: any;

  constructor (
    protected override sharedService: SharedService,
    private applicationEvent: ApplicationEvent,
    protected override alertService: AlertService,
    protected override vendorService: VendorService,
    protected override router: Router,
    protected applicationEventService: ApplicationEventService,
    protected authenticationSercvice: AuthenticationService
  ) {
    super(vendorService, router, applicationEventService, sharedService, alertService, authenticationSercvice);
  }

  ngOnInit() {
    this.eventService.genericEvent.subscribe(this.eventHander.bind(this));
    this.getProducts();
    this.getFeatureCategories();
    setTimeout ( () => {
      this.initHomeSlider();
    }, 200)
  }

  private initHomeSlider() {
    let _tg_homeslider = jQuery('#tg-homeslider');
    _tg_homeslider.owlCarousel({
      items: 1,
      nav: true,
      loop: true,
      dots: true,
      autoplay:true,
      navText: [
            '<i class="fa-solid fa-arrow-left"></i>',
            '<i class="fa-solid fa-arrow-right"></i>'
          ],
      navClass: [
            'owl-prev tg-btnround tg-btnprev',
            'owl-next tg-btnround tg-btnnext'
          ],
    });
  }

  private booksSlider() {

    // Best Book Slider
    this.bookSlide = jQuery('#tg-bestsellingbooksslider');
	  this.bookSlide.owlCarousel({
      nav: false,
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

    /*--------------------------------------
			RELATED PRODUCT SLIDER
    --------------------------------------*/
    var _tg_relatedproductslider = jQuery('#tg-relatedproductslider');
    _tg_relatedproductslider.owlCarousel({
      nav: true,
      loop: true,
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
        568: { items:2 },
        768: { items:2 },
        992: { items:3 },
        1200: { items:4 },
      }
    });
    /*--------------------------------------
        PICKED BY AUTHOR SLIDER
    --------------------------------------*/
    var _tg_pickedbyauthorslider = jQuery('#tg-pickedbyauthorslider');
    _tg_pickedbyauthorslider.owlCarousel({
      nav: true,
      loop: true,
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
        768: { items:2 },
        992: { items:3 },
      }
    });
    /*--------------------------------------
        TESTIMONIALS SLIDER
    --------------------------------------*/
    var _tg_testimonialsslider = jQuery('#tg-testimonialsslider');
    _tg_testimonialsslider.owlCarousel({
      items:1,
      nav: true,
      loop: true,
      dots: true,
      navText: [
            '<i class="fa-solid fa-arrow-left"></i>',
            '<i class="fa-solid fa-arrow-right"></i>'
          ],
      navClass: [
            'owl-prev tg-btnround tg-btnprev',
            'owl-next tg-btnround tg-btnnext'
          ],
    });
    /*--------------------------------------
        PICKED BY AUTHOR SLIDER
    --------------------------------------*/
    var _tg_authorsslider = jQuery('#tg-authorsslider');
    _tg_authorsslider.owlCarousel({
      nav: true,
      loop: true,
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
        600: { items:4 },
        1000: { items:5 },
        1200: { items:6 },
      }
    });
    /*--------------------------------------
        TEAMS SLIDER
    --------------------------------------*/
    var _tg_teamsslider = jQuery('#tg-teamsslider');
    _tg_teamsslider.owlCarousel({
      nav: true,
      loop: true,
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
        600: { items:3 },
        1000: { items:4 },
      }
    });
    /*--------------------------------------
        NEWS AND ARTICLE SLIDER
    --------------------------------------*/
    var _tg_postslider = jQuery('#tg-postslider');
    _tg_postslider.owlCarousel({
      nav: false,
      loop: true,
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
        600: { items:2 },
        992: { items:3 },
        1200: { items:4 },
      }
    });
    /*--------------------------------------
        HOME SLIDER
    --------------------------------------*/
    var _tg_successslider = jQuery('#tg-successslider');
    _tg_successslider.owlCarousel({
      items: 1,
      nav: true,
      loop: true,
      dots: true,
      autoplay:false,
      navText: [
            '<i class="fa-solid fa-arrow-left"></i>',
            '<i class="fa-solid fa-arrow-right"></i>'
          ],
      navClass: [
            'owl-prev tg-btnround tg-btnprev',
            'owl-next tg-btnround tg-btnnext'
          ],
    });
    /* -------------------------------------
        Google Map
    -------------------------------------- */
    jQuery("#tg-locationmap").gmap3({
      marker: {
        address: "1600 Elizabeth St, Melbourne, Victoria, Australia",
        options: {
          title: "Books Library",
        }
      },
      map: {
        options: {
          zoom: 16,
          scrollwheel: false,
          disableDoubleClickZoom: true,
        }
      }
    });
    /*------------------------------------------
        PRODUCT INCREASE
    ------------------------------------------*/
    jQuery('em.minus').on('click', function () {
      jQuery('#quantity1').val(parseInt(jQuery('#quantity1').val(), 10) - 1);
    });
    jQuery('em.plus').on('click', function () {
      jQuery('#quantity1').val(parseInt(jQuery('#quantity1').val(), 10) + 1);
    });
  }

  private async getProducts(categoryId: number = null) {
    try {
      this.products = [];
      this.loadingStart();
      let filter: PaginationFilter;
      if(categoryId) {
        filter = {
          pageNumber: 1,
          pageSize: 10,
          categoryId: categoryId
        };

      } else {
        filter = {
          pageNumber: 1,
          pageSize: 10
        };
      }
      const response: ProductPaginate = await this.sharedService.getProductsAsync(filter);
      this.products = response.data;
      this.loadingFinished();
      setTimeout ( () => {
        this.booksSlider();
      }, 200)
    } catch (error) {
      this.loadingFinished();
      console.log('====================================');
      console.log(error);
      console.log('====================================');
    }
  }

  public async addToCart(e: any) {
    const product = e.product;
    const event = e.event;
    // let button = $('#product-'+product.id + '> em');
    // button.html("Adding...");
    if(!this.isItemInCart(product.id)) {
      await this.addProductToOrder(product.id, event, true);
    } else {
      await this.updateProductQuantity(product.id, true, event);
    }
    this.alertService.sucessMessage('', 'Product added to cart.');
    this.applicationEvent.fireGenericEvent({name: 'product-added-to-cart'});
    this.loadOrder();
    // button.html("Added To Basket");
    // button.css({ 'font-size': '11px' });
  }

  public async getFeatureCategories() {
    try {
      this.featureCats = [];
      this.loadingStart();
      const response: Response = await this.vendorService.getFeatureCategories();
      this.featureCats = response.data;
      
      this.featureCats = response.data.map((category: Category) => {
        category.uri = environment.serverUrl + "media/serve/7/" + category.id;
        return category;
      });

      this.loadingFinished();
    } catch (error) {
      console.log('====================================');
      console.log(error);
      console.log('====================================');
    }
  }

  public setCatForProduct(id: number) {
    $('#tg-bestsellingbooksslider').owlCarousel('destroy');
    this.selectedCatId = id;
    this.getProducts(this.selectedCatId);
  }

  private eventHander(event: GenericEvent) {
    switch (event.name) {
      case 'product-added-to-cart':
        console.log('====================================');
        console.log("I am calling.");
        console.log('====================================');
        this.getProducts();
        break;
    }
  }

}
