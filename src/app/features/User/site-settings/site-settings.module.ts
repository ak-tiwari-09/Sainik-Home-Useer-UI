import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { MatIconModule } from '../../../shared/mat-icon/mat-icon.module';
import { SiteSettingsComponent } from './site-settings.component';

const routes: Routes = [{ path: '', component: SiteSettingsComponent }];

@NgModule({
  declarations: [SiteSettingsComponent],
  imports: [CommonModule, FormsModule, MatIconModule, RouterModule.forChild(routes)]
})
export class SiteSettingsModule {}
