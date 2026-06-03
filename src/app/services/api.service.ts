import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import {
  DashboardStats, RecentActivity,
  Tagihan, RingkasanKeuangan, BankInfo,
  Unit, Tenant, Booking,
  Komplain, MaintenanceRequest
} from '../models/dwellflow.models';

@Injectable({ providedIn: 'root' })
export class ApiService {
  constructor() {}

  // ─────────────────────────────────────────
  // MOCK DATA STORE
  // ─────────────────────────────────────────
  private units: Unit[] = [
    { id: 1, nomorUnit: 'Kamar 01', tipeUnit: 'Kamar Kost', luasM2: 12, hargaSewa: 600000, statusUnit: 'occupied',    lantai: 1, fasilitas: ['Kasur', 'Lemari', 'Kipas Angin', 'WiFi', 'Kamar Mandi Dalam'], deskripsi: 'Kamar kost standard lantai 1 dengan kamar mandi dalam.' },
    { id: 2, nomorUnit: 'Kamar 02', tipeUnit: 'Kamar Kost', luasM2: 12, hargaSewa: 600000, statusUnit: 'available',   lantai: 1, fasilitas: ['Kasur', 'Lemari', 'Kipas Angin', 'WiFi', 'Kamar Mandi Dalam'], deskripsi: 'Kamar kost standard lantai 1 dengan kamar mandi dalam.' },
    { id: 3, nomorUnit: 'Kamar 03', tipeUnit: 'Kamar Kost', luasM2: 12, hargaSewa: 600000, statusUnit: 'occupied',    lantai: 1, fasilitas: ['Kasur', 'Lemari', 'Kipas Angin', 'WiFi', 'Kamar Mandi Dalam'], deskripsi: 'Kamar kost standard lantai 1 dengan kamar mandi dalam.' },
    { id: 4, nomorUnit: 'Kamar 04', tipeUnit: 'Kamar Kost', luasM2: 12, hargaSewa: 600000, statusUnit: 'maintenance', lantai: 1, fasilitas: ['Kasur', 'Lemari', 'Kipas Angin', 'WiFi', 'Kamar Mandi Dalam'], deskripsi: 'Sedang dalam perbaikan.' },
    { id: 5, nomorUnit: 'Kamar 05', tipeUnit: 'Kamar Kost', luasM2: 12, hargaSewa: 600000, statusUnit: 'occupied',    lantai: 1, fasilitas: ['Kasur', 'Lemari', 'Kipas Angin', 'WiFi', 'Kamar Mandi Dalam'], deskripsi: 'Kamar kost standard lantai 1 dengan kamar mandi dalam.' },
  ];

  private tenants: Tenant[] = [
    { id: 1, namaLengkap: 'Budi Santoso',  email: 'budi@gmail.com',  noTelepon: '08111234567', noKtp: '3273010101900001', alamatDomisili: 'Jl. Mawar No.5, Bandung',   tanggalDaftar: '2025-01-15' },
    { id: 2, namaLengkap: 'Siti Rahayu',   email: 'siti@gmail.com',  noTelepon: '08222345678', noKtp: '3273010202910002', alamatDomisili: 'Jl. Melati No.12, Bandung',  tanggalDaftar: '2025-03-20' },
    { id: 3, namaLengkap: 'Ahmad Fauzi',   email: 'ahmad@gmail.com', noTelepon: '08333456789', noKtp: '3273010303880003', alamatDomisili: 'Jl. Anggrek No.8, Bandung',  tanggalDaftar: '2025-06-01' },
    { id: 4, namaLengkap: 'Dewi Lestari',  email: 'dewi@gmail.com',  noTelepon: '08444567890', noKtp: '3273010404920004', alamatDomisili: 'Jl. Dahlia No.3, Bandung',   tanggalDaftar: '2025-09-10' },
  ];

  private bookings: Booking[] = [
    { id: 1, idTenant: 1, namaTenant: 'Budi Santoso', idUnit: 1, nomorUnit: 'Kamar 01', tanggalBooking: '2025-01-10', tanggalMulaiSewa: '2025-02-01', tanggalAkhirSewa: '2026-02-01', durasiSewa: 12, statusBooking: 'active',   catatanTenant: 'Mahasiswa, butuh kamar tenang.' },
    { id: 2, idTenant: 2, namaTenant: 'Siti Rahayu',  idUnit: 3, nomorUnit: 'Kamar 03', tanggalBooking: '2025-03-15', tanggalMulaiSewa: '2025-04-01', tanggalAkhirSewa: '2026-04-01', durasiSewa: 12, statusBooking: 'active',   catatanTenant: 'Karyawan shift pagi.' },
    { id: 3, idTenant: 3, namaTenant: 'Ahmad Fauzi',  idUnit: 5, nomorUnit: 'Kamar 05', tanggalBooking: '2025-05-20', tanggalMulaiSewa: '2025-06-01', tanggalAkhirSewa: '2027-06-01', durasiSewa: 24, statusBooking: 'active',   catatanTenant: 'Kontrak 2 tahun.' },
    { id: 4, idTenant: 4, namaTenant: 'Dewi Lestari', idUnit: 2, nomorUnit: 'Kamar 02', tanggalBooking: '2026-05-20', tanggalMulaiSewa: '2026-06-01', tanggalAkhirSewa: '2027-06-01', durasiSewa: 12, statusBooking: 'pending',  catatanTenant: 'Ingin kamar dekat pintu utama.' },
    { id: 5, idTenant: 1, namaTenant: 'Budi Santoso', idUnit: 2, nomorUnit: 'Kamar 02', tanggalBooking: '2026-05-22', tanggalMulaiSewa: '2026-07-01', tanggalAkhirSewa: '2027-07-01', durasiSewa: 12, statusBooking: 'rejected', alasanPenolakan: 'Kamar sudah dipesan pihak lain.' },
  ];

  // Info rekening bank properti
  readonly bankInfo: BankInfo = {
    namaBank: 'BCA (Bank Central Asia)',
    nomorRekening: '1234-5678-90',
    atasNama: 'DWELLFLOW KOSAN MANAGEMENT',
  };

  private tagihans: Tagihan[] = [
    { id: 1, idTenant: 1, namaTenant: 'Budi Santoso', nomorUnit: 'Kamar 01', periodeTagihan: 'Mei 2026',   tanggalJatuhTempo: '2026-05-05', jumlahTagihan: 600000, statusPembayaran: 'success',  tanggalSubmit: '2026-05-03', namaPengirim: 'Budi Santoso', buktiBayarNama: 'bukti_budi_mei.jpg',  tanggalKonfirmasi: '2026-05-03', dikonfirmasiOleh: 'Admin' },
    { id: 2, idTenant: 2, namaTenant: 'Siti Rahayu',  nomorUnit: 'Kamar 03', periodeTagihan: 'Mei 2026',   tanggalJatuhTempo: '2026-05-05', jumlahTagihan: 600000, statusPembayaran: 'success',  tanggalSubmit: '2026-05-04', namaPengirim: 'Siti Rahayu',  buktiBayarNama: 'bukti_siti_mei.jpg',  tanggalKonfirmasi: '2026-05-04', dikonfirmasiOleh: 'Admin' },
    { id: 3, idTenant: 3, namaTenant: 'Ahmad Fauzi',  nomorUnit: 'Kamar 05', periodeTagihan: 'Mei 2026',   tanggalJatuhTempo: '2026-05-05', jumlahTagihan: 600000, statusPembayaran: 'checking', tanggalSubmit: '2026-05-25', namaPengirim: 'Ahmad Fauzi',  buktiBayarNama: 'bukti_ahmad_mei.jpg' },
    { id: 4, idTenant: 1, namaTenant: 'Budi Santoso', nomorUnit: 'Kamar 01', periodeTagihan: 'Juni 2026',  tanggalJatuhTempo: '2026-06-05', jumlahTagihan: 600000, statusPembayaran: 'unpaid' },
    { id: 5, idTenant: 2, namaTenant: 'Siti Rahayu',  nomorUnit: 'Kamar 03', periodeTagihan: 'April 2026', tanggalJatuhTempo: '2026-04-05', jumlahTagihan: 600000, statusPembayaran: 'overdue' },
    { id: 6, idTenant: 4, namaTenant: 'Dewi Lestari', nomorUnit: 'Kamar 02', periodeTagihan: 'Mei 2026',   tanggalJatuhTempo: '2026-05-05', jumlahTagihan: 600000, statusPembayaran: 'fail',     tanggalSubmit: '2026-05-20', namaPengirim: 'Dewi L', buktiBayarNama: 'bukti_dewi.jpg', tanggalKonfirmasi: '2026-05-21', dikonfirmasiOleh: 'Admin', alasanDitolak: 'Bukti transfer tidak sesuai nominal.' },
  ];

  private komplains: Komplain[] = [
    { id: 1, idTenant: 1, namaTenant: 'Budi Santoso', nomorUnit: 'Kamar 01', kategori: 'air',        judulKomplain: 'Pipa air bocor di kamar mandi',   deskripsiDetail: 'Air menetes dari sambungan pipa di bawah wastafel kamar mandi.', prioritas: 'high',   statusKomplain: 'in_progress', tanggalDibuat: '2026-05-15', ditanganiOleh: 'Pak Hendra (Plumber)' },
    { id: 2, idTenant: 2, namaTenant: 'Siti Rahayu',  nomorUnit: 'Kamar 03', kategori: 'listrik',    judulKomplain: 'Lampu kamar tidak menyala',        deskripsiDetail: 'Lampu kamar mati sejak 3 hari lalu, sudah ganti bohlam tapi tetap mati.', prioritas: 'medium', statusKomplain: 'pending',     tanggalDibuat: '2026-05-22' },
    { id: 3, idTenant: 3, namaTenant: 'Ahmad Fauzi',  nomorUnit: 'Kamar 05', kategori: 'keamanan',   judulKomplain: 'Kunci pintu kamar macet',           deskripsiDetail: 'Kunci pintu susah dibuka, perlu penggantian kunci baru.', prioritas: 'high', statusKomplain: 'pending',     tanggalDibuat: '2026-05-24' },
    { id: 4, idTenant: 1, namaTenant: 'Budi Santoso', nomorUnit: 'Kamar 01', kategori: 'kebersihan', judulKomplain: 'Saluran air kamar mandi mampet',   deskripsiDetail: 'Air tidak mengalir lancar di kamar mandi dan mulai berbau.', prioritas: 'medium', statusKomplain: 'completed',   tanggalDibuat: '2026-05-10', tanggalSelesai: '2026-05-12', catatanAdmin: 'Saluran air sudah dibersihkan.' },
  ];

  private maintenances: MaintenanceRequest[] = [
    { id: 1, idTenant: 2, namaTenant: 'Siti Rahayu',  nomorUnit: 'Kamar 03', judulMaintenance: 'Pengecatan ulang dinding kamar', deskripsiKerusakan: 'Dinding kamar terkelupas dan kusam.', kategoriMaintenance: 'preventif', prioritas: 'low',      statusMaintenance: 'scheduled',   tanggalRequest: '2026-05-18', jadwalPerbaikan: '2026-06-01', teknisiPenanggungJawab: 'Tim Cat Interior', estimasiBiaya: 300000 },
    { id: 2, idTenant: 3, namaTenant: 'Ahmad Fauzi',  nomorUnit: 'Kamar 05', judulMaintenance: 'Perbaikan AC bocor',             deskripsiKerusakan: 'AC di kamar menetes air ke lantai.', kategoriMaintenance: 'korektif',  prioritas: 'high',     statusMaintenance: 'in_progress', tanggalRequest: '2026-05-21', jadwalPerbaikan: '2026-05-23', teknisiPenanggungJawab: 'CV. Dingin Jaya', estimasiBiaya: 350000 },
    { id: 3, idTenant: 1, namaTenant: 'Budi Santoso', nomorUnit: 'Kamar 01', judulMaintenance: 'Perbaikan shower kamar mandi',  deskripsiKerusakan: 'Shower tidak mengeluarkan air dengan baik.', kategoriMaintenance: 'darurat', prioritas: 'critical', statusMaintenance: 'pending',     tanggalRequest: '2026-05-25' },
    { id: 4, idTenant: 3, namaTenant: 'Ahmad Fauzi',  nomorUnit: 'Kamar 04', judulMaintenance: 'Perbaikan instalasi listrik',   deskripsiKerusakan: 'MCB sering trip, perlu pengecekan instalasi.', kategoriMaintenance: 'korektif', prioritas: 'high',    statusMaintenance: 'completed',   tanggalRequest: '2026-05-01', tanggalSelesai: '2026-05-05', teknisiPenanggungJawab: 'Pak Joko (Elektro)', estimasiBiaya: 250000, biayaAktual: 200000 },
  ];

  // ─────────────────────────────────────────
  // 1. DASHBOARD
  // ─────────────────────────────────────────
  getDashboardStats() {
    const stats: DashboardStats = {
      totalUnit:                 this.units.length,
      unitTersewa:               this.units.filter(u => u.statusUnit === 'occupied').length,
      unitKosong:                this.units.filter(u => u.statusUnit === 'available').length,
      totalPendapatan:           this.tagihans.filter(t => t.statusPembayaran === 'success').reduce((s, t) => s + t.jumlahTagihan, 0),
      bookingMenungguApproval:   this.bookings.filter(b => b.statusBooking === 'pending').length,
      tagihanBelumDibayar:       this.tagihans.filter(t => t.statusPembayaran === 'unpaid' || t.statusPembayaran === 'overdue').length,
      komplainAktif:             this.komplains.filter(k => k.statusKomplain !== 'completed').length,
      maintenanceBerjalan:       this.maintenances.filter(m => m.statusMaintenance === 'in_progress' || m.statusMaintenance === 'pending').length,
    };
    return of(stats);
  }

  getRecentActivities() {
    const activities: RecentActivity[] = [
      { id: 1, tipe: 'booking',     deskripsi: 'Booking baru dari Dewi Lestari untuk Kamar 02', waktu: '2026-05-24T10:30:00', status: 'pending' },
      { id: 2, tipe: 'pembayaran',  deskripsi: 'Pembayaran Mei 2026 dari Budi Santoso diterima',  waktu: '2026-05-23T09:00:00', status: 'paid' },
      { id: 3, tipe: 'komplain',    deskripsi: 'Komplain kunci pintu macet dari Ahmad Fauzi',     waktu: '2026-05-24T14:15:00', status: 'pending' },
      { id: 4, tipe: 'maintenance', deskripsi: 'Request perbaikan shower dari Budi Santoso',      waktu: '2026-05-25T08:00:00', status: 'pending' },
      { id: 5, tipe: 'pembayaran',  deskripsi: 'Pembayaran Mei 2026 dari Siti Rahayu diterima',   waktu: '2026-05-22T11:30:00', status: 'paid' },
    ];
    return of(activities);
  }

  // ─────────────────────────────────────────
  // 2. UNIT
  // ─────────────────────────────────────────
  getUnits()                   { return of([...this.units]); }
  getUnitById(id: number)      { return of(this.units.find(u => u.id === id)); }
  addUnit(unit: Omit<Unit, 'id'>) {
    const newUnit = { ...unit, id: Math.max(...this.units.map(u => u.id)) + 1 };
    this.units.push(newUnit);
    return of(newUnit);
  }
  updateUnit(id: number, data: Partial<Unit>) {
    const i = this.units.findIndex(u => u.id === id);
    if (i !== -1) this.units[i] = { ...this.units[i], ...data };
    return of(this.units[i]);
  }
  deleteUnit(id: number) {
    this.units = this.units.filter(u => u.id !== id);
    return of({ success: true });
  }

  // ─────────────────────────────────────────
  // 3. TENANT
  // ─────────────────────────────────────────
  getTenants()                 { return of([...this.tenants]); }
  addTenant(tenant: Omit<Tenant, 'id'>) {
    const newTenant = { ...tenant, id: Math.max(...this.tenants.map(t => t.id), 0) + 1 };
    this.tenants.push(newTenant);
    return of(newTenant);
  }
  updateTenant(id: number, data: Partial<Tenant>) {
    const i = this.tenants.findIndex(t => t.id === id);
    if (i !== -1) this.tenants[i] = { ...this.tenants[i], ...data };
    return of(this.tenants[i]);
  }
  deleteTenant(id: number) {
    this.tenants = this.tenants.filter(t => t.id !== id);
    return of({ success: true });
  }

  // ─────────────────────────────────────────
  // 4. BOOKING
  // ─────────────────────────────────────────
  getBookings()                { return of([...this.bookings]); }
  updateBookingStatus(id: number, status: 'approved' | 'rejected', alasan?: string) {
    const i = this.bookings.findIndex(b => b.id === id);
    if (i !== -1) {
      this.bookings[i].statusBooking = status;
      if (alasan) this.bookings[i].alasanPenolakan = alasan;
      this.bookings[i].disetujuiOleh = 'Admin';
      this.bookings[i].tanggalApproval = new Date().toISOString();
    }
    return of(this.bookings[i]);
  }

  // ─────────────────────────────────────────
  // 5. TAGIHAN / PEMBAYARAN
  // ─────────────────────────────────────────
  getTagihans()   { return of([...this.tagihans]); }
  getBankInfo()   { return of(this.bankInfo); }
  addTagihan(tagihan: Omit<Tagihan, 'id'>) {
    const newTagihan = { ...tagihan, id: Math.max(...this.tagihans.map(t => t.id), 0) + 1 };
    this.tagihans.push(newTagihan);
    return of(newTagihan);
  }
  deleteTagihan(id: number) {
    this.tagihans = this.tagihans.filter(t => t.id !== id);
    return of({ success: true });
  }

  getRingkasanKeuangan() {
    const ringkasan: RingkasanKeuangan = {
      totalTagihanBulanIni:    this.tagihans.reduce((s, t) => s + t.jumlahTagihan, 0),
      totalSudahDibayar:       this.tagihans.filter(t => t.statusPembayaran === 'success').reduce((s, t) => s + t.jumlahTagihan, 0),
      totalBelumDibayar:       this.tagihans.filter(t => ['unpaid','overdue'].includes(t.statusPembayaran)).reduce((s, t) => s + t.jumlahTagihan, 0),
      totalOverdue:            this.tagihans.filter(t => t.statusPembayaran === 'overdue').reduce((s, t) => s + t.jumlahTagihan, 0),
      jumlahTransaksiBulanIni: this.tagihans.filter(t => t.statusPembayaran === 'success').length,
    };
    return of(ringkasan);
  }

  /** Admin konfirmasi pembayaran: success atau fail */
  konfirmasiPembayaran(id: number, status: 'success' | 'fail', alasan?: string) {
    const i = this.tagihans.findIndex(t => t.id === id);
    if (i !== -1) {
      this.tagihans[i].statusPembayaran = status;
      this.tagihans[i].tanggalKonfirmasi = new Date().toISOString();
      this.tagihans[i].dikonfirmasiOleh = 'Admin';
      if (alasan) this.tagihans[i].alasanDitolak = alasan;
    }
    return of(this.tagihans[i]);
  }

  /**
   * Mock: Trigger notifikasi ke Admin via Email/Telegram.
   * Pada implementasi nyata: call backend endpoint POST /api/notifikasi.
   * Backend kemudian akan kirim via Telegram Bot API atau Nodemailer/SMTP.
   */
  triggerNotifikasiAdmin(tagihan: Tagihan): Promise<void> {
    return new Promise(resolve => {
      console.log(
        `[MOCK NOTIFIKASI] 📩 Bukti pembayaran diterima:\n` +
        `  Tenant  : ${tagihan.namaTenant}\n` +
        `  Unit    : ${tagihan.nomorUnit}\n` +
        `  Periode : ${tagihan.periodeTagihan}\n` +
        `  Nominal : Rp ${tagihan.jumlahTagihan.toLocaleString('id-ID')}\n` +
        `  >> Notifikasi terkirim ke Admin via Telegram & Email (simulasi)`
      );
      setTimeout(() => resolve(), 800); // Simulasi delay jaringan
    });
  }

  // ─────────────────────────────────────────
  // 6. KOMPLAIN
  // ─────────────────────────────────────────
  getKomplains()               { return of([...this.komplains]); }
  updateKomplainStatus(id: number, status: Komplain['statusKomplain'], catatan?: string) {
    const i = this.komplains.findIndex(k => k.id === id);
    if (i !== -1) {
      this.komplains[i].statusKomplain = status;
      if (catatan) this.komplains[i].catatanAdmin = catatan;
      if (status === 'completed') this.komplains[i].tanggalSelesai = new Date().toISOString();
    }
    return of(this.komplains[i]);
  }

  // ─────────────────────────────────────────
  // 7. MAINTENANCE
  // ─────────────────────────────────────────
  getMaintenances()            { return of([...this.maintenances]); }
  updateMaintenanceStatus(id: number, status: MaintenanceRequest['statusMaintenance'], catatan?: string) {
    const i = this.maintenances.findIndex(m => m.id === id);
    if (i !== -1) {
      this.maintenances[i].statusMaintenance = status;
      if (catatan) this.maintenances[i].catatanTeknisi = catatan;
      if (status === 'completed') this.maintenances[i].tanggalSelesai = new Date().toISOString();
    }
    return of(this.maintenances[i]);
  }
}