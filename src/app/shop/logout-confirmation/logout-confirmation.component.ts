import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-logout-confirmation',
  templateUrl: './logout-confirmation.component.html',
  styleUrls: ['./logout-confirmation.component.css']
})
export class LogoutConfirmationComponent {
  @Output() public emitData = new EventEmitter();

  public close() {
    this.emitData.emit({ name: 'close' });
  }
  public logout() {
    this.emitData.emit({ name: 'logout' });
  }
}
