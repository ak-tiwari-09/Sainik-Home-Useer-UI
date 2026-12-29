import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  // Admin Module
  {
    path: 'admin',
    loadChildren: () => import('./features/Admin/admin.module').then((m) => m.AdminModule)
  },

  // User Module (Home, Auth, and Protected User Portal)
  {
    path: '',
    loadChildren: () => import('./features/User/user.module').then((m) => m.UserModule)
  },

  // Fallback Route
  {
    path: '**',
    redirectTo: ''
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
