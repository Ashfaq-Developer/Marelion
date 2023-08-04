import { Injectable, EventEmitter } from '@angular/core';

@Injectable({providedIn: 'root'})
export class ApplicationEvent {
  public onProfileNeedsRefresh = new EventEmitter<any>();
  public onGenericEvent = new EventEmitter<any>();
  constructor() {
  }
  public fireGenericEvent(event: any) {
    this.onGenericEvent.emit(event);
  }

  public fireProfileNeedsRefresh(data: any) {
    this.onProfileNeedsRefresh.emit(data);
  }
}
