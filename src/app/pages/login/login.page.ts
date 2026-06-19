import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LoadingController, ToastController } from '@ionic/angular';
import { AuthService } from '../../services/auth.service';
import { NotificationService } from '../../services/notification.service';

@Component({
  standalone: false,
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss']
})
export class LoginPage implements OnInit {
  mode: 'login' | 'register' | 'forgot' = 'login';
  resetStep: 'email' | 'code' | 'password' = 'email';

  email = '';
  password = '';

  showLoginPassword = false;
  showRegisterPassword = false;
  showRegisterConfirmPassword = false;
  showResetPassword = false;
  showResetConfirmPassword = false;

  registerForm = {
    name: '',
    email: '',
    phone: '',
    address: '',
    gender: 'putri',
    password: '',
    password_confirmation: ''
  };

  forgotForm = {
    email: '',
    code: '',
    password: '',
    password_confirmation: ''
  };


  ngOnInit(): void {
    const welcomeDone = localStorage.getItem('kostify_welcome_done') === 'true';
    const onboardingDone = localStorage.getItem('kostify_onboarding_done') === 'true';
    const policyAccepted = localStorage.getItem('kostify_policy_accepted') === 'true';

    if (!welcomeDone || !onboardingDone || !policyAccepted) {
      this.router.navigateByUrl('/welcome', { replaceUrl: true });
    }
  }

  constructor(
    private auth: AuthService,
    private router: Router,
    private loading: LoadingController,
    private toast: ToastController,
    private notifications: NotificationService
  ) {}

  setMode(mode: 'login' | 'register' | 'forgot'): void {
    this.mode = mode;
    if (mode === 'forgot') this.resetStep = 'email';
  }

  async login(): Promise<void> {
    if (!this.email || !this.password) {
      await this.show('Email dan kata sandi wajib diisi.', 'warning');
      return;
    }

    const loader = await this.loading.create({ message: 'Masuk ke akun...' });
    await loader.present();

    this.auth.login(this.email, this.password).subscribe({
      next: async (response) => {
        await loader.dismiss();
        if (response?.user?.role !== 'tenant') {
          this.clearSessionOnly();
          await this.show('Akun admin digunakan melalui dashboard web.', 'warning');
          return;
        }
        await this.setupNotificationsSilently();
        await this.router.navigateByUrl('/tabs/home', { replaceUrl: true });
      },
      error: async (err) => {
        await loader.dismiss();
        await this.show(this.errorMessage(err, 'Login gagal. Periksa email dan kata sandi.'), 'danger');
      }
    });
  }

  async register(): Promise<void> {
    if (!this.registerForm.name || !this.registerForm.email || !this.registerForm.gender || !this.registerForm.password) {
      await this.show('Nama, email, kategori penghuni, dan kata sandi wajib diisi.', 'warning');
      return;
    }

    if (this.registerForm.password !== this.registerForm.password_confirmation) {
      await this.show('Konfirmasi kata sandi belum sama.', 'warning');
      return;
    }

    const loader = await this.loading.create({ message: 'Mengirim pendaftaran...' });
    await loader.present();

    this.auth.register(this.registerForm).subscribe({
      next: async (response) => {
        await loader.dismiss();
        if (response?.token && response?.user) {
          await this.setupNotificationsSilently();
          await this.router.navigateByUrl('/tabs/home', { replaceUrl: true });
          return;
        }

        await this.show(response?.message || 'Pendaftaran berhasil dikirim. Tunggu persetujuan admin.', 'success');
        this.setMode('login');
      },
      error: async (err) => {
        await loader.dismiss();
        await this.show(this.errorMessage(err, 'Pendaftaran gagal.'), 'danger');
      }
    });
  }

  async sendResetCode(): Promise<void> {
    if (!this.forgotForm.email) {
      await this.show('Email wajib diisi.', 'warning');
      return;
    }

    const loader = await this.loading.create({ message: 'Mengirim kode...' });
    await loader.present();

    this.auth.sendResetCode(this.forgotForm.email).subscribe({
      next: async (res) => {
        await loader.dismiss();
        await this.show(res?.message || 'Kode verifikasi dikirim ke email.', 'success');
        this.resetStep = 'code';
      },
      error: async (err) => {
        await loader.dismiss();
        await this.show(this.errorMessage(err, 'Gagal mengirim kode.'), 'danger');
      }
    });
  }

  async verifyResetCode(): Promise<void> {
    if (!this.forgotForm.code) {
      await this.show('Kode verifikasi wajib diisi.', 'warning');
      return;
    }

    const loader = await this.loading.create({ message: 'Memeriksa kode...' });
    await loader.present();

    this.auth.verifyResetCode(this.forgotForm.email, this.forgotForm.code).subscribe({
      next: async () => {
        await loader.dismiss();
        await this.show('Kode benar. Silakan buat kata sandi baru.', 'success');
        this.resetStep = 'password';
      },
      error: async (err) => {
        await loader.dismiss();
        await this.show(this.errorMessage(err, 'Kode tidak valid.'), 'danger');
      }
    });
  }

  async resetPassword(): Promise<void> {
    if (!this.forgotForm.password || !this.forgotForm.password_confirmation) {
      await this.show('Kata sandi baru wajib diisi.', 'warning');
      return;
    }

    if (this.forgotForm.password !== this.forgotForm.password_confirmation) {
      await this.show('Konfirmasi kata sandi belum sama.', 'warning');
      return;
    }

    const loader = await this.loading.create({ message: 'Menyimpan kata sandi...' });
    await loader.present();

    this.auth.resetPassword({
      email: this.forgotForm.email,
      code: this.forgotForm.code,
      password: this.forgotForm.password,
      password_confirmation: this.forgotForm.password_confirmation
    }).subscribe({
      next: async (res) => {
        await loader.dismiss();
        await this.show(res?.message || 'Kata sandi berhasil diubah. Silakan login.', 'success');
        this.setMode('login');
      },
      error: async (err) => {
        await loader.dismiss();
        await this.show(this.errorMessage(err, 'Gagal mengubah kata sandi.'), 'danger');
      }
    });
  }

  private async setupNotificationsSilently(): Promise<void> {
    try { await this.notifications.setupAfterLogin(); } catch { }
  }

  private clearSessionOnly(): void {
    localStorage.removeItem('kostify_token');
    localStorage.removeItem('kostify_user');
  }

  private errorMessage(err: any, fallback: string): string {
    return err?.error?.message || err?.error?.errors?.email?.[0] || err?.error?.errors?.password?.[0] || fallback;
  }

  private async show(message: string, color: string): Promise<void> {
    const toast = await this.toast.create({ message, color, duration: 2500, position: 'top' });
    await toast.present();
  }
}
