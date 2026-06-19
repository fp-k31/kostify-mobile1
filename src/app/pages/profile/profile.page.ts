import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AlertController, ToastController } from '@ionic/angular';
import { AuthService } from '../../services/auth.service';
import { NotificationService } from '../../services/notification.service';

@Component({
  standalone: false,
  selector: 'app-profile',  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss']
})
export class ProfilePage implements OnInit {
  user: any;

  profileForm = {
    name: '',
    phone: '',
    address: '',
    gender: 'putri'
  };

  passwordForm = {
    current_password: '',
    password: '',
    password_confirmation: ''
  };

  constructor(
    private auth: AuthService,
    private router: Router,
    private toast: ToastController,
    private alert: AlertController,
    private notifications: NotificationService
  ) {}

  ngOnInit(): void {
    this.loadUser();
  }

  ionViewWillEnter(): void {
    this.loadUser();
  }

  loadUser(): void {
    this.user = this.auth.getUser();

    this.profileForm = {
      name: this.user?.name || '',
      phone: this.user?.phone || '',
      address: this.user?.address || '',
      gender: this.user?.gender || 'putri'
    };
  }

  get avatarText(): string {
    return (this.user?.name || 'KF').substring(0, 2).toUpperCase();
  }

  saveProfile(): void {
    this.auth.updateProfile(this.profileForm).subscribe({
      next: async () => {
        this.loadUser();
        await this.show('Profil berhasil diperbarui.', 'success');
      },
      error: async err => {
        await this.show(err?.error?.message || 'Gagal memperbarui profil.', 'danger');
      }
    });
  }

  changePassword(): void {
    this.auth.changePassword(this.passwordForm).subscribe({
      next: async () => {
        this.passwordForm = {
          current_password: '',
          password: '',
          password_confirmation: ''
        };

        await this.show('Password berhasil diperbarui.', 'success');
      },
      error: async err => {
        await this.show(err?.error?.message || 'Gagal mengganti password.', 'danger');
      }
    });
  }

  async enablePushNotifications(): Promise<void> {
    const active = await this.notifications.enableNotifications();
    await this.show(
      active ? 'Notifikasi berhasil diaktifkan.' : 'Notifikasi disimpan. Push akan aktif setelah OneSignal dikonfigurasi dan aplikasi dijalankan di Android.',
      active ? 'success' : 'warning'
    );
  }

  async disablePushNotifications(): Promise<void> {
    await this.notifications.disableNotifications();
    await this.show('Notifikasi dinonaktifkan untuk akun ini.', 'medium');
  }

  async requestDeleteAccount(): Promise<void> {
    const alert = await this.alert.create({
      header: 'Ajukan penghapusan akun?',
      message: 'Permintaan akan dikirim ke admin. Beberapa data transaksi dapat tetap disimpan untuk kebutuhan administrasi kos.',
      buttons: [
        { text: 'Batal', role: 'cancel' },
        { text: 'Kirim Permintaan', role: 'confirm' }
      ]
    });
    await alert.present();
    const result = await alert.onDidDismiss();
    if (result.role !== 'confirm') return;

    this.auth.requestAccountDeletion().subscribe({
      next: async (res) => await this.show(res?.message || 'Permintaan penghapusan akun berhasil dikirim.', 'success'),
      error: async (err) => await this.show(err?.error?.message || 'Permintaan belum berhasil dikirim.', 'danger')
    });
  }

  async logout(): Promise<void> {
    await this.notifications.logoutFromOneSignal().catch(() => undefined);
    await this.auth.logout();
    this.router.navigateByUrl('/login', { replaceUrl: true });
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
