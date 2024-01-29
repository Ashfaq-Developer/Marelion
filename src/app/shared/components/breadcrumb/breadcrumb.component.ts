import { Component, Input } from '@angular/core';
import { Vendor } from '../../Vendor';
import { SharedService } from '../../shared.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ApplicationEvent } from 'src/app/core/service/application-event.service';
import { AlertService } from '../../services/alert.service';
import { VendorService } from '../../services/vendor.service';
import { ApplicationEventService } from '../../services/applcation-event.service';
import { AuthenticationService } from 'src/app/landing/authentication/authentication.service';
import { DomSanitizer } from '@angular/platform-browser';
import { ApplicationDataService } from 'src/app/core/service/application-data.service';
import { RouteTypeEnum } from '../../models/route-type.enum';
import { Category } from '../../models/catgory.model';

@Component({
  selector: 'app-breadcrumb',
  templateUrl: './breadcrumb.component.html',
  styleUrls: ['./breadcrumb.component.css']
})
export class BreadcrumbComponent extends Vendor {
  public currentPageName = null;
  @Input() public type = null;
  @Input() public data = null;
  public breadcrumbList: any[] = [];

  constructor(
    protected override sharedService: SharedService,
    private activatedRoute: ActivatedRoute,
    protected override alertService: AlertService,
    protected override vendorService: VendorService,
    protected override router: Router,
    protected applicationEventService: ApplicationEventService,
    protected authenticationSercvice: AuthenticationService,
    protected override sentizer: DomSanitizer,
    protected applicationDataService: ApplicationDataService
  ) {
    super(vendorService, router, applicationEventService, sharedService, alertService, authenticationSercvice, sentizer);
  }

  ngOnInit() {
    if(RouteTypeEnum.PRODUCT_VIEW) {
      this.getSingleProductBreadCrumb();
    }
  }

  private getSingleProductBreadCrumb() {
    this.currentPageName = this.data?.name;
    this.getCategoriesGroupHierarchie(this.data.category);
  }

  private async getCategoriesGroupHierarchie(atachCategoryData: any) {
    let categories: Category[] = await this.applicationDataService.getCompanyCategories();
    categories.forEach(cat1 => {
      if(cat1.id == atachCategoryData.id) {
        this.breadcrumbList.unshift(cat1);
        this.getGroup(cat1);
        if(!cat1.parentCategoryId) {
          return;
        }
        categories.forEach(cat2 => {
          if(cat2 == cat1.parentCategoryId) {
            this.breadcrumbList.unshift(cat2);
            if(!cat2.parentCategoryId) {
              return;
            }
            categories.forEach(cat3 => {
              if(cat3 == cat2.parentCategoryId) {
                this.breadcrumbList.unshift(cat3);
                if(!cat3.parentCategoryId) {
                  return;
                }
                categories.forEach(cat4 => {
                  if(cat4 == cat3.parentCategoryId) {
                    this.breadcrumbList.unshift(cat4);
                    if(!cat4.parentCategoryId) {
                      return;
                    }
                    categories.forEach(cat5 => {
                      if(cat5 == cat4.parentCategoryId) {
                        this.breadcrumbList.unshift(cat5);
                        if(!cat5.parentCategoryId) {
                          return;
                        }
                      }
                    })
                  }
                });
              }
            });
          }
        });
      }
    });
  }

  private async getGroup(category: Category) {
    let groups = await this.applicationDataService.getCompanyGroups();
    groups.forEach(group => {
      if(group.id == category.groupId) {
        this.breadcrumbList.unshift(group);
        return;
      }
    });
  }


}
