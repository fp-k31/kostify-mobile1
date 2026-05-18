import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-admin-maintenances',
  templateUrl: './admin-maintenances.page.html',
  styleUrls: ['./admin-maintenances.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class AdminMaintenancesPage implements OnInit {
  constructor() { }
  ngOnInit() { }
}