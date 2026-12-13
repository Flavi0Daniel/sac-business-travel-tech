import { Component } from '@angular/core';
import { NAV_LINKS, PILLARS, SAC } from '../../../core/constants/sac.constants';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css',
  standalone: false,
})
export class FooterComponent {
  readonly sac = SAC;
  readonly links = NAV_LINKS;
  readonly pillars = PILLARS;
  readonly year = new Date().getFullYear();
}