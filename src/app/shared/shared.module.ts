import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';

import { NavbarComponent } from './components/navbar/navbar.component';
import { FooterComponent } from './components/footer/footer.component';
import { WhatsappFloatComponent } from './components/whatsapp-float/whatsapp-float.component';
import { RevealDirective } from './directives/reveal.directive';
import { SpotlightDirective } from './directives/spotlight.directive';

@NgModule({
  declarations: [NavbarComponent, FooterComponent, WhatsappFloatComponent, RevealDirective, SpotlightDirective],
  imports: [CommonModule, LucideAngularModule],
  exports: [CommonModule, LucideAngularModule, NavbarComponent, FooterComponent, WhatsappFloatComponent, RevealDirective, SpotlightDirective],
})
export class SharedModule {}