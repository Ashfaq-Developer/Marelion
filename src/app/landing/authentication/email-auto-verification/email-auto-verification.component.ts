import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AbstractBaseComponent } from 'src/app/core/class/abstract.base.component';
import { EmailVerficationPayload, Response } from 'src/app/shared/models/response';
import { SharedService } from 'src/app/shared/shared.service';

@Component({
  selector: 'app-email-auto-verification',
  templateUrl: './email-auto-verification.component.html',
  styleUrls: ['./email-auto-verification.component.css']
})
export class EmailAutoVerificationComponent extends AbstractBaseComponent{
  constructor (
    private activatedRoute: ActivatedRoute,
    private sharedService: SharedService,
    private router: Router
  ) {super();}

  ngOnInit () {
    this.activatedRoute.params.subscribe((params: any) => {
      if(params.token) {
        this.verifyEmailToken(params.token);
      } else {
        this.router.navigateByUrl('/');
      }
    });
  }

  private async verifyEmailToken(token: string) {
    try {
      this.loadingStart();
      const payload: EmailVerficationPayload = {
        token: token
      };
      const response: Response = await this.sharedService.asyncEmailTokenVarification(payload);
      if(response.statusCode == 200) {
        this.router.navigate(['/auth/'], {queryParams: {message: 'Email Verified Successfully, Please processed to login.', type: 'success'}})
      } else if(response.statusCode == 403) {
        this.router.navigate(['/auth/'], {queryParams: {message: 'Verification token invalid!', type: 'error'}})
      }
      this.loadingFinished();
    } catch (error) {
      this.loadingFinished();
      console.log('====================================');
      console.log(error);
      console.log('====================================');
    }
  }
}
