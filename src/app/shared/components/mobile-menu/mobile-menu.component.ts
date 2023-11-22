import { Component, EventEmitter, Output } from '@angular/core';
import { AbstractBaseComponent } from 'src/app/core/class/abstract.base.component';
import { Group } from '../../models/group.model';
import { ApplicationEventService } from '../../services/applcation-event.service';
import { ActivatedRoute, Router } from '@angular/router';
import { GenericEvent } from '../../models/generic-event.model';
import { Category } from '../../models/catgory.model';
import { Vendor } from '../../Vendor';
import { ApplicationDataService } from 'src/app/core/service/application-data.service';
import { SharedService } from '../../shared.service';
import { AuthenticationService } from 'src/app/landing/authentication/authentication.service';
import { VendorService } from '../../services/vendor.service';
import { AlertService } from '../../services/alert.service';

@Component({
  selector: 'app-mobile-menu',
  templateUrl: './mobile-menu.component.html',
  styleUrls: ['./mobile-menu.component.css']
})
export class MobileMenuComponent extends Vendor {
  public selectedOptionList: any = [];
  private groups: Group[] = [];
  public selectedOption: any = null;
  @Output() public onChange = new EventEmitter();

  constructor(
    protected override sharedService: SharedService,
    protected override router: Router,
    private activatedRoute: ActivatedRoute,
    protected override authenticationService: AuthenticationService,
    private applicationDataSerivce: ApplicationDataService,
    protected applicationEventService: ApplicationEventService,
    protected override vendorService: VendorService,
    protected override alertService: AlertService
  ) {
    super(vendorService, router, applicationEventService, sharedService, alertService, authenticationService);
  }

  ngOnInit() {
    this.applicationEventService.genericEvent.subscribe(this.genericEvent.bind(this));
  }

  private genericEvent(event: GenericEvent) {
    switch(event.name) {
      case 'open-menu':
        console.log('====================================');
        console.log(event);
        console.log('====================================');
        this.selectedOptionList = event.payload.groups;
        this.groups = event.payload.groups;
        this.selectedOption = null;
        break;
    }
  }

  public closeOrBack(hasParent = null) {
    if(hasParent) {
      this.getParent();
    } else {
      this.onChange.emit({name: 'close-menu'});
    }
  }

  public getParent() {
      if(!this.selectedOption.parentCategoryId) {
        this.selectedOptionList = this.groups;
        this.selectedOption = null;
      } else {
        this.groups.forEach((group: Group) => {
          if(this.selectedOption.parentCategoryId == null) {
            this.selectedOptionList = group._Categories;
            this.selectedOption = group;
          } else {
            group._Categories.forEach((category: Category) => {
              if(category.id == this.selectedOption.parentCategoryId) {
                this.selectedOptionList = category._ChildCategories;
                this.selectedOption = category;
              } else {
                category._ChildCategories.forEach((childCat1: Category) => {
                  if(childCat1.id == this.selectedOption.parentCategoryId) {
                    this.selectedOptionList = childCat1._ChildCategories;
                    this.selectedOption = childCat1;
                  } else {
                    childCat1._ChildCategories.forEach((childCat2: Category) => {
                      if(childCat2.id == this.selectedOption.parentCategoryId) {
                        this.selectedOptionList = childCat2._ChildCategories;
                        this.selectedOption = childCat2;
                      } else {
                        childCat2._ChildCategories.forEach((childCat3: Category) => {
                          if(childCat3.id == this.selectedOption.parentCategoryId) {
                            this.selectedOption = childCat3;
                            this.selectedOptionList = childCat3._ChildCategories;
                          } else {
                            childCat3._ChildCategories.forEach((childCat4: Category) => {
                              if(childCat4.id == this.selectedOption.parentCategoryId) {
                                this.selectedOptionList = childCat4._ChildCategories;
                                this.selectedOption = childCat4;
                              }
                            })
                          }
                        });
                      }
                    })
                  }
                })
              }
            });
          }
        });
      }
  }

  public goToChild(option: any) {
    console.log('====================================');
    console.log(option);
    console.log('====================================');
    if(option._Categories && option._Categories?.length == 0) {
      this.gotToGroup(option);
      this.closeOrBack();
    } else if(option._ChildCategories  && option._ChildCategories?.length == 0) {
      this.categoryGotoPage(option);
      this.closeOrBack();
    } else {
      this.selectedOption = option;
      if(option._Categories) {
        this.selectedOptionList = option._Categories;
      } else {
        this.selectedOptionList = option._ChildCategories;
      }
    }
  }

  public getOption(id:number, type) {
    switch(type) {
      case 'group':
        return this.groups.find((group: Group) => {
          if(group.id == id) {
            return group;
          }
        });
    }
  }
}
