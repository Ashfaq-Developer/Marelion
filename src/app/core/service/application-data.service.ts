import { Injectable } from '@angular/core';
import { BaseAPIClass } from '../class/baseAPI.class';
import { firstValueFrom } from 'rxjs';
import { FieldOption, FieldOptionType } from 'src/app/shared/models/field-option.model';

@Injectable({ providedIn: 'root' })

export class ApplicationDataService extends BaseAPIClass {
    protected FETCH_APP_DATA = 'app-data';
    protected FETCH_CUSTOMER = 'customers-by-user-id/{userId}/show';

    private appData: any = null;
    private customerProfile: any = null;

    public isAppDataAvailable() {
        return this.appData != null;
    }

    public async fetchAppDataAsync() {
        return await firstValueFrom(this.getAsync<Response>(this.FETCH_APP_DATA, {}, {}, false));
    }

    public async getAppData() {
        this.appData = (this.appData == null) ? await this.fetchAppDataAsync() : this.appData;
        if (Array.isArray(this.appData)) {
            this.appData = null;
        }
        return this.appData;
    }

    public async refreshAppData() {
        this.appData = await this.fetchAppDataAsync();
    }

    public async getUserCompany() {
        if (this.appData == null) {
            await this.getAppData();
        }
        if (this.appData.me != null) {
            return this.appData.me.company;
        } else {
            return null;
        }
    }

    public async fetchCustomerProfile(userId: number) {
        const url = this.FETCH_CUSTOMER.replace('{userId}', userId.toString());
        return await firstValueFrom(this.getAsync<Response>(url, {}, {}, false));
    }


    public async getCustomerProfile(userId: number) {
        if (this.customerProfile == null) {
            const profile: any = await this.fetchCustomerProfile(userId);
            if (profile?.data?.length) {
                this.customerProfile = profile?.data[0];
            }
        }
        return this.customerProfile;
    }

    public async getCompanySuppliers() {
        if (this.appData == null) {
            await this.getAppData();
        }
        if (this.appData.me != null) {
            return this.appData.suppliers;
        } else {
            return null;
        }
    }

    public async getCompanyCategories() {
        if (this.appData == null) {
            await this.getAppData();
        }
        if (this.appData.me != null) {
            return this.appData.categories;
        } else {
            return null;
        }
    }

    public async getCompanyGroups() {
        if (this.appData == null) {
            await this.getAppData();
        }
        if (this.appData.me != null) {
            return this.appData.groups;
        } else {
            return null;
        }
    }

     public async getUser() {
        if (this.appData == null) {
            await this.getAppData();
        }
        if (this.appData.me != null) {
            return this.appData.me;
        } else {
            return null;
        }
    }

    public async getUserRole() {
        if (this.appData == null) {
            await this.getAppData();
        }
        if (this.appData.me != null) {
            return this.appData.me.role;
        } else {
            return null;
        }
    }

    public async getUserStore() {
        if (this.appData == null) {
            await this.getAppData();
        }
        return this.appData.store;
    }

    public async getFieldOptions() {
        if (this.appData == null) {
            await this.getAppData();
        }
        return this.appData.fieldOptions;
    }

    public flushAppData() {
        this.appData = null;
    }

    public getFieldOptionsByTypeId(typeId: number) {
        const fieldOptions: FieldOption[] = this.appData.fieldOptions.filter((fieldOptionType: FieldOptionType) => {
            if(fieldOptionType.id == typeId) {
                return fieldOptionType;
            }
        })[0].fieldOptions;
        return fieldOptions;
    }

    public async getSystemInformation() {
        if (this.appData == null) {
            await this.getAppData();
        }
        return this.appData.systemInformation;
    }
}
