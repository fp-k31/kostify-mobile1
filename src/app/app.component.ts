import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, Platform } from '@ionic/angular';
import { SplashScreen } from '@capacitor/splash-screen';
import { App as CapacitorApp } from '@capacitor/app';
import { Capacitor } from '@capacitor/core';
import { NotificationService } from './services/notification.service';

@Component({
  standalone: false,
  selector: 'app-root',
  template: `
    <ion-app>
      <ion-router-outlet></ion-router-outlet>
    </ion-app>
  `
})
export class AppComponent {
  private exitAlertOpen = false;

  constructor(
    private platform: Platform,
    private router: Router,
    private alertController: AlertController,
    private notifications: NotificationService
  ) {
    this.initializeApp();
  }

  private initializeApp(): void {
    this.platform.ready().then(() => {
      this.hideSplashScreen();
      this.handleAndroidBackButton();
      this.initializeNotificationsIfLoggedIn();
    });
  }



  private initializeNotificationsIfLoggedIn(): void {
    if (!this.isUserLoggedIn()) {
      return;
    }

    this.notifications.setupAfterLogin().catch(() => undefined);
  }

  private hideSplashScreen(): void {
    setTimeout(() => {
      SplashScreen.hide().catch(() => undefined);
    }, 2000);
  }

  private handleAndroidBackButton(): void {
    this.platform.backButton.subscribeWithPriority(9999, async () => {
      const currentUrl = (this.router.url || '').split('?')[0];
      const isLoggedIn = this.isUserLoggedIn();

      if (isLoggedIn) {
        await this.handleLoggedInBackButton(currentUrl);
        return;
      }

      await this.handleGuestBackButton(currentUrl);
    });
  }

  private async handleLoggedInBackButton(currentUrl: string): Promise<void> {
    if (currentUrl === '/tabs/home' || currentUrl === '/tabs/home/') {
      await this.showExitConfirmation();
      return;
    }

    if (currentUrl.startsWith('/tabs')) {
      await this.router.navigateByUrl('/tabs/home', { replaceUrl: true });
      return;
    }

    await this.router.navigateByUrl('/tabs/home', { replaceUrl: true });
  }

  private async handleGuestBackButton(currentUrl: string): Promise<void> {
    if (currentUrl === '/login' || currentUrl === '/welcome' || currentUrl === '/onboarding' || currentUrl === '/privacy-policy') {
      await this.closeAppOnly();
      return;
    }

    if (window.history.length > 1) {
      window.history.back();
      return;
    }

    await this.router.navigateByUrl('/login', { replaceUrl: true });
  }

  private async showExitConfirmation(): Promise<void> {
    if (this.exitAlertOpen) {
      return;
    }

    this.exitAlertOpen = true;

    const alert = await this.alertController.create({
      header: 'Keluar dari aplikasi?',
      message: 'Jika keluar, kamu perlu login kembali saat membuka Kostify.',
      backdropDismiss: false,
      buttons: [
        { text: 'Batal', role: 'cancel' },
        { text: 'Ya, Keluar', role: 'confirm', cssClass: 'danger-button' }
      ]
    });

    await alert.present();
    const result = await alert.onDidDismiss();
    this.exitAlertOpen = false;

    if (result.role === 'confirm') {
      await this.notifications.logoutFromOneSignal().catch(() => undefined);
      this.clearLoginData();
      await this.router.navigateByUrl('/login', { replaceUrl: true });
      await this.closeAppOnly();
    }
  }

  private isUserLoggedIn(): boolean {
    return Boolean(localStorage.getItem('kostify_token') || localStorage.getItem('token'));
  }

  private clearLoginData(): void {
    localStorage.removeItem('kostify_token');
    localStorage.removeItem('kostify_user');
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.setItem('kostify_welcome_done', 'true');
    localStorage.setItem('kostify_policy_accepted', 'true');
    localStorage.setItem('kostify_splash_done', 'true');
  }

  private async closeAppOnly(): Promise<void> {
    if (Capacitor.getPlatform() === 'android') {
      await CapacitorApp.exitApp();
      return;
    }

    await this.router.navigateByUrl('/login', { replaceUrl: true });
  }
}
