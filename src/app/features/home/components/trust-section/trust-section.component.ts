import { Component } from '@angular/core';

import { AUDIENCES, DIFFERENTIALS, SAC } from '../../../../core/constants/sac.constants';

@Component({
  selector: 'app-trust-section',
  templateUrl: './trust-section.component.html',
  styleUrl: './trust-section.component.css',
  standalone: false,
})
export class TrustSectionComponent {
  readonly differentials = DIFFERENTIALS;
  readonly audiences = AUDIENCES;

  /** Cada palavra fica num span próprio para a animação de scroll. */
  readonly missionWords = SAC.mission.split(' ').map((word) => `${word} `);
}