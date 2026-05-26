import { Component, OnInit } from '@angular/core';
import { IonicModule, AlertController, ToastController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { Booking, StatusBooking } from '../../models/dwellflow.models';

@Component({
  selector: 'app-admin-bookings',
  templateUrl: './admin-bookings.page.html',
  styleUrls: ['./admin-bookings.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule],
  host: { class: 'ion-page' }
})
export class AdminBookingsPage implements OnInit {
  semua: Booking[] = [];
  filtered: Booking[] = [];
  activeSegment: StatusBooking | 'all' = 'all';
  isLoading = true;

  segments: { label: string; value: StatusBooking | 'all' }[] = [
    { label: 'Semua', value: 'all' },
    { label: 'Pending', value: 'pending' },
    { label: 'Aktif', value: 'active' },
    { label: 'Selesai', value: 'completed' },
    { label: 'Ditolak', value: 'rejected' },
  ];

  constructor(
    private api: ApiService,
    private alert: AlertController,
    private toast: ToastController
  ) {}

  ngOnInit() { this.loadData(); }

  loadData() {
    this.isLoading = true;
    this.api.getBookings().subscribe(data => {
      this.semua = data;
      this.applySegment(this.activeSegment);
      this.isLoading = false;
    });
  }

  applySegment(seg: StatusBooking | 'all') {
    this.activeSegment = seg;
    this.filtered = seg === 'all' ? [...this.semua] : this.semua.filter(b => b.statusBooking === seg);
  }

  onSegmentChange(event: any) {
    this.applySegment(event.detail.value);
  }

  async approve(booking: Booking) {
    const al = await this.alert.create({
      header: 'Approve Booking',
      message: `Setujui booking <strong>${booking.nomorUnit}</strong> untuk <strong>${booking.namaTenant}</strong>?`,
      buttons: [
        { text: 'Batal', role: 'cancel' },
        {
          text: 'Approve', cssClass: 'alert-button-confirm',
          handler: () => {
            this.api.updateBookingStatus(booking.id, 'approved').subscribe(() => {
              this.showToast('Booking disetujui ✓', 'success');
              this.loadData();
            });
          }
        }
      ]
    });
    await al.present();
  }

  async reject(booking: Booking) {
    const al = await this.alert.create({
      header: 'Tolak Booking',
      inputs: [{ name: 'alasan', type: 'textarea', placeholder: 'Alasan penolakan (opsional)' }],
      buttons: [
        { text: 'Batal', role: 'cancel' },
        {
          text: 'Tolak', cssClass: 'alert-button-danger',
          handler: (data) => {
            this.api.updateBookingStatus(booking.id, 'rejected', data.alasan).subscribe(() => {
              this.showToast('Booking ditolak', 'danger');
              this.loadData();
            });
          }
        }
      ]
    });
    await al.present();
  }

  async showToast(msg: string, color: string) {
    const t = await this.toast.create({ message: msg, duration: 2000, color, position: 'bottom' });
    await t.present();
  }

  statusColor(s: StatusBooking): string {
    return { pending: 'warning', approved: 'success', active: 'primary', completed: 'medium', rejected: 'danger', cancelled: 'dark' }[s] ?? 'medium';
  }

  statusLabel(s: StatusBooking): string {
    return { pending: 'Menunggu', approved: 'Disetujui', active: 'Aktif', completed: 'Selesai', rejected: 'Ditolak', cancelled: 'Dibatalkan' }[s] ?? s;
  }
}