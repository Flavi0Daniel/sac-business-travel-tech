import { Injectable } from '@angular/core';
import { SAC } from '../constants/sac.constants';

export interface PassportRequest {
  fullName: string;
  phone: string;
  service: string;
  notes?: string;
}

@Injectable({ providedIn: 'root' })
export class WhatsappService {
  private readonly baseUrl = 'https://wa.me/';
  private readonly maxMessageLength = 1000;

  /** Remove caracteres de controlo, normaliza espaços e limita o tamanho. */
  sanitize(value: string | null | undefined, maxLength = 200): string {
    return (value ?? '')
      .replace(/[\u0000-\u001F\u007F]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, maxLength);
  }

  /** Gera o link oficial do WhatsApp com a mensagem devidamente codificada. */
  buildLink(message: string): string {
    const text = (message ?? '').slice(0, this.maxMessageLength);
    return `${this.baseUrl}${SAC.whatsapp.e164}?text=${encodeURIComponent(text)}`;
  }

  /** Mensagem estruturada para o formulário de passaportes e vistos. */
  buildPassportMessage(request: PassportRequest): string {
    const lines = [
      'Olá, SAC! Gostaria de agendar atendimento.',
      '',
      `Nome: ${this.sanitize(request.fullName, 80)}`,
      `Telefone: ${this.sanitize(request.phone, 20)}`,
      `Assunto: ${this.sanitize(request.service, 80)}`,
    ];

    const notes = this.sanitize(request.notes, 300);
    if (notes) {
      lines.push(`Observações: ${notes}`);
    }

    return lines.join('\n');
  }

  /** Abre o WhatsApp num novo separador, sem expor window.opener. */
  open(message: string): void {
    window.open(this.buildLink(message), '_blank', 'noopener,noreferrer');
  }
}