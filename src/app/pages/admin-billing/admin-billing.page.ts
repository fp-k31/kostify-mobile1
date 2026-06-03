import { Component, OnInit } from '@angular/core';
import { IonicModule, AlertController, ToastController } from '@ionic/angular';
import { CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { Tagihan, BankInfo, RingkasanKeuangan } from '../../models/dwellflow.models';

@Component({
  selector: 'app-admin-billing',
  templateUrl: './admin-billing.page.html',
  styleUrls: ['./admin-billing.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule],
  host: { class: 'ion-page' }
})
export class AdminBillingPage implements OnInit {

  tagihans: Tagihan[] = [];
  filtered: Tagihan[] = [];
  bankInfo!: BankInfo;
  ringkasan!: RingkasanKeuangan;
  isLoading = true;
  activeFilter: string = 'all';
  isNotifSending = false;

  readonly filters = [
    { label: 'Semua',            value: 'all',      color: 'dark' },
    { label: '⏳ Checking Admin', value: 'checking', color: 'warning' },
    { label: '✅ Lunas',          value: 'success',  color: 'success' },
    { label: '❌ Ditolak',        value: 'fail',     color: 'danger' },
    { label: '🕐 Belum Bayar',    value: 'unpaid',   color: 'medium' },
    { label: '🔴 Jatuh Tempo',    value: 'overdue',  color: 'danger' },
  ];

  constructor(
    private api: ApiService,
    private alert: AlertController,
    private toast: ToastController
  ) {}

  ngOnInit() { this.loadData(); }

  loadData() {
    this.isLoading = true;
    this.api.getBankInfo().subscribe(info => this.bankInfo = info);
    this.api.getRingkasanKeuangan().subscribe(r => this.ringkasan = r);
    this.api.getTagihans().subscribe(data => {
      this.tagihans = data;
      this.applyFilter(this.activeFilter);
      this.isLoading = false;
    });
  }

  applyFilter(f: string) {
    this.activeFilter = f;
    this.filtered = f === 'all' ? [...this.tagihans] : this.tagihans.filter(t => t.statusPembayaran === f);
    // Prioritaskan yang butuh aksi (checking) di atas
    this.filtered.sort((a, b) => {
      const priority = (s: string) => s === 'checking' ? 0 : s === 'overdue' ? 1 : 2;
      return priority(a.statusPembayaran) - priority(b.statusPembayaran);
    });
  }

  /** Admin konfirmasi: Terima (success) */
  async terima(t: Tagihan) {
    const al = await this.alert.create({
      header: 'Konfirmasi Pembayaran',
      message: `Konfirmasi pembayaran <strong>${t.namaTenant}</strong> sebesar <strong>${this.formatRupiah(t.jumlahTagihan)}</strong> sebagai LUNAS?`,
      buttons: [
        { text: 'Batal', role: 'cancel' },
        {
          text: '✅ Konfirmasi Lunas', cssClass: 'alert-button-success',
          handler: () => {
            this.api.konfirmasiPembayaran(t.id, 'success').subscribe(() => {
              this.showToast('✅ Pembayaran dikonfirmasi LUNAS', 'success');
              this.loadData();
            });
          }
        }
      ]
    });
    await al.present();
  }

  /** Admin konfirmasi: Tolak (fail) */
  async tolak(t: Tagihan) {
    const al = await this.alert.create({
      header: 'Tolak Bukti Pembayaran',
      subHeader: `${t.namaTenant} — ${t.periodeTagihan}`,
      inputs: [{ name: 'alasan', type: 'textarea', placeholder: 'Alasan penolakan (wajib)...' }],
      buttons: [
        { text: 'Batal', role: 'cancel' },
        {
          text: '❌ Tolak & Beritahu', cssClass: 'alert-button-danger',
          handler: (d) => {
            if (!d.alasan?.trim()) {
              this.showToast('Alasan penolakan wajib diisi', 'warning');
              return false;
            }
            this.api.konfirmasiPembayaran(t.id, 'fail', d.alasan).subscribe(() => {
              this.showToast('Pembayaran ditolak. Tenant akan diberitahu.', 'danger');
              this.loadData();
            });
            return true;
          }
        }
      ]
    });
    await al.present();
  }

  /** Simulasi Mock: tenant kirim bukti → trigger notifikasi admin */
  async simulasiTenantKirimBukti(t: Tagihan) {
    const al = await this.alert.create({
      header: '📤 Simulasi: Tenant Kirim Bukti',
      subHeader: `${t.namaTenant} — ${t.periodeTagihan}`,
      message: `Simulasikan tenant mengupload bukti transfer ke rekening BCA ${this.bankInfo?.nomorRekening}`,
      inputs: [
        { name: 'pengirim', type: 'text',  placeholder: 'Nama pengirim transfer', value: t.namaTenant },
        { name: 'catatan',  type: 'textarea', placeholder: 'Catatan tenant (opsional)' }
      ],
      buttons: [
        { text: 'Batal', role: 'cancel' },
        {
          text: '📩 Kirim Bukti', cssClass: 'alert-button-confirm',
          handler: async (d) => {
            this.isNotifSending = true;
            // Update status ke checking
            const idx = this.tagihans.findIndex(x => x.id === t.id);
            if (idx !== -1) {
              this.tagihans[idx].statusPembayaran = 'checking';
              this.tagihans[idx].namaPengirim   = d.pengirim || t.namaTenant;
              this.tagihans[idx].tanggalSubmit  = new Date().toISOString();
              this.tagihans[idx].buktiBayarNama = `bukti_${t.namaTenant.replace(' ','_').toLowerCase()}_${Date.now()}.jpg`;
            }
            // Mock trigger notifikasi
            await this.api.triggerNotifikasiAdmin(this.tagihans[idx]);
            this.isNotifSending = false;
            this.applyFilter(this.activeFilter);
            this.showToast('📩 Bukti terkirim! Admin telah dinotifikasi via Telegram & Email.', 'primary');
          }
        }
      ]
    });
    await al.present();
  }

  /** Admin buat tagihan baru untuk tenant */
  async tambahTagihan() {
    const tenantOptions = await new Promise<any[]>(resolve => {
      this.api.getTenants().subscribe(t => resolve(t));
    });
    const unitOptions = await new Promise<any[]>(resolve => {
      this.api.getUnits().subscribe(u => resolve(u));
    });

    const al = await this.alert.create({
      header: 'Buat Tagihan Baru',
      inputs: [
        { name: 'namaTenant',    type: 'text',   placeholder: 'Nama tenant', value: tenantOptions[0]?.namaLengkap || '' },
        { name: 'nomorUnit',     type: 'text',   placeholder: 'Nomor unit (Contoh: Kamar 01)', value: unitOptions[0]?.nomorUnit || '' },
        { name: 'periodeTagihan',type: 'text',   placeholder: 'Periode (Contoh: Juli 2026)', value: 'Juli 2026' },
        { name: 'jumlahTagihan', type: 'number', placeholder: 'Nominal tagihan (Rp)', value: '600000' },
        { name: 'tanggalJatuhTempo', type: 'text', placeholder: 'Jatuh tempo (YYYY-MM-DD)', value: '2026-07-05' },
      ],
      buttons: [
        { text: 'Batal', role: 'cancel' },
        {
          text: '+ Buat Tagihan', cssClass: 'alert-button-confirm',
          handler: (d) => {
            if (!d.namaTenant || !d.nomorUnit || !d.jumlahTagihan) {
              this.showToast('Semua field wajib diisi!', 'warning');
              return false;
            }
            const tenant = tenantOptions.find(t => t.namaLengkap === d.namaTenant);
            this.api.addTagihan({
              idTenant: tenant?.id || 0,
              namaTenant: d.namaTenant,
              nomorUnit: d.nomorUnit,
              periodeTagihan: d.periodeTagihan,
              jumlahTagihan: Number(d.jumlahTagihan),
              tanggalJatuhTempo: d.tanggalJatuhTempo,
              statusPembayaran: 'unpaid',
            }).subscribe(() => {
              this.showToast('✅ Tagihan baru berhasil dibuat', 'success');
              this.loadData();
            });
            return true;
          }
        }
      ]
    });
    await al.present();
  }

  /** Admin hapus tagihan */
  async hapusTagihan(t: Tagihan) {
    const al = await this.alert.create({
      header: 'Hapus Tagihan',
      message: `Hapus tagihan <strong>${t.namaTenant}</strong> periode <strong>${t.periodeTagihan}</strong>?`,
      buttons: [
        { text: 'Batal', role: 'cancel' },
        {
          text: 'Hapus', cssClass: 'alert-button-danger',
          handler: () => {
            this.api.deleteTagihan(t.id).subscribe(() => {
              this.showToast('Tagihan dihapus', 'danger');
              this.loadData();
            });
          }
        }
      ]
    });
    await al.present();
  }

  copyNorek() {
    navigator.clipboard.writeText(this.bankInfo?.nomorRekening || '');
    this.showToast('Nomor rekening disalin!', 'medium');
  }

  statusColor(s: string): string {
    const map: Record<string, string> = { success: 'success', checking: 'warning', fail: 'danger', unpaid: 'medium', overdue: 'danger' };
    return map[s] || 'medium';
  }

  statusLabel(s: string): string {
    const map: Record<string, string> = { success: 'Lunas ✅', checking: 'Checking Admin ⏳', fail: 'Ditolak ❌', unpaid: 'Belum Bayar', overdue: 'Jatuh Tempo 🔴' };
    return map[s] || s;
  }

  formatRupiah(n: number): string {
    return 'Rp ' + n.toLocaleString('id-ID');
  }

  async showToast(message: string, color: string) {
    const t = await this.toast.create({ message, duration: 3000, color, position: 'bottom' });
    await t.present();
  }
}