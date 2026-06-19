import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { BookingService } from '../../services/booking.service';

@Component({
  standalone: false, selector:'app-bookings', templateUrl:'./bookings.page.html', styleUrls:['./bookings.page.scss'] })
export class BookingsPage implements OnInit {
  bookings:any[]=[]; loading=true;
  constructor(private svc:BookingService){}
  ngOnInit(){this.load()}
  load(ev?:any){this.svc.getAll().subscribe({next:(r:any)=>{this.bookings=r.bookings||[];this.loading=false;ev?.target?.complete()},error:()=>{this.loading=false;ev?.target?.complete()}})}
  rupiah(v:number){return new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(v||0)}
  cls(s:string){return s==='approved'?'success':s==='pending'?'pending':'danger'}
  label(s:string){return s==='approved'?'Disetujui':s==='pending'?'Menunggu':'Ditolak'}
}
