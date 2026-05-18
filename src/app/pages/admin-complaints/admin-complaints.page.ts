import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-admin-complaints',
  templateUrl: './admin-complaints.page.html',
  styleUrls: ['./admin-complaints.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class AdminComplaintsPage implements OnInit {
  constructor() { }
  ngOnInit() { }
}