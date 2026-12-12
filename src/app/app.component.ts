import { Component } from '@angular/core';
import { SAC } from './core/constants/sac.constants';
import { WhatsappService } from './core/services/whatsapp.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
})
export class AppComponent {
  readonly sac = SAC;

  constructor(private readonly whatsapp: WhatsappService) {}

  openWhatsapp(): void {
    this.whatsapp.open('Olá, SAC! Gostaria de mais informações.');
  }
}