import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';

import { NavbarComponent } from './components/navbar/navbar.component';
import { RevealDirective } from './directives/reveal.directive';

@NgModule({
  declarations: [NavbarComponent, RevealDirective],
  imports: [CommonModule, LucideAngularModule],
  exports: [CommonModule, LucideAngularModule, NavbarComponent, RevealDirective],
})
export class SharedModule {}