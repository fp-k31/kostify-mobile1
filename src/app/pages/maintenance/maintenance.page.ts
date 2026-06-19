import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, LoadingController, ToastController } from '@ionic/angular';
import { MaintenanceService } from '../../services/maintenance.service';
import { UnitService } from '../../services/unit.service';

@Component({
  standalone: false,
  selector: 'app-perbaikan',  templateUrl: './maintenance.page.html',
  styleUrls: ['./maintenance.page.scss']
})
export class MaintenancePage implements OnInit {
  maintenances: any[] = [];
  units: any[] = [];
  showForm = false;
  selectedFile: File | null = null;
  form: any = { unit_id: '', title: '', description: '', category: 'electrical', priority: 'medium' };

  constructor(
    private svc: MaintenanceService,
    private unitSvc: UnitService,
    private loading: LoadingController,
    private toast: ToastController
  ) {}

  ngOnInit(): void {
    this.load();
    this.unitSvc.getMyUnits().subscribe((r: any) => this.units = r.units || []);
  }

  load(ev?: any): void {
    this.svc.getAll().subscribe({
      next: (r: any) => { this.maintenances = r.maintenances || []; ev?.target?.complete(); },
      error: () => ev?.target?.complete()
    });
  }

  onFileSelected(event: any): void {
    this.selectedFile = event.target.files?.[0] || null;
  }

  async submit(): Promise<void> {
    if (!this.form.unit_id || !this.form.title || !this.form.description || !this.selectedFile) {
      await this.show('Lengkapi data dan foto bukti perbaikan.', 'warning');
      return;
    }

    const fd = new FormData();
    fd.append('unit_id', String(this.form.unit_id));
    fd.append('title', this.form.title);
    fd.append('description', this.form.description);
    fd.append('category', this.form.category);
    fd.append('priority', this.form.priority);
    fd.append('photo', this.selectedFile);

    const l = await this.loading.create({ message: 'Mengirim request...' });
    await l.present();

    this.svc.create(fd).subscribe({
      next: async () => {
        await l.dismiss();
        await this.show('Request perbaikan terkirim.', 'success');
        this.form = { unit_id: '', title: '', description: '', category: 'electrical', priority: 'medium' };
        this.selectedFile = null;
        this.showForm = false;
        this.load();
      },
      error: async (e) => {
        await l.dismiss();
        await this.show(e?.error?.message || 'Gagal mengirim request.', 'danger');
      }
    });
  }

  statusLabel(status: string): string {
    const labels: any = { pending: 'Menunggu', approved: 'Disetujui', in_progress: 'Diproses', completed: 'Selesai', rejected: 'Ditolak' };
    return labels[status] || status;
  }

  payerLabel(payer: string): string {
    const labels: any = { pengelola: 'Pengelola', tenant: 'Pengguna', belum_ditentukan: 'Belum ditentukan' };
    return labels[payer] || 'Belum ditentukan';
  }

  async show(message: string, color: string): Promise<void> {
    (await this.toast.create({ message, color, duration: 2400, position: 'top' })).present();
  }

  cls(s: string): string {
    return s === 'completed' ? 'success' : s === 'approved' || s === 'in_progress' ? 'info' : s === 'pending' ? 'pending' : 'danger';
  }
}
