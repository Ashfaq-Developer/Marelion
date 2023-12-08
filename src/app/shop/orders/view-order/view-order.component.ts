import { Component, EventEmitter, Output } from '@angular/core';
import { AbstractBaseComponent } from 'src/app/core/class/abstract.base.component';
import { OrderService } from '../order.service';
import { DomSanitizer, SafeHtml, SafeResourceUrl, SafeScript, SafeStyle, SafeUrl } from '@angular/platform-browser';
import { InvoiceDownloadOptions } from 'src/app/shared/models/orders.modal';

@Component({
  selector: 'app-view-order',
  templateUrl: './view-order.component.html',
  styleUrls: ['./view-order.component.css']
})
export class ViewOrderComponent extends AbstractBaseComponent {

  public invoiceHTML: SafeHtml;

  constructor(
    private orderService: OrderService,
    protected override sanitizer: DomSanitizer
  ) {
    super(sanitizer);
  }

  @Output() public emitData = new EventEmitter();

  public close() {
    this.emitData.emit({ name: 'close' });
  }
  public logout() {
    this.emitData.emit({ name: 'logout' });
  }

  public async setData(invoiceId: number) {
    try {
      this.loadingStart();
      const options: InvoiceDownloadOptions = {
        includeThumbnails: true,
    };
      let response = await this.orderService.getInvoiceHTMLAsync(invoiceId, options);
      this.invoiceHTML = (response.item1);
      this.loadingFinished();
    } catch(error) {
      this.loadingFinished();
    }
  }

  public transform(value: any, type: string): SafeHtml | SafeStyle | SafeScript | SafeUrl | SafeResourceUrl {
    switch (type) {
        case 'html':
            return this.sanitizer.bypassSecurityTrustHtml(value);
        case 'style':
            return this.sanitizer.bypassSecurityTrustStyle(value);
        case 'script':
            return this.sanitizer.bypassSecurityTrustScript(value);
        case 'url':
            return this.sanitizer.bypassSecurityTrustUrl(value);
        case 'resourceUrl':
            return this.sanitizer.bypassSecurityTrustResourceUrl(value);
        default:
            throw new Error(`Invalid safe type specified: ${type}`);
    }
  }
}
