import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';

import { SharedModule } from '../../shared/shared.module';
import { ComplaintsPage } from './complaints.page';
import { ComplaintsPageRoutingModule } from './complaints-routing.module';

@NgModule({
  declarations: [ComplaintsPage],
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RouterModule,
    SharedModule,
    ComplaintsPageRoutingModule
  ]
})
export class ComplaintsPageModule {}
