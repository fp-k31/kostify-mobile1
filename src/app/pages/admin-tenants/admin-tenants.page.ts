import { Component, OnInit } from '@angular/core';
import { IonicModule, AlertController, ToastController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Tenant } from '../../models/dwellflow.models';

@Component({
  selector: 'app-admin-tenants',
  templateUrl: './admin-tenants.page.html',
  styleUrls: ['./admin-tenants.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
  host: { class: 'ion-page' }
})
export class AdminTenantsPage implements OnInit {
  tenants: Tenant[] = [];
  filtered: Tenant[] = [];
  searchQuery = '';
  isLoading = true;
  showModal = false;
  isEditing = false;

  form: Partial<Tenant> = this.blankForm();

  constructor(
    private api: ApiService,
    private alert: AlertController,
    private toast: ToastController
  ) {}

  ngOnInit() { this.loadData(); }

  loadData() {
    this.isLoading = true;
    this.api.getTenants().subscribe(data => {
      this.tenants = data;
      this.applySearch(this.searchQuery);
      this.isLoading = false;
    });
  }

  applySearch(q: string) {
    this.searchQuery = q;
    const lower = q.toLowerCase();
    this.filtered = !q.trim()
      ? [...this.tenants]
      : this.tenants.filter(t =>
          t.namaLengkap.toLowerCase().includes(lower) ||
          t.email.toLowerCase().includes(lower) ||
          (t.jenisUsaha ?? '').toLowerCase().includes(lower)
        );
  }

  onSearch(event: any) { this.applySearch(event.detail.value ?? ''); }

  openAdd() {
    this.isEditing = false;
    this.form = this.blankForm();
    this.showModal = true;
  }

  openEdit(t: Tenant) {
    this.isEditing = true;
    this.form = { ...t };
    this.showModal = true;
  }

  closeModal() { this.showModal = false; }

  async save() {
    if (!this.form.namaLengkap?.trim() || !this.form.email?.trim() || !this.form.noTelepon?.trim()) {
      this.showToast('Nama, email, dan no. telepon wajib diisi!', 'warning');
      return;
    }

    const payload: Omit<Tenant, 'id'> = {
      namaLengkap:     this.form.namaLengkap!.trim(),
      email:           this.form.email!.trim(),
      noTelepon:       this.form.noTelepon!.trim(),
      noKtp:           this.form.noKtp ?? '',
      alamatDomisili:  this.form.alamatDomisili ?? '',
      jenisUsaha:      this.form.jenisUsaha ?? '',
      tanggalDaftar:   this.form.tanggalDaftar || new Date().toISOString().split('T')[0],
    };

    if (this.isEditing && this.form.id) {
      this.api.updateTenant(this.form.id, payload).subscribe(() => {
        this.showToast('Data tenant diperbarui ✓', 'success');
        this.closeModal();
        this.loadData();
      });
    } else {
      this.api.addTenant(payload).subscribe(() => {
        this.showToast('Tenant baru ditambahkan ✓', 'success');
        this.closeModal();
        this.loadData();
      });
    }
  }

  async hapus(t: Tenant) {
    const al = await this.alert.create({
      header: 'Hapus Tenant',
      message: `Yakin hapus data <strong>${t.namaLengkap}</strong>?`,
      buttons: [
        { text: 'Batal', role: 'cancel' },
        {
          text: 'Hapus', cssClass: 'alert-button-danger',
          handler: () => {
            this.api.deleteTenant(t.id).subscribe(() => {
              this.showToast('Data tenant dihapus', 'danger');
              this.loadData();
            });
          }
        }
      ]
    });
    await al.present();
  }

  formatDate(d: string): string {
    return new Date(d).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  }

  async showToast(message: string, color: string) {
    const t = await this.toast.create({ message, duration: 2500, color, position: 'bottom' });
    await t.present();
  }

  private blankForm(): Partial<Tenant> {
    return { namaLengkap: '', email: '', noTelepon: '', noKtp: '', alamatDomisili: '', jenisUsaha: '', tanggalDaftar: '' };
  }

  get totalTenant() { return this.tenants.length; }
}
