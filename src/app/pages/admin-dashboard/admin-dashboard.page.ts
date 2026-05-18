import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonMenuButton,
  IonGrid, IonRow, IonCol, IonCard, IonCardContent, IonIcon 
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.page.html',
  styleUrls: ['./admin-dashboard.page.scss'],
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule,
    IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonMenuButton,
    IonGrid, IonRow, IonCol, IonCard, IonCardContent, IonIcon
  ]
})
export class AdminDashboardPage implements OnInit {
  // Mengubah semua data ringkasan ke nilai awal (0) sebelum ditarik dari database
  ringkasan = {
    totalUnit: 0,
    unitTerisi: 0,
    unitTersedia: 0,
    smartApproval: 0,
    automatedBilling: 0,
    tugasAktif: 0,
    perbaikanTeknis: 0,
    komplain: 0
  };

  constructor() { }

  ngOnInit() {
    // Nanti di sini tempat kamu memanggil fungsi service untuk mengambil data riil dari database setelah login
    // contoh: this.loadDashboardData();
  }
}