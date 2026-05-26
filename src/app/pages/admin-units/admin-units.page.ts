import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonButton, IonCard, IonCardContent } from '@ionic/angular/standalone';

@Component({
  selector: 'app-admin-units',
  templateUrl: './admin-units.page.html',
  standalone: true,
  imports: [CommonModule, IonContent, IonButton, IonCard, IonCardContent]
})
export class AdminUnitsPage {
  daftarUnit = [
    { 
      nama: 'Tower Alpha — Room 10A', 
      sewa: { harian: 500000, mingguan: 3000000, bulanan: 10000000, tahunan: 100000000 },
      jual: 1200000000,
      status: 'Terisi' 
    },
    { 
      nama: 'Tower Beta — Suite 05C', 
      sewa: { harian: 800000, mingguan: 5000000, bulanan: 18000000, tahunan: 180000000 },
      jual: 2500000000,
      status: 'Kosong' 
    }
  ];

  editUnit(unit: any) { alert('Edit: ' + unit.nama); }
}