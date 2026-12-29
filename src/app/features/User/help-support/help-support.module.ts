import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { MatIconModule } from '../../../shared/mat-icon/mat-icon.module';
import { HelpSupportComponent } from './help-support.component';

const routes: Routes = [{ path: '', component: HelpSupportComponent }];

@NgModule({
  declarations: [HelpSupportComponent],
  imports: [CommonModule, FormsModule, MatIconModule, RouterModule.forChild(routes)]
})
export class HelpSupportModule {}
