import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

const routes: Routes = [
  {
    path: '',
    component: TabsPage,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', loadChildren: () => import('../pages/home/home.module').then(m => m.HomePageModule) },
      { path: 'units', loadChildren: () => import('../pages/units/units.module').then(m => m.UnitsPageModule) },
      { path: 'units/:id', loadChildren: () => import('../pages/unit-detail/unit-detail.module').then(m => m.UnitDetailPageModule) },
      { path: 'bookings', loadChildren: () => import('../pages/bookings/bookings.module').then(m => m.BookingsPageModule) },
      { path: 'billings', loadChildren: () => import('../pages/billings/billings.module').then(m => m.BillingsPageModule) },
      { path: 'complaints', loadChildren: () => import('../pages/complaints/complaints.module').then(m => m.ComplaintsPageModule) },
      { path: 'maintenance', loadChildren: () => import('../pages/maintenance/maintenance.module').then(m => m.MaintenancePageModule) },
      { path: 'history', loadChildren: () => import('../pages/history/history.module').then(m => m.HistoryPageModule) },
      { path: 'profile', loadChildren: () => import('../pages/profile/profile.module').then(m => m.ProfilePageModule) }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TabsPageRoutingModule {}
