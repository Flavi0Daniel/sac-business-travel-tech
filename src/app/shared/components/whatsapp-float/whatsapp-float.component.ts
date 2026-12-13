import { Component, HostListener, OnInit } from '@angular/core';
import { WhatsappService } from '../../../core/services/whatsapp.service';

@Component({
  selector: 'app-whatsapp-float',
  templateUrl: './whatsapp-float.component.html',
  styleUrl: './whatsapp-float.component.css',
  standalone: false,
})
export class WhatsappFloatComponent implements OnInit {
  readonly href: string;
  visible = false;

  constructor(whatsapp: WhatsappService) {
    this.href = whatsapp.buildLink('Olá, SAC! Gostaria de mais informações.');
  }

  ngOnInit(): void {
    this.onScroll();
  }

  @HostListener('window:scroll')
  onScroll(): void {
    const show = window.scrollY > 480;
    if (show !== this.visible) {
      this.visible = show;
    }
  }
}