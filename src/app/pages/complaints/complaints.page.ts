import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { IonicModule, ToastController } from '@ionic/angular';
import { environment } from '../../../environments/environment';
import { AuthService } from '../../services/auth.service';
import { AppPageHeaderComponent } from '../../components/app-page-header/app-page-header.component';

@Component({
  standalone: false,
  selector: 'app-support',  templateUrl: './complaints.page.html',
  styleUrls: ['./complaints.page.scss']
})
export class ComplaintsPage implements OnInit {
  user: any;
  mode: 'complaint' | 'maintenance' = 'complaint';

  units: any[] = [];
  complaints: any[] = [];
  maintenances: any[] = [];

  form = {
    unit_id: '',
    title: '',
    description: '',
    category: 'lainnya',
    priority: 'medium'
  };

  selectedFile: File | null = null;

  constructor(
    private http: HttpClient,
    private auth: AuthService,
    private toast: ToastController
  ) {}

  ngOnInit(): void {
    this.user = this.auth.getUser();
    this.loadData();
  }

  ionViewWillEnter(): void {
    this.user = this.auth.getUser();
    this.loadData();
  }

  loadData(): void {
    this.http.get<any>(`${environment.apiUrl}/units?mine=1`).subscribe({
      next: res => this.units = res.units || res.data || []
    });

    this.http.get<any>(`${environment.apiUrl}/complaints`).subscribe({
      next: res => this.complaints = res.complaints || res.data || []
    });

    this.http.get<any>(`${environment.apiUrl}/maintenances`).subscribe({
      next: res => this.maintenances = res.maintenances || res.data || []
    });
  }

  get avatarText(): string {
    return (this.user?.name || 'KF').substring(0, 2).toUpperCase();
  }

  setMode(value: 'complaint' | 'maintenance'): void {
    this.mode = value;
    this.form.category = 'lainnya';
    this.selectedFile = null;
  }

  onFileSelected(event: any): void {
    this.selectedFile = event.target.files?.[0] || null;
  }

  submit(): void {
    const url = this.mode === 'complaint'
      ? `${environment.apiUrl}/complaints`
      : `${environment.apiUrl}/maintenances`;

    if (!this.form.unit_id || !this.form.title.trim() || !this.form.description.trim()) {
      this.show('Kamar, judul, dan deskripsi wajib diisi.', 'warning');
      return;
    }

    if (this.mode === 'maintenance' && !this.selectedFile) {
      this.show('Foto bukti perbaikan wajib diunggah.', 'warning');
      return;
    }

    const formData = new FormData();
    formData.append('unit_id', String(this.form.unit_id));
    formData.append('title', this.form.title);
    formData.append('description', this.form.description);
    formData.append('category', this.form.category);
    formData.append('priority', this.form.priority);
    if (this.selectedFile) {
      formData.append('photo', this.selectedFile);
    }

    this.http.post<any>(url, formData).subscribe({
      next: async () => {
        await this.show('Request berhasil dikirim ke Admin Kos terkait.', 'success');
        this.resetForm();
        this.loadData();
      },
      error: async err => {
        await this.show(err?.error?.message || 'Request gagal dikirim.', 'danger');
      }
    });
  }

  resetForm(): void {
    this.form = {
      unit_id: '',
      title: '',
      description: '',
      category: 'lainnya',
      priority: 'medium'
    };
    this.selectedFile = null;
  }

  get activeList(): any[] {
    return this.mode === 'complaint' ? this.complaints : this.maintenances;
  }



  statusLabel(status: string): string {
    const labels: Record<string, string> = {
      pending: 'Menunggu',
      process: 'Diproses',
      in_progress: 'Diproses',
      resolved: 'Selesai',
      rejected: 'Ditolak',
      closed: 'Ditutup'
    };
    return labels[status || 'pending'] || status || 'Menunggu';
  }

  statusClass(status: string): string {
    if (['resolved', 'closed'].includes(status)) return 'done';
    if (['process', 'in_progress'].includes(status)) return 'process';
    if (['rejected'].includes(status)) return 'failed';
    return 'waiting';
  }

  priorityLabel(priority: string): string {
    const labels: Record<string, string> = {
      low: 'Prioritas rendah',
      medium: 'Prioritas sedang',
      high: 'Prioritas tinggi',
      urgent: 'Darurat'
    };
    return labels[priority || 'medium'] || 'Prioritas sedang';
  }

  categoryLabel(category: string): string {
    const labels: Record<string, string> = {
      fasilitas: 'Fasilitas',
      keamanan: 'Keamanan',
      kebersihan: 'Kebersihan',
      tetangga: 'Tetangga',
      plumbing: 'Air / Pipa',
      electrical: 'Listrik',
      furniture: 'Fasilitas kamar',
      structural: 'Bangunan',
      lainnya: 'Lainnya'
    };
    return labels[category || 'lainnya'] || 'Lainnya';
  }

  async openPhoto(item: any): Promise<void> {
    const endpoint = this.mode === 'complaint'
      ? `${environment.apiUrl}/media/complaints/${item.id}/photo`
      : `${environment.apiUrl}/media/maintenances/${item.id}/photo`;

    this.http.get(endpoint, { responseType: 'blob' }).subscribe({
      next: (blob) => this.openBlob(blob),
      error: async () => await this.show('Foto bukti tidak dapat dibuka. Coba muat ulang halaman.', 'danger')
    });
  }

  private openBlob(blob: Blob): void {
    const url = URL.createObjectURL(blob);
    const viewer = window.open('', '_blank');

    if (viewer) {
      viewer.location.href = url;
    } else {
      window.location.href = url;
    }

    setTimeout(() => URL.revokeObjectURL(url), 60000);
  }

  private async show(message: string, color: string): Promise<void> {
    const toast = await this.toast.create({
      message,
      color,
      duration: 2300,
      position: 'top'
    });

    await toast.present();
  }
}