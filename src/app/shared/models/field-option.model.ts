export interface FieldOption {
    id?: number;
    type_id?: number;
    name?: string;
    short_name?: string;
    description?: string;
    sort_order?: number;
    recordState?: RecordState;
    type_description?: string;
}

export interface FieldOptionType {
    id: number;
    type_description: string;
    comment: string;
    created_at: Date;
    updated_at: Date;
    fieldOptions: FieldOption[];
}

export interface FieldOptionTypeCompanyMap {
    id: number;
    company_id: number;
    field_option_type_id: number;
    fieldOptionTypes: FieldOptionType[];
    created_at?: any;
    updated_at?: any;
}

export interface FieldOptionTypeCompanyMapResponse {
    field_option_types_company_map: FieldOptionTypeCompanyMap[];
}

export enum RecordState {
    Insert,
    Update,
    Delete,
    NoChange
}



