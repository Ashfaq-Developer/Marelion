import { Directive, ElementRef, Input, OnChanges, OnInit, Renderer2, SimpleChanges } from '@angular/core';

@Directive({
  selector: '[inputAutoFocus]'
})
export class AutoFocusDirective implements OnInit{


  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnInit() {
      this.setFocus();
  }

  private setFocus() {
    this.renderer.selectRootElement(this.el.nativeElement).focus();
  }

}
