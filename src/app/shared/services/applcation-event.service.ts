import { EventEmitter, Injectable, Output } from "@angular/core";
import { GenericEvent } from "../shared/models/generic-event.model";

@Injectable({ providedIn: 'root' })

export class ApplicationEventService{

    public genericEvent = new EventEmitter();
    constructor () {

    }

    public fireGenericEvent(event: GenericEvent) {
        this.genericEvent.emit(event);
    }


}
