import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoggedInGuard } from './service/loggedIn.guard';

@NgModule({
  declarations: [],
  imports: [CommonModule],
  providers: [LoggedInGuard],
})
export class CoreModule {}
