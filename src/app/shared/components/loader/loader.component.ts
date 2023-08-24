import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-loader',
  templateUrl: './loader.component.html',
  styleUrls: ['./loader.component.css']
})
export class LoaderComponent {
@Input() public width: number = 150;
@Input() public height: number = 200;
@Input() public message: string = 'Loading...';
}
