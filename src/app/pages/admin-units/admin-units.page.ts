import { Component, OnInit } from '@angular/core';
import { IonicModule, AlertController, ToastController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Unit, StatusUnit } from '../../models/dwellflow.models';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-admin-units',
  templateUrl: './admin-units.page.html',
  styleUrls: ['./admin-units.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
  host: { class: 'ion-page' }
})
export class AdminUnitsPage implements OnInit {
  units: Unit[] = [];
  filtered: Unit[] = [];
  isLoading = true;
  activeFilter: StatusUnit | 'all' = 'all';
  showModal = false;
  isEditing = false;

  form: Partial<Unit> & { fasilitasStr: string } = this.blankForm();

  readonly filterOptions: { label: string; value: StatusUnit | 'all'; color: string }[] = [
    { label: 'Semua',      value: 'all',         color: 'dark' },
    { label: 'Tersedia',   value: 'available',   color: 'success' },
    { label: 'Tersewa',    value: 'occupied',    color: 'primary' },
    { label: 'Maintenance',value: 'maintenance', color: 'warning' },
    { label: 'Reserved',   value: 'reserved',    color: 'tertiary' },
  ];

  readonly tipeOptions = [
    'Kamar Kost', 'Kamar Kost Premium', 'Kamar Kost Eksklusif'
  ];

  constructor(
    private api: ApiService,
    private alert: AlertController,
    private toast: ToastController,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.loadData();
    this.route.queryParams.subscribe(params => {
      if (params['action'] === 'add') {
        // Delay slightly to ensure UI is ready or run directly
        setTimeout(() => this.openAdd(), 200);
      }
    });
  }

  loadData() {
    this.isLoading = true;
    this.api.getUnits().subscribe(data => {
      this.units = data;
      this.applyFilter(this.activeFilter);
      this.isLoading = false;
    });
  }

  applyFilter(f: StatusUnit | 'all') {
    this.activeFilter = f;
    this.filtered = f === 'all' ? [...this.units] : this.units.filter(u => u.statusUnit === f);
  }

  // ── OPEN ADD MODAL ──
  openAdd() {
    this.isEditing = false;
    this.form = this.blankForm();
    this.showModal = true;
  }

  // ── OPEN EDIT MODAL ──
  openEdit(unit: Unit) {
    this.isEditing = true;
    this.form = {
      ...unit,
      fasilitasStr: unit.fasilitas.join(', ')
    };
    this.showModal = true;
  }

  closeModal() { this.showModal = false; }

  // ── SAVE (ADD or EDIT) ──
  async save() {
    if (!this.form.nomorUnit?.trim() || !this.form.tipeUnit || !this.form.hargaSewa) {
      this.showToast('Nomor unit, tipe, dan harga wajib diisi!', 'warning');
      return;
    }

    const fasilitas = this.form.fasilitasStr
      ? this.form.fasilitasStr.split(',').map(f => f.trim()).filter(f => f)
      : [];

    const payload: Omit<Unit, 'id'> = {
      nomorUnit:   this.form.nomorUnit!.trim(),
      tipeUnit:    this.form.tipeUnit!,
      luasM2:      Number(this.form.luasM2) || 0,
      hargaSewa:   Number(this.form.hargaSewa) || 0,
      statusUnit:  (this.form.statusUnit as StatusUnit) || 'available',
      lantai:      Number(this.form.lantai) || 1,
      fasilitas,
      deskripsi:   this.form.deskripsi || '',
    };

    if (this.isEditing && this.form.id) {
      this.api.updateUnit(this.form.id, payload).subscribe(() => {
        this.showToast('Unit berhasil diperbarui ✓', 'success');
        this.closeModal();
        this.loadData();
      });
    } else {
      this.api.addUnit(payload).subscribe(() => {
        this.showToast('Unit baru berhasil ditambahkan ✓', 'success');
        this.closeModal();
        this.loadData();
      });
    }
  }

  // ── DELETE ──
  async hapus(unit: Unit) {
    const al = await this.alert.create({
      header: 'Hapus Unit',
      message: `Yakin hapus <strong>${unit.nomorUnit}</strong>? Tindakan ini tidak dapat dibatalkan.`,
      buttons: [
        { text: 'Batal', role: 'cancel' },
        {
          text: 'Hapus', cssClass: 'alert-button-danger',
          handler: () => {
            this.api.deleteUnit(unit.id).subscribe(() => {
              this.showToast('Unit dihapus', 'danger');
              this.loadData();
            });
          }
        }
      ]
    });
    await al.present();
  }

  // ── STATUS COLOR / LABEL ──
  statusColor(s: StatusUnit): string {
    return { available: 'success', occupied: 'primary', maintenance: 'warning', reserved: 'tertiary' }[s] ?? 'medium';
  }
  statusLabel(s: StatusUnit): string {
    return { available: 'Tersedia', occupied: 'Tersewa', maintenance: 'Maintenance', reserved: 'Reserved' }[s] ?? s;
  }

  formatRupiah(n: number): string {
    return 'Rp ' + n.toLocaleString('id-ID');
  }

  async showToast(message: string, color: string) {
    const t = await this.toast.create({ message, duration: 2500, color, position: 'bottom' });
    await t.present();
  }

  private blankForm(): Partial<Unit> & { fasilitasStr: string } {
    return {
      nomorUnit: '', tipeUnit: '', luasM2: 0,
      hargaSewa: 0, statusUnit: 'available',
      lantai: 1, fasilitas: [], deskripsi: '',
      fasilitasStr: ''
    };
  }

  // Getter for summary stats
  get totalUnit()      { return this.units.length; }
  get unitTersedia()   { return this.units.filter(u => u.statusUnit === 'available').length; }
  get unitTersewa()    { return this.units.filter(u => u.statusUnit === 'occupied').length; }
  get unitMaintenance(){ return this.units.filter(u => u.statusUnit === 'maintenance').length; }
}