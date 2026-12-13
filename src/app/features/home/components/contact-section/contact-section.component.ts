import { Component } from '@angular/core';

import { SAC } from '../../../../core/constants/sac.constants';
import { WhatsappService } from '../../../../core/services/whatsapp.service';

@Component({
  selector: 'app-contact-section',
  templateUrl: './contact-section.component.html',
  standalone: false,
})
export class ContactSectionComponent {
  readonly sac = SAC;
  readonly whatsappHref: string;

  constructor(whatsapp: WhatsappService) {
    this.whatsappHref = whatsapp.buildLink('Olá, SAC! Gostaria de mais informações.');
  }
}