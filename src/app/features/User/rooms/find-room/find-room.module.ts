import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Routes } from '@angular/router';
import { MatIconModule } from '../../../../shared/mat-icon/mat-icon.module';
import { FindRoomComponent } from './find-room.component';
import { BookRoomComponent } from '../book-room/book-room.component';

const routes: Routes = [{ path: '', component: FindRoomComponent }];

@NgModule({
  declarations: [FindRoomComponent, BookRoomComponent],
  imports: [CommonModule, FormsModule, MatIconModule, RouterModule.forChild(routes)]
})
export class FindRoomModule {}
