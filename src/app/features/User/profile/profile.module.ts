import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { MatIconModule } from '../../../shared/mat-icon/mat-icon.module';
import { ProfileComponent } from './profile.component';
import { EditComponent } from './edit/edit.component';

const routes: Routes = [{ path: '', component: ProfileComponent }];

@NgModule({
  declarations: [ProfileComponent, EditComponent],
  imports: [CommonModule, FormsModule, MatIconModule, RouterModule.forChild(routes)]
})
export class ProfileModule {}
