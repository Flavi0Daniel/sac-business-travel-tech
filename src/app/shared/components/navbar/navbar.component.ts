import { Component, HostListener } from '@angular/core';
import { NAV_LINKS, SAC } from '../../../core/constants/sac.constants';
import { WhatsappService } from '../../../core/services/whatsapp.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
  standalone: false,
})
export class NavbarComponent {
  readonly sac = SAC;
  readonly links = NAV_LINKS;
  readonly whatsappHref: string;

  menuOpen = false;
  scrolled = false;

  constructor(whatsapp: WhatsappService) {
    this.whatsappHref = whatsapp.buildLink('Olá, SAC! Gostaria de agendar atendimento.');
  }

  @HostListener('window:scroll')
  onScroll(): void {
    const isScrolled = window.scrollY > 8;
    if (isScrolled !== this.scrolled) {
      this.scrolled = isScrolled;
    }
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.menuOpen = false;
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }
}