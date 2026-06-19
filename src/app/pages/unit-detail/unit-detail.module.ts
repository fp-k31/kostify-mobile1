import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';

import { SharedModule } from '../../shared/shared.module';
import { UnitDetailPage } from './unit-detail.page';
import { UnitDetailPageRoutingModule } from './unit-detail-routing.module';

@NgModule({
  declarations: [UnitDetailPage],
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RouterModule,
    SharedModule,
    UnitDetailPageRoutingModule
  ]
})
export class UnitDetailPageModule {}
