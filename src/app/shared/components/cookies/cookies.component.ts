import { Component } from '@angular/core';
import { LocalStorageService } from 'src/app/landing/authentication/local-storage.service';

@Component({
  selector: 'app-cookies',
  templateUrl: './cookies.component.html',
  styleUrls: ['./cookies.component.css']
})
export class CookiesComponent {
  public isShow = false;
  private readonly LOCAL_STORAGE_KEY: string = 'COOKIE_PERMISSION';

  constructor(
    private localStorageService: LocalStorageService
  ){}

  ngOnInit() {
    setTimeout(()=> {
      this.checkExistPermission()
    }, 3000)
  }

  private checkExistPermission() {
    let isExist = this.localStorageService.getItem(this.LOCAL_STORAGE_KEY);
    if(isExist == null) {
      this.isShow = true;
    } else {
      this.isShow = false;
    }
  }

  public acceptCookie() {
    this.localStorageService.setItem(this.LOCAL_STORAGE_KEY, true);
    this.isShow = false;
  }

  public declinedCookie() {
    this.localStorageService.setItem(this.LOCAL_STORAGE_KEY, false);
    this.isShow = false;
  }

}
