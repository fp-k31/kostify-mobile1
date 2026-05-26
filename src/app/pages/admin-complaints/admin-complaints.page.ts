import { Component, OnInit } from '@angular/core';
import { IonicModule, AlertController, ToastController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { Komplain, MaintenanceRequest } from '../../models/dwellflow.models';

@Component({
  selector: 'app-admin-complaints',
  templateUrl: './admin-complaints.page.html',
  styleUrls: ['./admin-complaints.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule],
  host: { class: 'ion-page' }
})
export class AdminComplaintsPage implements OnInit {
  activeTab: 'komplain' | 'maintenance' = 'komplain';
  komplains: Komplain[] = [];
  maintenances: MaintenanceRequest[] = [];
  isLoading = true;

  constructor(
    private api: ApiService,
    private alert: AlertController,
    private toast: ToastController
  ) {}

  ngOnInit() { this.loadData(); }

  loadData() {
    this.isLoading = true;
    this.api.getKomplains().subscribe(d => { this.komplains = d; this.isLoading = false; });
    this.api.getMaintenances().subscribe(d => { this.maintenances = d; });
  }

  onTabChange(e: any) { this.activeTab = e.detail.value; }

  // ── KOMPLAIN ──
  async prosesKomplain(k: Komplain) {
    const al = await this.alert.create({
      header: `Proses: ${k.judulKomplain}`,
      inputs: [{ name: 'catatan', type: 'textarea', placeholder: 'Catatan penanganan...' }],
      buttons: [
        { text: 'Batal', role: 'cancel' },
        {
          text: 'In Progress', cssClass: 'alert-button-confirm',
          handler: (d) => { this.updateKomplain(k, 'in_progress', d.catatan); }
        },
        {
          text: 'Selesai', cssClass: 'alert-button-success',
          handler: (d) => { this.updateKomplain(k, 'completed', d.catatan); }
        }
      ]
    });
    await al.present();
  }

  updateKomplain(k: Komplain, status: Komplain['statusKomplain'], catatan?: string) {
    this.api.updateKomplainStatus(k.id, status, catatan).subscribe(() => {
      this.showToast('Status komplain diperbarui ✓', 'success');
      this.loadData();
    });
  }

  // ── MAINTENANCE ──
  async prosesMaintenance(m: MaintenanceRequest) {
    const al = await this.alert.create({
      header: `Proses: ${m.judulMaintenance}`,
      inputs: [
        { name: 'teknisi', type: 'text', placeholder: 'Nama teknisi / vendor' },
        { name: 'catatan', type: 'textarea', placeholder: 'Catatan pekerjaan...' }
      ],
      buttons: [
        { text: 'Batal', role: 'cancel' },
        {
          text: 'Jadwalkan', cssClass: 'alert-button-confirm',
          handler: (d) => { this.updateMaintenance(m, 'scheduled', d.catatan); }
        },
        {
          text: 'Selesai', cssClass: 'alert-button-success',
          handler: (d) => { this.updateMaintenance(m, 'completed', d.catatan); }
        }
      ]
    });
    await al.present();
  }

  updateMaintenance(m: MaintenanceRequest, status: MaintenanceRequest['statusMaintenance'], catatan?: string) {
    this.api.updateMaintenanceStatus(m.id, status, catatan).subscribe(() => {
      this.showToast('Status maintenance diperbarui ✓', 'success');
      this.loadData();
    });
  }

  async showToast(msg: string, color: string) {
    const t = await this.toast.create({ message: msg, duration: 2000, color, position: 'bottom' });
    await t.present();
  }

  prioritasColor(p: string): string {
    return { low: 'success', medium: 'warning', high: 'danger', critical: 'dark' }[p] ?? 'medium';
  }

  komplainStatusColor(s: string): string {
    return { pending: 'warning', in_progress: 'primary', completed: 'success', rejected: 'danger' }[s] ?? 'medium';
  }

  maintenanceStatusColor(s: string): string {
    return { pending: 'warning', scheduled: 'primary', in_progress: 'tertiary', completed: 'success', cancelled: 'danger' }[s] ?? 'medium';
  }

  komplainStatusLabel(s: string): string {
    return { pending: 'Menunggu', in_progress: 'Diproses', completed: 'Selesai', rejected: 'Ditolak' }[s] ?? s;
  }

  maintenanceStatusLabel(s: string): string {
    return { pending: 'Menunggu', scheduled: 'Dijadwalkan', in_progress: 'Dikerjakan', completed: 'Selesai', cancelled: 'Batal' }[s] ?? s;
  }
}