import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

interface OnboardingSlide {
  image: string;
  title: string;
  description: string;
  label: string;
}

@Component({
  standalone: false,
  selector: 'app-onboarding',
  templateUrl: './onboarding.page.html',
  styleUrls: ['./onboarding.page.scss']
})
export class OnboardingPage implements OnInit {
  currentIndex = 0;

  slides: OnboardingSlide[] = [
    {
      image: 'assets/illustrations/home.svg',
      title: 'Cari Kos Lebih Mudah',
      description: 'Lihat kos, kamar, fasilitas, harga, dan ketersediaan kamar dalam satu aplikasi.',
      label: 'Cari Kos'
    },
    {
      image: 'assets/illustrations/room.svg',
      title: 'Booking Kamar Praktis',
      description: 'Pilih kamar yang sesuai, ajukan booking, lalu tunggu konfirmasi dari admin kos.',
      label: 'Booking'
    },
    {
      image: 'assets/illustrations/billing.svg',
      title: 'Pembayaran Tercatat Rapi',
      description: 'Transfer manual ke rekening kos, upload bukti pembayaran, dan pantau status verifikasi admin.',
      label: 'Tagihan'
    },
    {
      image: 'assets/illustrations/notification.svg',
      title: 'Status Selalu Terpantau',
      description: 'Cek histori dan notifikasi untuk melihat perkembangan booking, tagihan, komplain, dan pembayaran.',
      label: 'Notifikasi'
    }
  ];

  constructor(private router: Router) {}

  ngOnInit(): void { this.currentIndex = 0; }

  get currentSlide(): OnboardingSlide { return this.slides[this.currentIndex] || this.slides[0]; }
  get progressPercent(): number { return ((this.currentIndex + 1) / this.slides.length) * 100; }

  next(): void {
    if (this.currentIndex < this.slides.length - 1) {
      this.currentIndex++;
      return;
    }
    this.finish();
  }

  back(): void { if (this.currentIndex > 0) this.currentIndex--; }
  skip(): void { this.finish(); }

  finish(): void {
    localStorage.setItem('kostify_welcome_done', 'true');
    localStorage.setItem('kostify_policy_accepted', 'true');
    localStorage.setItem('kostify_onboarding_done', 'true');
    this.router.navigateByUrl('/login', { replaceUrl: true });
  }
}
