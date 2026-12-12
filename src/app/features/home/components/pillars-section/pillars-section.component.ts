import { Component, inject } from '@angular/core';

import { PILLARS, Pillar } from '../../../../core/constants/sac.constants';
import { WhatsappService } from '../../../../core/services/whatsapp.service';

interface PillarCard extends Pillar {
  href: string;
}

@Component({
  selector: 'app-pillars-section',
  templateUrl: './pillars-section.component.html',
  styleUrl: './pillars-section.component.css',
  standalone: false,
})
export class PillarsSectionComponent {
  private readonly whatsapp = inject(WhatsappService);

  readonly cards: PillarCard[] = PILLARS.map((pillar) => ({
    ...pillar,
    href: this.whatsapp.buildLink(`Olá, SAC! Gostaria de informações sobre ${pillar.title}.`),
  }));
}