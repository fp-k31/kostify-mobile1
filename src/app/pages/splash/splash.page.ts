import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  standalone: false,
  selector: 'app-splash',
  templateUrl: './splash.page.html',
  styleUrls: ['./splash.page.scss']
})
export class SplashPage implements OnInit {
  constructor(private router: Router) {}

  ngOnInit(): void {
    setTimeout(() => {
      const token = localStorage.getItem('kostify_token');
      if (token) {
        this.router.navigateByUrl('/tabs/home', { replaceUrl: true });
        return;
      }

      const welcomeDone = localStorage.getItem('kostify_welcome_done') === 'true';
      const policyAccepted = localStorage.getItem('kostify_policy_accepted') === 'true';
      const onboardingDone = localStorage.getItem('kostify_onboarding_done') === 'true';

      if (!welcomeDone || !policyAccepted || !onboardingDone) {
        this.router.navigateByUrl('/welcome', { replaceUrl: true });
        return;
      }

      this.router.navigateByUrl('/login', { replaceUrl: true });
    }, 1200);
  }
}
