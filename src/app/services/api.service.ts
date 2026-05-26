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
    { id: 1, nomorUnit: 'Ruko A-01', tipeUnit: 'Ruko Dua Lantai', luasM2: 72, hargaSewa: 8500000, statusUnit: 'occupied',   lantai: 2, fasilitas: ['Listrik 2200W', 'Air PDAM', 'Parkir'] },
    { id: 2, nomorUnit: 'Ruko A-02', tipeUnit: 'Ruko Dua Lantai', luasM2: 72, hargaSewa: 8500000, statusUnit: 'available',  lantai: 2, fasilitas: ['Listrik 2200W', 'Air PDAM', 'Parkir'] },
    { id: 3, nomorUnit: 'Ruko B-01', tipeUnit: 'Ruko Satu Lantai', luasM2: 40, hargaSewa: 5500000, statusUnit: 'occupied',   lantai: 1, fasilitas: ['Listrik 1300W', 'Air PDAM'] },
    { id: 4, nomorUnit: 'Ruko B-02', tipeUnit: 'Ruko Satu Lantai', luasM2: 40, hargaSewa: 5500000, statusUnit: 'maintenance', lantai: 1, fasilitas: ['Listrik 1300W', 'Air PDAM'] },
    { id: 5, nomorUnit: 'Ruko C-01', tipeUnit: 'Ruko Pojok', luasM2: 96, hargaSewa: 12000000, statusUnit: 'occupied',   lantai: 2, fasilitas: ['Listrik 3500W', 'Air PDAM', 'AC', 'Parkir Luas'] },
  ];

  private tenants: Tenant[] = [
    { id: 1, namaLengkap: 'Budi Santoso',    email: 'budi@gmail.com',    noTelepon: '08111234567', noKtp: '3273010101900001', alamatDomisili: 'Jl. Mawar No.5, Bandung',   jenisUsaha: 'Warung Makan',    tanggalDaftar: '2025-01-15' },
    { id: 2, namaLengkap: 'Siti Rahayu',     email: 'siti@gmail.com',    noTelepon: '08222345678', noKtp: '3273010202910002', alamatDomisili: 'Jl. Melati No.12, Bandung',  jenisUsaha: 'Toko Kelontong', tanggalDaftar: '2025-03-20' },
    { id: 3, namaLengkap: 'Ahmad Fauzi',     email: 'ahmad@gmail.com',   noTelepon: '08333456789', noKtp: '3273010303880003', alamatDomisili: 'Jl. Anggrek No.8, Bandung',  jenisUsaha: 'Laundry',        tanggalDaftar: '2025-06-01' },
    { id: 4, namaLengkap: 'Dewi Lestari',    email: 'dewi@gmail.com',    noTelepon: '08444567890', noKtp: '3273010404920004', alamatDomisili: 'Jl. Dahlia No.3, Bandung',   jenisUsaha: 'Salon Kecantikan', tanggalDaftar: '2025-09-10' },
  ];

  private bookings: Booking[] = [
    { id: 1, idTenant: 1, namaTenant: 'Budi Santoso',  idUnit: 1, nomorUnit: 'Ruko A-01', tanggalBooking: '2025-01-10', tanggalMulaiSewa: '2025-02-01', tanggalAkhirSewa: '2026-02-01', durasiSewa: 12, statusBooking: 'active',    catatanTenant: 'Akan digunakan untuk warung makan.' },
    { id: 2, idTenant: 2, namaTenant: 'Siti Rahayu',   idUnit: 3, nomorUnit: 'Ruko B-01', tanggalBooking: '2025-03-15', tanggalMulaiSewa: '2025-04-01', tanggalAkhirSewa: '2026-04-01', durasiSewa: 12, statusBooking: 'active',    catatanTenant: 'Toko kelontong.' },
    { id: 3, idTenant: 3, namaTenant: 'Ahmad Fauzi',   idUnit: 5, nomorUnit: 'Ruko C-01', tanggalBooking: '2025-05-20', tanggalMulaiSewa: '2025-06-01', tanggalAkhirSewa: '2027-06-01', durasiSewa: 24, statusBooking: 'active',    catatanTenant: 'Laundry express.' },
    { id: 4, idTenant: 4, namaTenant: 'Dewi Lestari',  idUnit: 2, nomorUnit: 'Ruko A-02', tanggalBooking: '2026-05-20', tanggalMulaiSewa: '2026-06-01', tanggalAkhirSewa: '2027-06-01', durasiSewa: 12, statusBooking: 'pending',   catatanTenant: 'Salon kecantikan.' },
    { id: 5, idTenant: 1, namaTenant: 'Budi Santoso',  idUnit: 2, nomorUnit: 'Ruko A-02', tanggalBooking: '2026-05-22', tanggalMulaiSewa: '2026-07-01', tanggalAkhirSewa: '2027-07-01', durasiSewa: 12, statusBooking: 'rejected',  alasanPenolakan: 'Unit sudah dipesan pihak lain.' },
  ];

  // Info rekening bank properti
  readonly bankInfo: BankInfo = {
    namaBank: 'BCA (Bank Central Asia)',
    nomorRekening: '1234-5678-90',
    atasNama: 'PT. DWELLFLOW PROPERTI INDONESIA',
  };

  private tagihans: Tagihan[] = [
    // success — sudah dikonfirmasi admin
    { id: 1, idTenant: 1, namaTenant: 'Budi Santoso', nomorUnit: 'Ruko A-01', periodeTagihan: 'Mei 2026',  tanggalJatuhTempo: '2026-05-05', jumlahTagihan: 8500000,  statusPembayaran: 'success',   tanggalSubmit: '2026-05-03', namaPengirim: 'Budi Santoso', buktiBayarNama: 'bukti_budi_mei.jpg',  tanggalKonfirmasi: '2026-05-03', dikonfirmasiOleh: 'Admin' },
    { id: 2, idTenant: 2, namaTenant: 'Siti Rahayu',  nomorUnit: 'Ruko B-01', periodeTagihan: 'Mei 2026',  tanggalJatuhTempo: '2026-05-05', jumlahTagihan: 5500000,  statusPembayaran: 'success',   tanggalSubmit: '2026-05-04', namaPengirim: 'Siti Rahayu',  buktiBayarNama: 'bukti_siti_mei.jpg',  tanggalKonfirmasi: '2026-05-04', dikonfirmasiOleh: 'Admin' },
    // checking — menunggu konfirmasi admin (sudah upload bukti)
    { id: 3, idTenant: 3, namaTenant: 'Ahmad Fauzi',  nomorUnit: 'Ruko C-01', periodeTagihan: 'Mei 2026',  tanggalJatuhTempo: '2026-05-05', jumlahTagihan: 12000000, statusPembayaran: 'checking',  tanggalSubmit: '2026-05-25', namaPengirim: 'Ahmad Fauzi',  buktiBayarNama: 'bukti_ahmad_mei.jpg' },
    // unpaid — belum bayar sama sekali
    { id: 4, idTenant: 1, namaTenant: 'Budi Santoso', nomorUnit: 'Ruko A-01', periodeTagihan: 'Juni 2026', tanggalJatuhTempo: '2026-06-05', jumlahTagihan: 8500000,  statusPembayaran: 'unpaid' },
    // overdue — jatuh tempo belum bayar
    { id: 5, idTenant: 2, namaTenant: 'Siti Rahayu',  nomorUnit: 'Ruko B-01', periodeTagihan: 'April 2026',tanggalJatuhTempo: '2026-04-05', jumlahTagihan: 5500000,  statusPembayaran: 'overdue' },
    // fail — bukti palsu, ditolak admin
    { id: 6, idTenant: 4, namaTenant: 'Dewi Lestari', nomorUnit: 'Ruko A-02', periodeTagihan: 'Mei 2026',  tanggalJatuhTempo: '2026-05-05', jumlahTagihan: 8500000,  statusPembayaran: 'fail',      tanggalSubmit: '2026-05-20', namaPengirim: 'Dewi L', buktiBayarNama: 'bukti_dewi.jpg', tanggalKonfirmasi: '2026-05-21', dikonfirmasiOleh: 'Admin', alasanDitolak: 'Bukti transfer tidak sesuai nominal.' },
  ];

  private komplains: Komplain[] = [
    { id: 1, idTenant: 1, namaTenant: 'Budi Santoso', nomorUnit: 'Ruko A-01', kategori: 'air',          judulKomplain: 'Pipa air bocor di dapur',          deskripsiDetail: 'Air menetes dari sambungan pipa di bawah wastafel dapur lantai 1.', prioritas: 'high',     statusKomplain: 'in_progress', tanggalDibuat: '2026-05-15', ditanganiOleh: 'Pak Hendra (Plumber)' },
    { id: 2, idTenant: 2, namaTenant: 'Siti Rahayu',  nomorUnit: 'Ruko B-01', kategori: 'listrik',      judulKomplain: 'Lampu depan tidak menyala',         deskripsiDetail: 'Lampu di bagian depan ruko mati sejak 3 hari lalu, sudah ganti bohlam tapi tetap mati.', prioritas: 'medium', statusKomplain: 'pending',     tanggalDibuat: '2026-05-22' },
    { id: 3, idTenant: 3, namaTenant: 'Ahmad Fauzi',  nomorUnit: 'Ruko C-01', kategori: 'keamanan',     judulKomplain: 'Kunci rolling door macet',           deskripsiDetail: 'Rolling door susah dibuka dan ditutup, sepertinya relnya sudah berkarat.', prioritas: 'high', statusKomplain: 'pending',     tanggalDibuat: '2026-05-24' },
    { id: 4, idTenant: 1, namaTenant: 'Budi Santoso', nomorUnit: 'Ruko A-01', kategori: 'kebersihan',   judulKomplain: 'Selokan depan ruko tersumbat',       deskripsiDetail: 'Selokan tidak mengalir lancar dan mulai menimbulkan bau.', prioritas: 'medium', statusKomplain: 'completed',   tanggalDibuat: '2026-05-10', tanggalSelesai: '2026-05-12', catatanAdmin: 'Selokan sudah dibersihkan oleh tim kebersihan.' },
  ];

  private maintenances: MaintenanceRequest[] = [
    { id: 1, idTenant: 2, namaTenant: 'Siti Rahayu',  nomorUnit: 'Ruko B-01', judulMaintenance: 'Pengecatan ulang dinding',      deskripsiKerusakan: 'Dinding bagian luar terkelupas dan kusam.', kategoriMaintenance: 'preventif', prioritas: 'low',    statusMaintenance: 'scheduled',   tanggalRequest: '2026-05-18', jadwalPerbaikan: '2026-06-01', teknisiPenanggungJawab: 'Tim Cat Interior', estimasiBiaya: 1500000 },
    { id: 2, idTenant: 3, namaTenant: 'Ahmad Fauzi',  nomorUnit: 'Ruko C-01', judulMaintenance: 'Perbaikan AC bocor',            deskripsiKerusakan: 'AC di ruang utama menetes air ke lantai.', kategoriMaintenance: 'korektif',  prioritas: 'high',   statusMaintenance: 'in_progress', tanggalRequest: '2026-05-21', jadwalPerbaikan: '2026-05-23', teknisiPenanggungJawab: 'CV. Dingin Jaya', estimasiBiaya: 350000 },
    { id: 3, idTenant: 1, namaTenant: 'Budi Santoso', nomorUnit: 'Ruko A-01', judulMaintenance: 'Atap bocor saat hujan deras',   deskripsiKerusakan: 'Air masuk dari sela-sela genteng di bagian lantai 2.', kategoriMaintenance: 'darurat', prioritas: 'critical', statusMaintenance: 'pending',     tanggalRequest: '2026-05-25' },
    { id: 4, idTenant: 3, namaTenant: 'Ahmad Fauzi',  nomorUnit: 'Ruko B-02', judulMaintenance: 'Perbaikan instalasi listrik',  deskripsiKerusakan: 'MCB sering trip, perlu pengecekan instalasi.', kategoriMaintenance: 'korektif',  prioritas: 'high', statusMaintenance: 'completed',   tanggalRequest: '2026-05-01', tanggalSelesai: '2026-05-05', teknisiPenanggungJawab: 'Pak Joko (Elektro)', estimasiBiaya: 800000, biayaAktual: 750000 },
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
      { id: 1, tipe: 'booking',     deskripsi: 'Booking baru dari Dewi Lestari untuk Ruko A-02', waktu: '2026-05-24T10:30:00', status: 'pending' },
      { id: 2, tipe: 'pembayaran',  deskripsi: 'Pembayaran Mei 2026 dari Budi Santoso diterima',  waktu: '2026-05-23T09:00:00', status: 'paid' },
      { id: 3, tipe: 'komplain',    deskripsi: 'Komplain kunci rolling door dari Ahmad Fauzi',   waktu: '2026-05-24T14:15:00', status: 'pending' },
      { id: 4, tipe: 'maintenance', deskripsi: 'Request atap bocor dari Budi Santoso',            waktu: '2026-05-25T08:00:00', status: 'pending' },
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