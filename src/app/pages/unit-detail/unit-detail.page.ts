import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { IonicModule, LoadingController, ToastController, AlertController } from '@ionic/angular';
import { UnitService } from '../../services/unit.service';
import { BookingService } from '../../services/booking.service';

@Component({
  standalone: false, selector:'app-unit-detail', templateUrl:'./unit-detail.page.html', styleUrls:['./unit-detail.page.scss'] })
export class UnitDetailPage implements OnInit {
  unit:any=null; startDate=''; endDate=''; minDate=new Date().toISOString().slice(0,10);
  constructor(private route:ActivatedRoute, private router:Router, private unitSvc:UnitService, private bookingSvc:BookingService, private loading:LoadingController, private toast:ToastController, private alert:AlertController){}
  ngOnInit(){ const id=Number(this.route.snapshot.paramMap.get('id')); this.unitSvc.getById(id).subscribe((r:any)=>this.unit=r.unit); }
  async book(){ if(!this.startDate||!this.endDate){this.show('Pilih tanggal mulai dan selesai','warning');return;} const a=await this.alert.create({header:'Ajukan Booking',message:`Ajukan booking ${this.unit?.name}?`,buttons:[{text:'Batal',role:'cancel'},{text:'Ajukan',handler:()=>this.submit()}]}); await a.present(); }
  private async submit(){ const l=await this.loading.create({message:'Mengirim booking...'}); await l.present(); this.bookingSvc.create({unit_id:this.unit.id,start_date:this.startDate,end_date:this.endDate}).subscribe({next:async()=>{await l.dismiss(); this.show('Booking terkirim dan menunggu approval admin','success'); this.router.navigateByUrl('/tabs/bookings');},error:async(e)=>{await l.dismiss(); this.show(e?.error?.message||'Booking gagal','danger');}}); }
  rupiah(v:number){return new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(v||0)}
  async show(message:string,color:string){(await this.toast.create({message,color,duration:2500,position:'top'})).present()}
}
