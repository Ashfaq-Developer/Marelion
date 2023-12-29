import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ApplicationEvent } from 'src/app/core/service/application-event.service';
import { Vendor } from 'src/app/shared/Vendor';
import { AlertService } from 'src/app/shared/services/alert.service';
import { ApplicationEventService } from 'src/app/shared/services/applcation-event.service';
import { VendorService } from 'src/app/shared/services/vendor.service';
import { SharedService } from 'src/app/shared/shared.service';
import { AuthenticationService } from '../../authentication/authentication.service';
import { PaginationFilter } from 'src/app/shared/models/pagination.model';
import { Category, CategoryPaginate } from 'src/app/shared/models/catgory.model';
import { environment } from '@env/environment';

@Component({
  selector: 'app-categories',
  templateUrl: './categories.component.html',
  styleUrls: ['./categories.component.css']
})
export class CategoriesComponent extends Vendor {

  public pageTitle: string = '<span>All</span>Categories';
  public params: any = {};
  public categories: Category[] = [];
  public filter: PaginationFilter = {
    pageSize: 1000,
    pageNumber: 1
  }


  constructor (
    protected override sharedService: SharedService,
    private applicationEvent: ApplicationEvent,
    protected override alertService: AlertService,
    private activedRoute: ActivatedRoute,
    protected override vendorService: VendorService,
    protected override router: Router,
    protected applicationEventService: ApplicationEventService,
    protected authenticationSercvice: AuthenticationService
  ) {
    super(vendorService, router, applicationEventService, sharedService, alertService, authenticationSercvice);
  }

  ngOnInit() {
    this.activedRoute.queryParams.subscribe((params: any) => {
      if(params.type == 'group') {
        this.pageTitle = '<span>Group</span>'+params.name;
        this.params = params;
      }
      this.getCategories();
    })
  }


  public async getCategories() {
    try {
      this.categories = [];
      this.loadingStart();
      const filter: PaginationFilter = this.filter
      filter.groupId = this.params.value;
      const response: CategoryPaginate = await this.sharedService.asyncCategoriesAsync(filter);
      this.categories = response.data;
      this.pageSize = response.pageSize;
      this.pageNumber = response.pageNumber;
      this.totalRecords = response.total;
      this.categories = response.data.map((category: Category) => {
        category.uri = environment.serverUrl + "media/serve/7/" + category.id;
        return category;
      });

      this.loadingFinished();
    } catch (error) {
      this.loadingFinished();
      console.log('====================================');
      console.log(error);
      console.log('====================================');
    }
  }

  public applyFilter(event: any) {
    if(event.target.value != '') {
      this.filter.pageSize = event.target.value;
    } else {
      this.filter.pageSize = 10000;
    }
    this.getCategories();
  }

  onChange(event: any) {
    this.filter.pageNumber = event;
    this.getCategories();
  }
}
