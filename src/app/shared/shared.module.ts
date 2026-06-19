import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { IonicModule } from '@ionic/angular';

import { AppPageHeaderComponent } from '../components/app-page-header/app-page-header.component';

@NgModule({
  declarations: [AppPageHeaderComponent],
  imports: [CommonModule, RouterModule, IonicModule],
  exports: [AppPageHeaderComponent]
})
export class SharedModule {}
