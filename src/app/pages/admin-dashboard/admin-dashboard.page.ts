import { Component, OnInit, AfterViewInit, ElementRef, ViewChild } from '@angular/core';
import { IonicModule, AlertController } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { DashboardStats, RecentActivity } from '../../models/dwellflow.models';
import { Chart, registerables } from 'chart.js';
import { Router } from '@angular/router';

Chart.register(...registerables);

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.page.html',
  styleUrls: ['./admin-dashboard.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule],
  host: { class: 'ion-page' }
})
export class AdminDashboardPage implements OnInit, AfterViewInit {
  @ViewChild('unitChart') chartRef!: ElementRef;

  stats: DashboardStats | null = null;
  recentActivities: RecentActivity[] = [];
  isLoading = true;
  chart: any;

  constructor(
    private api: ApiService,
    private router: Router
  ) {}

  goToUnits(action?: string) {
    if (action) {
      this.router.navigate(['/admin/units'], { queryParams: { action } });
    } else {
      this.router.navigate(['/admin/units']);
    }
  }

  goToPage(path: string) {
    this.router.navigate([path]);
  }

  ngOnInit() {
    this.loadData();
  }

  ngAfterViewInit() {
    // Chart rendered after stats load
  }

  loadData() {
    this.isLoading = true;
    this.api.getDashboardStats().subscribe(data => {
      this.stats = data;
      this.isLoading = false;
      setTimeout(() => this.renderChart(), 100);
    });
    this.api.getRecentActivities().subscribe(data => {
      this.recentActivities = data;
    });
  }

  renderChart() {
    if (!this.chartRef) return;
    if (this.chart) this.chart.destroy();
    const ctx = this.chartRef.nativeElement.getContext('2d');
    this.chart = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Tersewa', 'Kosong', 'Maintenance'],
        datasets: [{
          data: [
            this.stats?.unitTersewa ?? 0,
            this.stats?.unitKosong ?? 0,
            (this.stats?.totalUnit ?? 0) - (this.stats?.unitTersewa ?? 0) - (this.stats?.unitKosong ?? 0)
          ],
          backgroundColor: ['#3880ff', '#2dd36f', '#ffc409'],
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        cutout: '65%',
        plugins: { legend: { position: 'bottom' } }
      }
    });
  }

  getActivityIcon(tipe: string): string {
    const icons: any = {
      booking: 'calendar', pembayaran: 'wallet',
      komplain: 'alert-circle', maintenance: 'construct'
    };
    return icons[tipe] ?? 'ellipse';
  }

  getActivityColor(tipe: string): string {
    const colors: any = {
      booking: 'primary', pembayaran: 'success',
      komplain: 'warning', maintenance: 'danger'
    };
    return colors[tipe] ?? 'medium';
  }

  formatRupiah(val: number): string {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(val);
  }
}