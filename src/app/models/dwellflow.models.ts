// ============================================================
// DWELLFLOW - Semua Interface Model TypeScript
// ============================================================

// ============================================================
// 1. DASHBOARD UTAMA — Statistik Operasional
// ============================================================
export interface DashboardStats {
  totalUnit: number;
  unitTersewa: number;
  unitKosong: number;
  totalPendapatan: number;          // Total pendapatan bulan berjalan (Rp)
  bookingMenungguApproval: number;
  tagihanBelumDibayar: number;
  komplainAktif: number;
  maintenanceBerjalan: number;
}

export interface RecentActivity {
  id: number;
  tipe: 'booking' | 'pembayaran' | 'komplain' | 'maintenance';
  deskripsi: string;               // Contoh: "Booking Unit A1 oleh Budi"
  waktu: string;                   // ISO Date string
  status: string;
}

// ============================================================
// 2. MANAJEMEN PEMBAYARAN — Transaksi & Status Keuangan
// ============================================================
export type StatusPembayaran = 'unpaid' | 'overdue' | 'checking' | 'success' | 'fail';

export interface BankInfo {
  namaBank: string;
  nomorRekening: string;
  atasNama: string;
  logoBank?: string;
}

export interface Tagihan {
  id: number;
  idTenant: number;
  namaTenant: string;
  nomorUnit: string;
  periodeTagihan: string;
  tanggalJatuhTempo: string;
  jumlahTagihan: number;
  statusPembayaran: StatusPembayaran;
  // Bukti pembayaran dari tenant
  tanggalSubmit?: string;          // Kapan tenant submit bukti
  namaPengirim?: string;           // Nama pengirim transfer
  buktiBayarUrl?: string;          // URL / nama file bukti
  buktiBayarNama?: string;         // Nama file asli
  // Konfirmasi dari admin
  tanggalKonfirmasi?: string;
  dikonfirmasiOleh?: string;
  alasanDitolak?: string;
  catatan?: string;
}

export interface RingkasanKeuangan {
  totalTagihanBulanIni: number;
  totalSudahDibayar: number;
  totalBelumDibayar: number;
  totalOverdue: number;
  jumlahTransaksiBulanIni: number;
}

// ============================================================
// 3. DATA BOOKING RUKO — Ketersediaan & Penyewa
// ============================================================
export type StatusUnit = 'available' | 'occupied' | 'maintenance' | 'reserved';
export type StatusBooking = 'pending' | 'approved' | 'rejected' | 'active' | 'completed' | 'cancelled';

export interface Unit {
  id: number;
  nomorUnit: string;               // Contoh: "Ruko A-01"
  tipeUnit: string;                // Contoh: "Ruko Dua Lantai"
  luasM2: number;                  // Luas dalam meter persegi
  hargaSewa: number;               // Harga per bulan (Rp)
  statusUnit: StatusUnit;
  lantai: number;
  fasilitas: string[];             // ["AC", "Listrik 2200W", "Air PDAM"]
  fotoUrl?: string;
  deskripsi?: string;
}

export interface Tenant {
  id: number;
  namaLengkap: string;
  email: string;
  noTelepon: string;
  noKtp: string;
  alamatDomisili: string;
  jenisUsaha?: string;             // Usaha tenant jika ruko komersial
  tanggalDaftar: string;           // ISO Date
}

export interface Booking {
  id: number;
  idTenant: number;
  namaTenant: string;              // Denormalized untuk kemudahan tampilan
  idUnit: number;
  nomorUnit: string;               // Denormalized
  tanggalBooking: string;          // ISO Date - kapan booking dibuat
  tanggalMulaiSewa: string;        // ISO Date - rencana mulai
  tanggalAkhirSewa: string;        // ISO Date - rencana selesai
  durasiSewa: number;              // Dalam bulan
  statusBooking: StatusBooking;
  catatanTenant?: string;
  alasanPenolakan?: string;        // Diisi admin jika rejected
  disetujuiOleh?: string;          // Nama admin yang approve
  tanggalApproval?: string;        // ISO Date
}

// ============================================================
// 4. KOMPLAIN & MAINTENANCE
// ============================================================
export type PrioritasKomplain = 'low' | 'medium' | 'high' | 'critical';
export type StatusKomplain = 'pending' | 'in_progress' | 'completed' | 'rejected';

export type KategoriKomplain =
  | 'kerusakan_fisik'
  | 'listrik'
  | 'air'
  | 'keamanan'
  | 'kebersihan'
  | 'gangguan_tetangga'
  | 'lainnya';

export interface Komplain {
  id: number;
  idTenant: number;
  namaTenant: string;
  nomorUnit: string;
  kategori: KategoriKomplain;
  judulKomplain: string;           // Contoh: "Atap bocor di lantai 2"
  deskripsiDetail: string;
  prioritas: PrioritasKomplain;
  statusKomplain: StatusKomplain;
  tanggalDibuat: string;           // ISO Date
  fotoLampiran?: string[];         // URL foto bukti kerusakan
  ditanganiOleh?: string;          // Nama admin / teknisi
  tanggalDitangani?: string;       // ISO Date
  tanggalSelesai?: string;         // ISO Date
  catatanAdmin?: string;
}

export type KategoriMaintenance =
  | 'preventif'
  | 'korektif'
  | 'darurat';

export type StatusMaintenance = 'pending' | 'scheduled' | 'in_progress' | 'completed' | 'cancelled';

export interface MaintenanceRequest {
  id: number;
  idTenant: number;
  namaTenant: string;
  nomorUnit: string;
  judulMaintenance: string;        // Contoh: "Perbaikan instalasi listrik"
  deskripsiKerusakan: string;
  kategoriMaintenance: KategoriMaintenance;
  prioritas: PrioritasKomplain;    // Reuse tipe prioritas
  statusMaintenance: StatusMaintenance;
  tanggalRequest: string;          // ISO Date - kapan request dibuat
  jadwalPerbaikan?: string;        // ISO Date - jadwal dikerjakan
  tanggalSelesai?: string;         // ISO Date
  teknisiPenanggungJawab?: string;
  estimasiBiaya?: number;          // Perkiraan biaya perbaikan (Rp)
  biayaAktual?: number;            // Biaya aktual setelah selesai
  catatanTeknisi?: string;
  fotoSebelum?: string[];
  fotoSesudah?: string[];
}
