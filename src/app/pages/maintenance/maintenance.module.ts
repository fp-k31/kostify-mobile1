import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';

import { SharedModule } from '../../shared/shared.module';
import { MaintenancePage } from './maintenance.page';
import { MaintenancePageRoutingModule } from './maintenance-routing.module';

@NgModule({
  declarations: [MaintenancePage],
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RouterModule,
    SharedModule,
    MaintenancePageRoutingModule
  ]
})
export class MaintenancePageModule {}
