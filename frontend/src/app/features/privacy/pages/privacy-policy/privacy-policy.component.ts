import { Component, inject } from '@angular/core';
import { Location } from '@angular/common';
import { Router } from '@angular/router';
import { TranslatePipe } from '../../../../core/i18n/translate.pipe';
import { AuthService } from '../../../../core/services/auth.service';
import { CONTACTS } from '../../../../core/config/contacts';
import { BrandLogoComponent } from '../../../../shared/ui/brand-logo/brand-logo.component';
import { LanguageSwitchComponent } from '../../../../shared/ui/language-switch/language-switch.component';

@Component({
  selector: 'app-privacy-policy',
  standalone: true,
  imports: [TranslatePipe, BrandLogoComponent, LanguageSwitchComponent],
  templateUrl: './privacy-policy.component.html',
  styleUrl: './privacy-policy.component.css'
})
export class PrivacyPolicyComponent {
  private readonly router = inject(Router);
  private readonly location = inject(Location);
  private readonly authService = inject(AuthService);
  private readonly hasPreviousPage = !!this.router.currentNavigation()?.previousNavigation;

  readonly email = CONTACTS.email;
  readonly emailHref = `mailto:${CONTACTS.email}`;

  goBack(): void {
    if (this.hasPreviousPage) {
      this.location.back();
      return;
    }
    this.router.navigateByUrl(this.authService.isAuthenticated() ? '/adventures' : '/login');
  }
}
