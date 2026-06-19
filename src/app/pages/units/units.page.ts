import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ToastController } from '@ionic/angular';
import { environment } from '../../../environments/environment';
import { AuthService } from '../../services/auth.service';
import { UnitService } from '../../services/unit.service';

@Component({
  standalone: false,
  selector: 'app-units',
  templateUrl: './units.page.html',
  styleUrls: ['./units.page.scss']
})
export class UnitsPage implements OnInit {
  user: any;
  properties: any[] = [];
  units: any[] = [];
  loadingData = false;
  apiError = '';
  search = '';
  genderFilter: 'all' | 'putra' | 'putri' | 'campuran' = 'all';
  selectedPropertyId: number | 'all' = 'all';
  statusFilter: 'all' | 'available' | 'booked' | 'occupied' | 'maintenance' = 'all';

  selectedUnit: any = null;
  startDate = '';
  endDate = '';
  notes = '';

  constructor(
    private http: HttpClient,
    private auth: AuthService,
    private unitService: UnitService,
    private toast: ToastController
  ) {}

  ngOnInit(): void {
    this.user = this.auth.getUser();
    this.loadAll();
  }

  ionViewWillEnter(): void {
    this.user = this.auth.getUser();
    this.loadAll();
  }

  loadAll(): void {
    this.apiError = '';
    this.loadingData = true;
    this.loadProperties();
    this.loadUnits();
  }

  loadProperties(): void {
    const params: any = {};
    if (this.genderFilter !== 'all') params.gender_type = this.genderFilter;
    if (this.search) params.search = this.search;

    this.unitService.getProperties(params).subscribe({
      next: (res: any) => {
        this.properties = res.properties || res.data || [];
      },
      error: () => {
        this.properties = [];
        this.apiError = 'Data kos belum berhasil dimuat. Pastikan backend aktif dan login ulang jika perlu.';
      }
    });
  }

  loadUnits(): void {
    const params: any = {};
    if (this.selectedPropertyId !== 'all') params.property_id = this.selectedPropertyId;
    if (this.genderFilter !== 'all') params.gender_type = this.genderFilter;
    if (this.search) params.search = this.search;

    this.unitService.getAll(params).subscribe({
      next: (res: any) => {
        this.units = res.units || res.data || [];
        this.syncPropertiesFromUnits();
        this.loadingData = false;
      },
      error: () => {
        this.units = [];
        this.loadingData = false;
        this.apiError = 'Data kamar belum berhasil dimuat. Cek API backend, token login, dan hasil seeder database.';
      }
    });
  }

  get avatarText(): string {
    return (this.user?.name || 'KF').substring(0, 2).toUpperCase();
  }

  get filteredUnits(): any[] {
    return this.units.filter(unit => {
      const display = this.displayStatus(unit);
      return this.statusFilter === 'all' || display === this.statusFilter;
    });
  }

  chooseGender(value: 'all' | 'putra' | 'putri' | 'campuran'): void {
    this.genderFilter = value;
    this.selectedPropertyId = 'all';
    this.loadAll();
  }

  selectProperty(property: any | null): void {
    this.selectedPropertyId = property?.id || 'all';
    this.loadUnits();
  }

  chooseStatus(value: 'all' | 'available' | 'booked' | 'occupied' | 'maintenance'): void {
    this.statusFilter = value;
  }

  resetFilters(): void {
    this.search = '';
    this.genderFilter = 'all';
    this.selectedPropertyId = 'all';
    this.statusFilter = 'all';
    this.loadAll();
  }

  onSearch(): void {
    this.loadAll();
  }

  displayStatus(unit: any): string {
    return unit.display_status || unit.status;
  }

  statusLabel(unit: any): string {
    const labels: any = {
      available: 'Tersedia',
      booked: 'Sudah dibooking',
      occupied: 'Terisi',
      maintenance: 'Perbaikan',
      inactive: 'Nonaktif'
    };

    return labels[this.displayStatus(unit)] || this.displayStatus(unit);
  }

  genderLabel(value: string): string {
    const labels: any = { putra: 'Kos Putra', putri: 'Kos Putri', campuran: 'Kos Campuran' };
    return labels[value] || 'Kos Campuran';
  }

  openBooking(unit: any): void {
    // # Keamanan tetap ada di backend. Cek di mobile ini hanya agar pengguna paham alasannya.
    if (!unit.can_book) {
      this.show(unit.block_reason || 'Kamar ini belum bisa dibooking.', 'warning');
      return;
    }

    if (this.displayStatus(unit) !== 'available') {
      this.show('Kamar ini belum bisa dibooking.', 'warning');
      return;
    }

    this.selectedUnit = unit;
    const today = new Date();
    const nextMonth = new Date();
    nextMonth.setMonth(today.getMonth() + 1);

    this.startDate = today.toISOString().substring(0, 10);
    this.endDate = nextMonth.toISOString().substring(0, 10);
    this.notes = '';
  }

  closeBooking(): void {
    this.selectedUnit = null;
  }

  submitBooking(): void {
    if (!this.selectedUnit) return;

    this.http.post<any>(`${environment.apiUrl}/bookings`, {
      unit_id: this.selectedUnit.id,
      start_date: this.startDate,
      end_date: this.endDate,
      notes: this.notes
    }).subscribe({
      next: async () => {
        this.closeBooking();
        this.loadAll();
        await this.show('Booking berhasil dikirim. Silakan tunggu konfirmasi admin kos.', 'success');
      },
      error: async err => {
        await this.show(err?.error?.message || 'Booking belum berhasil dikirim.', 'danger');
      }
    });
  }

  formatRupiah(value: number): string {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(value || 0);
  }

  private syncPropertiesFromUnits(): void {
    if (this.properties.length > 0) return;

    const map = new Map<number, any>();
    this.units.forEach(unit => {
      if (unit.property?.id && !map.has(unit.property.id)) {
        map.set(unit.property.id, {
          ...unit.property,
          units_count: 0,
          available_units_count: 0
        });
      }

      if (unit.property?.id) {
        const item = map.get(unit.property.id);
        item.units_count += 1;
        if (this.displayStatus(unit) === 'available') item.available_units_count += 1;
      }
    });

    this.properties = Array.from(map.values());
  }

  private async show(message: string, color: string): Promise<void> {
    const toast = await this.toast.create({ message, color, duration: 2400, position: 'top' });
    await toast.present();
  }
}
