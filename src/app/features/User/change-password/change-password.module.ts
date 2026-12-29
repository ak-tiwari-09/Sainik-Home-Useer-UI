import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { MatIconModule } from '../../../shared/mat-icon/mat-icon.module';
import { ChangePasswordComponent } from './change-password.component';

const routes: Routes = [{ path: '', component: ChangePasswordComponent }];

@NgModule({
  declarations: [ChangePasswordComponent],
  imports: [CommonModule, FormsModule, MatIconModule, RouterModule.forChild(routes)]
})
export class ChangePasswordModule {}
