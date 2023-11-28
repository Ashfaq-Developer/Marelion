import { Component } from '@angular/core';
import { CreateAddressesComponent } from '../create-addresses/create-addresses.component';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { Address } from 'src/app/shared/models/customer-addresses.model';

@Component({
  selector: 'app-addresses',
  templateUrl: './addresses.component.html',
  styleUrls: ['./addresses.component.css']
})
export class AddressesComponent {
  public modalRef: NgbModalRef;

  constructor(
    protected modalService: NgbModal,
  ){}



  public CreateUpdateAddress(address: Address = null) {
    this.modalRef = this.modalService.open(CreateAddressesComponent, {
      backdrop: 'static',
      keyboard: false,
      size: 'lg',
      fullscreen: 'md',
    });
    this.modalRef.componentInstance.setData(address);
    this.modalRef.componentInstance.emitData.subscribe((event: any) => {
      switch(event.name) {
        case 'close':
          this.modalRef.close();
          break;
      } 
    })
  }
}
