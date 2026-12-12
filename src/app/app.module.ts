import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';


import {
  LucideAngularModule,
  Menu,
  X,
  MessageCircle,
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
  ArrowUpRight,
  Plane,
  Briefcase,
  Cpu,
  ShieldCheck,
  FileText,
  CalendarCheck,
  Compass,
  ClipboardCheck,
  Headset,
  BadgeCheck,
  Award,
  Layers,
  Globe,
  Users,
  Handshake,
  Network,
  Luggage,
  Building2,
  Landmark,
  Quote,
  Check,
  Send,
} from 'lucide-angular';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { SharedModule } from './shared/shared.module';

@NgModule({
  declarations: [AppComponent],
  imports: [
    BrowserModule,
    AppRoutingModule,
    SharedModule,
    LucideAngularModule.pick({
      Menu,
      X,
      MessageCircle,
      Phone,
      Mail,
      MapPin,
      Clock,
      ArrowRight,
      ArrowUpRight,
      Plane,
      Briefcase,
      Cpu,
      ShieldCheck,
      FileText,
      CalendarCheck,
      Compass,
      ClipboardCheck,
      Headset,
      BadgeCheck,
      Award,
      Layers,
      Globe,
      Users,
      Handshake,
      Network,
      Luggage,
      Building2,
      Landmark,
      Quote,
      Check,
      Send,
    }),
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
