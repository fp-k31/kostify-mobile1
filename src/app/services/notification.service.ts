import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Platform } from '@ionic/angular';
import { Capacitor } from '@capacitor/core';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private initialized = false;

  constructor(
    private http: HttpClient,
    private platform: Platform
  ) {}

  /**
   * Dipanggil setelah tenant login/register.
   * Pada browser/ionic serve, method ini tetap menyimpan external_id ke backend,
   * tetapi tidak memaksa plugin native berjalan agar tidak error saat demo web.
   */
  async setupAfterLogin(): Promise<boolean> {
    const token = localStorage.getItem('kostify_token');
    if (!token) return false;

    try {
      const config: any = await firstValueFrom(
        this.http.get(`${environment.apiUrl}/notifications/config`)
      );

      const appId = config?.app_id || environment.onesignalAppId;
      const externalId = config?.external_id;

      if (!externalId) return false;

      // Jika backend belum diisi App ID/API Key, simpan external_id saja agar demo tidak error.
      if (!config?.enabled || !appId) {
        await this.storeDevice(externalId, null);
        return false;
      }

      if (!Capacitor.isNativePlatform()) {
        // Saat ionic serve di browser, cukup simpan external_id untuk demo backend.
        await this.storeDevice(externalId, null);
        return false;
      }

      await this.platform.ready();
      const OneSignal = this.getOneSignalPlugin();

      if (!this.initialized) {
        this.initializePlugin(OneSignal, appId);
        this.initialized = true;
      }

      await this.requestPermission(OneSignal);
      this.loginExternalId(OneSignal, externalId);

      const subscriptionId = await this.getSubscriptionId(OneSignal);
      await this.storeDevice(externalId, subscriptionId);
      return true;
    } catch (error) {
      console.warn('OneSignal belum aktif atau gagal diinisialisasi:', error);
      return false;
    }
  }

  async enableNotifications(): Promise<boolean> {
    try {
      await firstValueFrom(
        this.http.post(`${environment.apiUrl}/notifications/toggle`, { enabled: true })
      );
    } catch {
      // tetap lanjut mencoba setup plugin
    }

    return this.setupAfterLogin();
  }

  async disableNotifications(): Promise<void> {
    try {
      await firstValueFrom(
        this.http.post(`${environment.apiUrl}/notifications/toggle`, { enabled: false })
      );
    } catch {
      // abaikan agar tombol logout/profil tidak error
    }
  }

  async logoutFromOneSignal(): Promise<void> {
    if (!Capacitor.isNativePlatform()) return;

    try {
      const OneSignal = this.getOneSignalPlugin();
      if (typeof OneSignal.logout === 'function') {
        OneSignal.logout();
      } else if (typeof OneSignal.removeExternalUserId === 'function') {
        OneSignal.removeExternalUserId();
      }
    } catch {
      // abaikan; logout aplikasi tetap berjalan
    }
  }

  private getOneSignalPlugin(): any {
    const win = window as any;
    const plugin = win.plugins?.OneSignal || win.OneSignal;

    if (!plugin) {
      throw new Error('Plugin OneSignal belum tersedia. Jalankan npx cap sync android dan tes di Android/Capacitor.');
    }

    return plugin;
  }

  private initializePlugin(OneSignal: any, appId: string): void {
    if (typeof OneSignal.initialize === 'function') {
      OneSignal.initialize(appId);
      return;
    }

    if (typeof OneSignal.setAppId === 'function') {
      OneSignal.setAppId(appId);
      return;
    }

    throw new Error('Method initialize/setAppId OneSignal tidak ditemukan.');
  }

  private async requestPermission(OneSignal: any): Promise<void> {
    if (OneSignal.Notifications?.requestPermission) {
      await OneSignal.Notifications.requestPermission(true);
      return;
    }

    if (typeof OneSignal.promptForPushNotificationsWithUserResponse === 'function') {
      await new Promise<void>((resolve) => {
        OneSignal.promptForPushNotificationsWithUserResponse(() => resolve());
      });
    }
  }

  private loginExternalId(OneSignal: any, externalId: string): void {
    if (typeof OneSignal.login === 'function') {
      OneSignal.login(externalId);
      return;
    }

    if (typeof OneSignal.setExternalUserId === 'function') {
      OneSignal.setExternalUserId(externalId);
    }
  }

  private async getSubscriptionId(OneSignal: any): Promise<string | null> {
    try {
      if (OneSignal.User?.pushSubscription?.getIdAsync) {
        return await OneSignal.User.pushSubscription.getIdAsync();
      }

      if (typeof OneSignal.getDeviceState === 'function') {
        return await new Promise<string | null>((resolve) => {
          OneSignal.getDeviceState((state: any) => resolve(state?.userId || state?.pushToken || null));
        });
      }
    } catch {
      return null;
    }

    return null;
  }

  private async storeDevice(externalId: string, subscriptionId: string | null): Promise<void> {
    await firstValueFrom(
      this.http.post(`${environment.apiUrl}/notifications/device`, {
        external_id: externalId,
        subscription_id: subscriptionId
      })
    );
  }
}
