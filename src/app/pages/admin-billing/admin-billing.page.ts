import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-admin-billing',
  templateUrl: './admin-billing.page.html',
  styleUrls: ['./admin-billing.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class AdminBillingPage implements OnInit {
  constructor() { }
  ngOnInit() { }
}