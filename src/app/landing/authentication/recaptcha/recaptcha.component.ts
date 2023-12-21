import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'app-recaptcha',
  templateUrl: './recaptcha.component.html',
  styleUrls: ['./recaptcha.component.css']
})
export class RecaptchaComponent {
  @Output() resolver = new EventEmitter();

  constructor() { }
  ngOnInit(): void {

  }

  public handleSuccess(event: any) {
    console.log('recaptcha status resolved', event);

  }
}
