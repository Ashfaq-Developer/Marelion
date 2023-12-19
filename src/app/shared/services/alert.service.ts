import { Injectable } from "@angular/core";
import Swal, { SweetAlertIcon } from "sweetalert2";


@Injectable({providedIn: 'root'})
export class AlertService {

    constructor () {
    }

    public sucessMessage(title: string = '', message: string) {
        let icon: SweetAlertIcon = 'success';
        let timer: number = 4000;
        return Swal.fire({
            title,
            text: message,
            icon,
            timer,
            showConfirmButton: false,
          });
    }

    public errorMessage(title: string = '', message: string, linkText: string = null, redirectLink: string = null) {
        let icon: SweetAlertIcon = 'error';
        let timer: number = 4000;
        return Swal.fire({
            title,
            text: message,
            icon,
            // timer,
            showConfirmButton: false,
            footer: linkText!=null ? `<a href="${redirectLink}">${linkText}</a>` : null
          });
    }

    public warningMessage(title: string = '', message: string, linkText: string = null, redirectLink: string = null) {
        let icon: SweetAlertIcon = 'warning';
        let timer: number = 3000;
        return Swal.fire({
            title,
            text: message,
            icon,
            timer,
            showConfirmButton: false,
            footer: linkText!=null ? `<a href="${redirectLink}">${linkText}</a>` : null
          });
    }
}