import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, ValidationErrors, Validators } from '@angular/forms';

import {
  PASSPORT_FORM_OPTIONS,
  PASSPORT_SERVICES,
  PHONE_PATTERN,
} from '../../../../core/constants/sac.constants';
import { WhatsappService } from '../../../../core/services/whatsapp.service';

/** Aceita 9XXXXXXXX, com ou sem espaços, hífenes ou prefixo +244. */
function normalizePhone(value: string): string {
  return value.replace(/[\s-]/g, '').replace(/^\+?244/, '');
}

function angolanPhone(control: AbstractControl): ValidationErrors | null {
  const raw = String(control.value ?? '');
  if (!raw) {
    return null;
  }
  return new RegExp(PHONE_PATTERN).test(normalizePhone(raw)) ? null : { phone: true };
}

@Component({
  selector: 'app-passport-section',
  templateUrl: './passport-section.component.html',
  standalone: false,
})
export class PassportSectionComponent {
  private readonly fb = inject(FormBuilder);
  private readonly whatsapp = inject(WhatsappService);

  readonly services = PASSPORT_SERVICES;
  readonly options = PASSPORT_FORM_OPTIONS;

  readonly form = this.fb.nonNullable.group({
    fullName: [
      '',
      [Validators.required, Validators.maxLength(80), Validators.pattern(/^\p{L}[\p{L}' .-]{2,79}$/u)],
    ],
    phone: ['', [Validators.required, Validators.maxLength(20), angolanPhone]],
    service: ['', [Validators.required]],
    notes: ['', [Validators.maxLength(300)]],
  });

  submitted = false;
  sending = false;
  sent = false;

  showError(name: 'fullName' | 'phone' | 'service' | 'notes'): boolean {
    const control = this.form.controls[name];
    return control.invalid && (control.touched || this.submitted);
  }

  submit(): void {
    this.submitted = true;
    this.sent = false;

    if (this.form.invalid || this.sending) {
      this.form.markAllAsTouched();
      return;
    }

    const value = this.form.getRawValue();
    const message = this.whatsapp.buildPassportMessage({
      fullName: value.fullName,
      phone: `+244 ${normalizePhone(value.phone)}`,
      service: value.service,
      notes: value.notes,
    });

    this.sending = true;
    this.whatsapp.open(message);

    setTimeout(() => {
      this.sending = false;
      this.sent = true;
      this.submitted = false;
      this.form.reset();
    }, 1200);
  }
}