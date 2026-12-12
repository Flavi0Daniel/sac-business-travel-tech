import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';

import { SharedModule } from '../../shared/shared.module';
import { HomeRoutingModule } from './home-routing.module';
import { HomeComponent } from './home.component';
import { HeroComponent } from './components/hero/hero.component';
import { PassportSectionComponent } from './components/passport-section/passport-section.component';


@NgModule({
  declarations: [HomeComponent, HeroComponent, PassportSectionComponent],
  imports: [SharedModule, ReactiveFormsModule, HomeRoutingModule],
})
export class HomeModule {}