import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { IonicModule, ToastController, LoadingController } from '@ionic/angular';
import { environment } from '../../../environments/environment';
import { AuthService } from '../../services/auth.service';
import { AppPageHeaderComponent } from '../../components/app-page-header/app-page-header.component';

@Component({
  standalone: false,
  selector: 'app-tagihan',
  templateUrl: './billings.page.html',
  styleUrls: ['./billings.page.scss']
})
export class BillingsPage implements OnInit {
  user: any;
  billings: any[] = [];

  bankInfo: any = null;
  openedPaymentId: number | null = null;
  selectedProofFile: File | null = null;

  paymentForm = {
    sender_name: '',
    sender_bank: '',
    transfer_date: '',
    amount: '',
    notes: ''
  };

  constructor(
    private http: HttpClient,
    private auth: AuthService,
    private toast: ToastController,
    private loading: LoadingController
  ) {}

  ngOnInit(): void {
    this.user = this.auth.getUser();
    this.loadPaymentInfo();
    this.loadBillings();
  }

  ionViewWillEnter(): void {
    this.user = this.auth.getUser();
    this.loadBillings();
  }

  loadPaymentInfo(): void {
    this.http.get<any>(`${environment.apiUrl}/payments/manual-info`).subscribe({
      next: res => this.bankInfo = res?.bank || null,
      error: () => this.bankInfo = {
        bank_name: 'Bank belum disetel',
        account_number: '-',
        account_name: '-',
        notes: 'Hubungi admin kos untuk informasi rekening.'
      }
    });
  }

  loadBillings(): void {
    this.http.get<any>(`${environment.apiUrl}/billings?_=${Date.now()}`).subscribe({
      next: res => this.billings = res.billings || res.data || [],
      error: () => this.billings = []
    });
  }

  get avatarText(): string {
    return (this.user?.name || 'KF').substring(0, 2).toUpperCase();
  }

  get unpaidBillings(): any[] {
    return this.billings.filter(item => item.status !== 'paid');
  }

  get unpaidTotal(): number {
    return this.unpaidBillings.reduce((total, item) => total + Number(item.total_amount || item.amount || 0), 0);
  }

  latestPayment(item: any): any | null {
    return item?.payment || null;
  }

  statusLabel(item: any): string {
    const payment = this.latestPayment(item);

    if (item.status === 'paid') return 'Lunas';
    if (payment?.status === 'pending') return 'Menunggu Konfirmasi';
    if (payment?.status === 'failed') return 'Ditolak';
    if (item.status === 'overdue') return 'Terlambat';
    if (item.status === 'cancelled') return 'Dibatalkan';
    return 'Belum Bayar';
  }

  statusClass(item: any): string {
    const payment = this.latestPayment(item);

    if (item.status === 'paid' || payment?.status === 'success') return 'paid';
    if (payment?.status === 'pending') return 'checking';
    if (payment?.status === 'failed') return 'failed';
    return 'unpaid';
  }

  canUploadProof(item: any): boolean {
    const payment = this.latestPayment(item);
    return item.status !== 'paid' && payment?.status !== 'pending';
  }

  openPaymentForm(item: any): void {
    this.openedPaymentId = this.openedPaymentId === item.id ? null : item.id;
    this.selectedProofFile = null;

    this.paymentForm = {
      sender_name: this.user?.name || '',
      sender_bank: '',
      transfer_date: new Date().toISOString().slice(0, 10),
      amount: String(item.total_amount || item.amount || ''),
      notes: ''
    };
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.selectedProofFile = input.files?.[0] || null;
  }

  async submitManualPayment(item: any): Promise<void> {
    if (!this.paymentForm.sender_name.trim()) {
      await this.show('Nama pengirim wajib diisi.', 'warning');
      return;
    }

    if (!this.selectedProofFile) {
      await this.show('Bukti pembayaran wajib dipilih.', 'warning');
      return;
    }

    const loader = await this.loading.create({ message: 'Mengirim bukti pembayaran...' });
    await loader.present();

    const formData = new FormData();
    formData.append('sender_name', this.paymentForm.sender_name);
    formData.append('sender_bank', this.paymentForm.sender_bank || '');
    formData.append('transfer_date', this.paymentForm.transfer_date || '');
    formData.append('amount', this.paymentForm.amount || String(item.total_amount || item.amount || 0));
    formData.append('notes', this.paymentForm.notes || '');
    formData.append('proof_image', this.selectedProofFile);

    this.http.post<any>(`${environment.apiUrl}/billings/${item.id}/pay`, formData).subscribe({
      next: async () => {
        await loader.dismiss();
        await this.show('Bukti pembayaran terkirim. Silakan tunggu konfirmasi admin.', 'success');
        this.openedPaymentId = null;
        this.selectedProofFile = null;
        this.loadBillings();
      },
      error: async err => {
        await loader.dismiss();
        await this.show(err?.error?.message || 'Gagal mengirim bukti pembayaran.', 'danger');
      }
    });
  }



  async openPaymentProof(item: any): Promise<void> {
    const payment = this.latestPayment(item);
    if (!payment?.id) {
      await this.show('Bukti pembayaran belum tersedia.', 'warning');
      return;
    }

    this.http.get(`${environment.apiUrl}/media/payments/${payment.id}/proof`, {
      responseType: 'blob'
    }).subscribe({
      next: (blob) => this.openBlob(blob),
      error: async () => await this.show('Bukti pembayaran tidak dapat dibuka. Coba muat ulang halaman.', 'danger')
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

  formatRupiah(value: number): string {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(value || 0);
  }

  private async show(message: string, color: string): Promise<void> {
    (await this.toast.create({ message, color, duration: 2600, position: 'top' })).present();
  }
}
