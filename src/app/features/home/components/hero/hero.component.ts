import { Component, OnInit } from '@angular/core';
import { HERO_PILLARS, SAC } from '../../../../core/constants/sac.constants';
import { WhatsappService } from '../../../../core/services/whatsapp.service';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css',
  standalone: false,
})
export class HeroComponent implements OnInit {
  readonly sac = SAC;
  readonly pillars = HERO_PILLARS;
  readonly whatsappHref: string;

  isOpenToday = true;
  statusLabel = '';

  constructor(whatsapp: WhatsappService) {
    this.whatsappHref = whatsapp.buildLink('Olá, SAC! Gostaria de agendar atendimento.');
  }

  ngOnInit(): void {
    const weekday = new Intl.DateTimeFormat('en-US', {
      weekday: 'short',
      timeZone: 'Africa/Luanda',
    }).format(new Date());

    this.isOpenToday = weekday !== 'Sun';
    this.statusLabel = this.isOpenToday
      ? 'Atendimento disponível hoje'
      : 'Encerrado hoje · Atendemos de segunda a sábado';
  }
}