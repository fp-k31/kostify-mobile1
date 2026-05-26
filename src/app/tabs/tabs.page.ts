import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-tabs',
  standalone: true,
  imports: [IonicModule],
  template: `
    <ion-tabs>
      <ion-router-outlet></ion-router-outlet>
      <ion-tab-bar slot="bottom">
        <ion-tab-button tab="dashboard" href="/tabs/dashboard">
          <ion-icon name="home"></ion-icon><ion-label>Dashboard</ion-label>
        </ion-tab-button>
        <ion-tab-button tab="bookings" href="/tabs/bookings">
          <ion-icon name="calendar"></ion-icon><ion-label>Booking</ion-label>
        </ion-tab-button>
        <ion-tab-button tab="complaints" href="/tabs/complaints">
          <ion-icon name="alert"></ion-icon><ion-label>Komplain</ion-label>
        </ion-tab-button>
        <ion-tab-button tab="billing" href="/tabs/billing">
          <ion-icon name="card"></ion-icon><ion-label>Tagihan</ion-label>
        </ion-tab-button>
      </ion-tab-bar>
    </ion-tabs>
  `
})
export class TabsPage {}