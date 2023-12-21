import { OnDestroy } from "@angular/core";
import { Component } from '@angular/core';
import { ValidationErrors } from "@angular/forms";
import { DomSanitizer } from "@angular/platform-browser";
import { environment } from "@env/environment";
import { Subscription } from 'rxjs';
import { Pagination } from "src/app/shared/models/pagination.model";
import { RecordState } from "src/app/shared/models/record-state";
declare const KTMenu: any;
declare const $: any;
@Component({
    template: ''
})
export abstract class AbstractBaseComponent implements OnDestroy {

    public ready = false;
    public loading = false;
    public httpProcess = false;
    public recordState: RecordState = RecordState.Insert;
    public secondLoading: boolean = false;
    protected subscriptions: Subscription[] = [];
    protected massIds: number[] = [];
    protected pageSize = 50;
    protected pageNumber = 1;
    protected totalRecords = 0;
    protected readonly taxPercentage: number = 19;
    public errorsList: string[] = [];

    constructor(
        protected sanitizer?: DomSanitizer
    ) {

    }

    public blobToImage(file: Blob) {
        if(file == null) {
            return 'https://cwdaust.com.au/wpress/wp-content/uploads/2015/04/placeholder-store.png';
        }
        let objectURL = 'data:image/jpeg;base64,' + file;
        return objectURL;
        // return this.sanitizer?.bypassSecurityTrustUrl(objectURL);
    }

    public getFileUri(fileName: string, fileExtention: string) {
        return environment.server+"www/public/storage/files/"+fileName+"."+fileExtention;
    }

    protected loadingStart() {
        this.loading = true;
    }

    protected loadingFinished() {
        this.loading = false;
    }

    protected httpProcessStart() {
        this.httpProcess = true;
    }

    protected httpProcessEnd() {
        this.httpProcess = false;
    }

    protected secondLoadingStart() {
        this.secondLoading = true;
    }

    protected secondLoadingFinished() {
        this.secondLoading = false;
    }

    public pagination: any = {
        id: '',
        itemsPerPage: 50,
        currentPage: 1,
        totalItems: 50
    };

    protected subscribe(subscription: Subscription) {
        if (!this.subscriptions.includes(subscription)) {
            this.subscriptions.push(subscription);
        }
    }

    protected unsubscribe() {
        this.subscriptions.forEach(subscription => {
            subscription.unsubscribe();
        });
    }

    public getValue(obj: any, val: any, defaultValue: any = null): any {
        return (obj == null || !obj.hasOwnProperty(val)) ? defaultValue : obj[val];
    }

    ngOnDestroy(): void {
        this.subscriptions.forEach((subscription:any )=> {
            subscription = null;
        });
    }

    protected check(obj: any, idKey: string = 'id') {
        const id = obj[idKey];
        const idIndex = this.massIds.indexOf(id);
        if (idIndex == -1) {
            this.massIds.push(id);
        } else {
            this.massIds.splice(idIndex, 1);
        }
    }

    protected resetMassIds() {
        this.massIds = [];
    }

    public getMassIds() {
        return this.massIds;
    }

    getFormValidationErrors(form: any) {
        const errors: string[] = [];
        Object.keys(form.controls).forEach(key => {
            const controlErrors: ValidationErrors = form.get(key).errors;
            if (controlErrors != null) {
                Object.keys(controlErrors).forEach(keyError => {
                    errors.push('Key control: ' + key + ', keyError: ' + keyError + ', err value: ', controlErrors[keyError]);
                });
            }
        });
        return errors;
    }

    public loadKTDropdown() {
        setTimeout(() => {
            KTMenu.createInstances();
        }, 1000);
    }

    public triggerDropdownChanges(obj: any) {
        if (obj == null) {
            $("form select:not(#sortBy, #pageSize)").val(null).trigger('change');
        } else {
            Object.keys(obj).forEach((key) => {
              const fieldValue = obj[key];
              $('select[name="' + key + '"]').val(fieldValue).trigger('change');
            });
        }
    }

    public getOrderStatusBadge(status: string) {
        switch (status) {
          case "Pending":
            return "bg-primary";
          case "Completed":
            return "bg-success";
          case "Placed":
            return "bg-info";
          case "Waiting":
            return "bg-warning";
          case "Cancelled":
            return "bg-danger";
          default:
            return "bg-primary";
        }
      }
}
