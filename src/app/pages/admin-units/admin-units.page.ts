import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { 
  IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonMenuButton,
  IonButton, IonIcon, IonCard, IonBadge, IonGrid, IonRow, 
  IonCol, IonModal, IonItem, IonLabel, IonInput, IonSelect, IonSelectOption,
  IonList // <-- Menambahkan import ion-list yang kurang
} from '@ionic/angular/standalone';

interface Unit {
  id: number;
  nama: string;
  tipe: string;
  harga: number;
  status: string;
}

@Component({
  selector: 'app-admin-units',
  templateUrl: './admin-units.page.html',
  styleUrls: ['./admin-units.page.scss'],
  standalone: true,
  imports: [
    CommonModule, 
    FormsModule,
    IonContent, IonHeader, IonTitle, IonToolbar, IonButtons, IonMenuButton,
    IonButton, IonIcon, IonCard, IonBadge, IonGrid, IonRow, 
    IonCol, IonModal, IonItem, IonLabel, IonInput, IonSelect, IonSelectOption,
    IonList // <-- Menambahkan ke daftar imports
  ]
})
export class AdminUnitsPage implements OnInit {
  // Mengubah nama variabel dari 'units' menjadi 'daftarUnit' agar pas dengan HTML (*ngFor="let unit of daftarUnit")
  daftarUnit: Unit[] = [
    { id: 1, nama: 'Kamar Kos 101', tipe: 'Kos', harga: 1500000, status: 'Tersedia' },
    { id: 2, nama: 'Rumah Kontrakan A', tipe: 'Kontrakan', harga: 2500000, status: 'Terisi' }
  ];

  isModalOpen: boolean = false;
  isEditMode: boolean = false;
  selectedUnitId: number | null = null;

  formUnit = {
    nama: '',
    tipe: '',
    harga: 0,
    status: 'Tersedia'
  };

  constructor() { }

  ngOnInit() {
  }

  // Mengubah nama fungsi dari openAddModal menjadi openTambahModal sesuai (click) di HTML
  openTambahModal() {
    this.isEditMode = false;
    this.selectedUnitId = null;
    this.formUnit = {
      nama: '',
      tipe: '',
      harga: 0,
      status: 'Tersedia'
    };
    this.isModalOpen = true;
  }

  openEditModal(unit: Unit) {
    this.isEditMode = true;
    this.selectedUnitId = unit.id;
    this.formUnit = {
      nama: unit.nama,
      tipe: unit.tipe,
      harga: unit.harga,
      status: unit.status
    };
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
  }

  simpanUnit() {
    if (this.isEditMode && this.selectedUnitId !== null) {
      const index = this.daftarUnit.findIndex(u => u.id === this.selectedUnitId);
      if (index !== -1) {
        this.daftarUnit[index] = {
          id: this.selectedUnitId,
          ...this.formUnit
        };
      }
    } else {
      const newId = this.daftarUnit.length > 0 ? Math.max(...this.daftarUnit.map(u => u.id)) + 1 : 1;
      this.daftarUnit.push({
        id: newId,
        ...this.formUnit
      });
    }
    this.closeModal();
  }

  hapusUnit(id: number) {
    if (confirm('Apakah Anda yakin ingin menghapus unit ini?')) {
      this.daftarUnit = this.daftarUnit.filter(u => u.id !== id);
    }
  }
}