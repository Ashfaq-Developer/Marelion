export interface Response {
    message: string;
    errors: any[];
    success: boolean;
    data: any[];
    statusCode: number;
}

export interface EmailVerficationPayload {
    token: string;
}