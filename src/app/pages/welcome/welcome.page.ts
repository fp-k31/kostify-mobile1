import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { IonicModule } from '@ionic/angular';

@Component({
  standalone: false,
  selector: 'app-welcome',  templateUrl: './welcome.page.html',
  styleUrls: ['./welcome.page.scss']
})
export class WelcomePage {
  constructor(private router: Router) {}

  start(): void {
    localStorage.setItem('kostify_welcome_done', 'true');
    localStorage.setItem('kostify_policy_accepted', 'true');
    this.router.navigateByUrl('/onboarding', { replaceUrl: true });
  }
}
