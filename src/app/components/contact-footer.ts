import {ChangeDetectionStrategy, Component, effect, inject, input, output, signal} from '@angular/core';
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import {MatIconModule} from '@angular/material/icon';
import {WHATSAPP_DEFAULT_URL, WHATSAPP_DISPLAY, WHATSAPP_NUMBER} from '../data/studio-data';
import {Analytics} from '../services/analytics';

@Component({
  selector: 'app-contact-footer',
  imports: [ReactiveFormsModule, MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="contact" class="py-16 md:py-20">
      <div class="mx-auto max-w-[1180px] px-[22px]">
        <div
          class="bg-[var(--pink)] text-white border-[3px] border-[var(--ink)] rounded-[36px] shadow-[10px_10px_0_var(--ink)] p-7 sm:p-10 lg:p-14"
        >
          <div class="grid grid-cols-1 lg:grid-cols-[1fr_1.05fr] gap-10 items-start">
            <div>
              <h2 class="text-[clamp(40px,7vw,86px)] leading-[0.95] mb-4 [text-wrap:balance]">
                Start Your Website or Marketing Project
              </h2>
              <p class="max-w-[480px] text-[18px] sm:text-[19px] mb-7 text-white/95">
                Ready to grow online? Message us on WhatsApp or submit a project brief with what you
                sell and who you want to reach—we’ll reply with a tailored plan.
              </p>

              <div class="flex flex-wrap items-center gap-4 mb-5">
                <a
                  class="inline-flex items-center gap-2.5 bg-[#25d366] text-[#0b2a16] font-bold border-[3px] border-[#1b0f3a] rounded-full px-6 py-3 no-underline shadow-[4px_4px_0_#1b0f3a] text-[17px] transition-[transform,box-shadow] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[2px_2px_0_#1b0f3a]"
                  [href]="defaultWhatsAppUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  (click)="trackWhatsApp('contact_cta')"
                >
                  <svg viewBox="0 0 24 24" class="w-6 h-6 fill-current shrink-0" aria-hidden="true">
                    <path
                      d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.1 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.2-.2-.5-.3z"
                    />
                  </svg>
                  <span>Chat on WhatsApp</span>
                </a>

                <span class="font-bold text-[18px] tabular-nums">{{ whatsappDisplay }}</span>
              </div>

              <div class="text-sm text-white/90 font-medium">
                Usually replies within 2 hours · Mon–Sat · India & global remote
              </div>
            </div>

            <div
              class="border-[3px] border-[#1b0f3a] rounded-[28px] bg-[var(--card)] text-[var(--ink)] p-6 sm:p-7 shadow-[6px_6px_0_#1b0f3a]"
            >
              @if (submitted()) {
                <div class="py-4 text-center">
                  <div
                    class="w-14 h-14 mx-auto mb-3 rounded-full border-[3px] border-[var(--ink)] bg-[var(--but)] text-[#1b0f3a] grid place-items-center"
                  >
                    <mat-icon class="!text-[28px] !w-7 !h-7">check</mat-icon>
                  </div>
                  <h3 class="text-2xl mb-2">Brief ready to roll!</h3>
                  <p class="text-[15px] text-[var(--muted)] mb-5">
                    Thanks {{ briefForm.value.name || 'friend' }} — we saved your brief for
                    <strong>{{ briefForm.value.brand || 'your brand' }}</strong>. Want an even
                    faster reply? Send it directly into our WhatsApp chat in one tap.
                  </p>
                  <div class="flex flex-wrap justify-center gap-3">
                    <a
                      [href]="prefilledWhatsAppUrl()"
                      target="_blank"
                      rel="noopener noreferrer"
                      (click)="trackWhatsApp('brief_followup')"
                      class="studio-btn !bg-[#25d366] !text-[#0b2a16]"
                    >
                      <span>Send brief on WhatsApp</span>
                      <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">open_in_new</mat-icon>
                    </a>
                    <button
                      type="button"
                      (click)="resetForm()"
                      class="studio-btn studio-btn-alt !text-sm"
                    >
                      Edit brief
                    </button>
                  </div>
                </div>
              } @else {
                <form [formGroup]="briefForm" (ngSubmit)="submitBrief()" novalidate class="grid gap-4">
                  <div class="flex items-center justify-between gap-2">
                    <h3 class="text-2xl m-0">Send a project brief</h3>
                    <span class="text-xs font-bold text-[var(--pink)]">2-min form</span>
                  </div>

                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label for="brief-name" class="block text-xs font-bold mb-1">Your name *</label>
                      <input
                        id="brief-name"
                        type="text"
                        formControlName="name"
                        placeholder="e.g. Riya Sharma"
                        class="w-full rounded-xl border-2 border-[var(--ink)] bg-[var(--bg)] px-3.5 py-2.5 text-sm font-medium text-[var(--ink)]"
                      />
                      @if (briefForm.controls.name.touched && briefForm.controls.name.invalid) {
                        <span class="text-xs font-bold text-[#c81e4b] mt-1 block">
                          Please enter your name
                        </span>
                      }
                    </div>

                    <div>
                      <label for="brief-brand" class="block text-xs font-bold mb-1">
                        Brand / Business *
                      </label>
                      <input
                        id="brief-brand"
                        type="text"
                        formControlName="brand"
                        placeholder="e.g. Bloom Bakery"
                        class="w-full rounded-xl border-2 border-[var(--ink)] bg-[var(--bg)] px-3.5 py-2.5 text-sm font-medium text-[var(--ink)]"
                      />
                      @if (briefForm.controls.brand.touched && briefForm.controls.brand.invalid) {
                        <span class="text-xs font-bold text-[#c81e4b] mt-1 block">
                          Please enter your brand name
                        </span>
                      }
                    </div>
                  </div>

                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label for="brief-contact" class="block text-xs font-bold mb-1">
                        WhatsApp or Email *
                      </label>
                      <input
                        id="brief-contact"
                        type="text"
                        formControlName="contact"
                        placeholder="+91 98xxx xxxxx or email"
                        class="w-full rounded-xl border-2 border-[var(--ink)] bg-[var(--bg)] px-3.5 py-2.5 text-sm font-medium text-[var(--ink)]"
                      />
                      @if (briefForm.controls.contact.touched && briefForm.controls.contact.invalid) {
                        <span class="text-xs font-bold text-[#c81e4b] mt-1 block">
                          Enter a phone number or email
                        </span>
                      }
                    </div>

                    <div>
                      <label for="brief-service" class="block text-xs font-bold mb-1">
                        What are we building?
                      </label>
                      <select
                        id="brief-service"
                        formControlName="service"
                        class="w-full rounded-xl border-2 border-[var(--ink)] bg-[var(--bg)] px-3.5 py-2.5 text-sm font-medium text-[var(--ink)]"
                      >
                        <option value="Website + Branding">Website + Branding</option>
                        <option value="UI/UX Design">UI/UX Design</option>
                        <option value="Digital Marketing & Social Media">
                          Digital Marketing &amp; Social Media
                        </option>
                        <option value="Performance Marketing">Performance Marketing</option>
                        <option value="Web Apps & Automation">
                          Web Apps &amp; Automation
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label for="brief-notes" class="block text-xs font-bold mb-1">
                      Tell us about your project *
                    </label>
                    <textarea
                      id="brief-notes"
                      rows="3"
                      formControlName="notes"
                      placeholder="What do you sell, and what should your new site or app help you achieve?"
                      class="w-full rounded-xl border-2 border-[var(--ink)] bg-[var(--bg)] px-3.5 py-2.5 text-sm font-medium text-[var(--ink)] resize-y"
                    ></textarea>
                    @if (briefForm.controls.notes.touched && briefForm.controls.notes.invalid) {
                      <span class="text-xs font-bold text-[#c81e4b] mt-1 block">
                        Share a quick sentence about your project
                      </span>
                    }
                  </div>

                  <button type="submit" class="studio-btn !w-full">
                    <span>Prepare my project brief</span>
                    <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">send</mat-icon>
                  </button>
                </form>
              }
            </div>
          </div>
        </div>
      </div>
    </section>

    <a
      [href]="defaultWhatsAppUrl"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      (click)="trackWhatsApp('floating_button')"
      class="fixed right-4 bottom-4 z-40 w-14 h-14 rounded-full bg-[#25d366] text-[#0b2a16] border-[3px] border-[#1b0f3a] shadow-[4px_4px_0_#1b0f3a] grid place-items-center transition-transform hover:scale-105"
    >
      <svg viewBox="0 0 24 24" class="w-7 h-7 fill-current" aria-hidden="true">
        <path
          d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.1 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.2-.2-.5-.3z"
        />
      </svg>
    </a>

    <footer class="py-10 pb-14 text-center">
      <div
        class="mx-auto max-w-[1180px] px-[22px] flex flex-col sm:flex-row items-center justify-between gap-4 font-bold text-sm"
      >
        <div class="flex items-center gap-3">
          <span
            class="relative w-[44px] h-[32px] overflow-hidden rounded-lg bg-[#fcfaf7] border-2 border-[var(--ink)]/15 shrink-0 block"
          >
            <img
              src="/assets/aistudio/Itsdesignsocial_Creative_Studio_Logo_1a4893d2.png"
              alt="itsdesignsocial"
              width="1672"
              height="941"
              loading="lazy"
              referrerpolicy="no-referrer"
              class="absolute w-[138px] max-w-none h-auto -left-[49px] -top-[12px] pointer-events-none"
            />
          </span>
          <span>© 2026 itsdesignsocial · Prop. Samruddhi Kulkarni</span>
        </div>
        <div class="flex flex-wrap items-center justify-center gap-5">
          <a href="#clients" class="no-underline hover:text-[var(--pink)]">Clients</a>
          <a href="#work" class="no-underline hover:text-[var(--pink)]">Work</a>
          <a href="#services" class="no-underline hover:text-[var(--pink)]">Services</a>
          <a href="#ui-ux" class="no-underline hover:text-[var(--pink)]">UI/UX</a>
          <button
            type="button"
            (click)="toggleTheme.emit()"
            class="bg-transparent border-0 font-bold text-sm text-[var(--ink)] hover:text-[var(--pink)] cursor-pointer p-0"
          >
            {{ isDark() ? 'Light mode' : 'Dark mode' }}
          </button>
          <a href="#top" class="no-underline hover:text-[var(--pink)]">Back to top ↑</a>
        </div>
      </div>
    </footer>
  `,
})
export class ContactFooter {
  private readonly fb = inject(FormBuilder);
  private readonly analytics = inject(Analytics);

  readonly preselectedService = input<string | null>(null);
  readonly isDark = input(false);
  readonly toggleTheme = output<void>();

  readonly defaultWhatsAppUrl = WHATSAPP_DEFAULT_URL;
  readonly whatsappDisplay = WHATSAPP_DISPLAY;
  readonly submitted = signal(false);

  readonly briefForm = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    brand: ['', [Validators.required, Validators.minLength(2)]],
    contact: ['', [Validators.required, Validators.minLength(5)]],
    service: ['Website + Branding', [Validators.required]],
    notes: ['', [Validators.required, Validators.minLength(8)]],
  });

  constructor() {
    effect(() => {
      const selected = this.preselectedService();
      if (selected) {
        this.briefForm.controls.service.setValue(selected);
        this.submitted.set(false);
      }
    });
  }

  trackWhatsApp(source: 'contact_cta' | 'brief_followup' | 'floating_button'): void {
    this.analytics.trackWhatsAppClick(source);
  }

  submitBrief(): void {
    if (this.briefForm.invalid) {
      this.briefForm.markAllAsTouched();
      return;
    }
    this.submitted.set(true);
    this.analytics.trackBriefSubmit(this.briefForm.getRawValue().service);
  }

  resetForm(): void {
    this.submitted.set(false);
  }

  prefilledWhatsAppUrl(): string {
    const val = this.briefForm.getRawValue();
    const message = [
      `Hi itsdesignsocial!`,
      `Name: ${val.name}`,
      `Brand: ${val.brand}`,
      `Contact: ${val.contact}`,
      `Service: ${val.service}`,
      `Brief: ${val.notes}`,
    ].join('\n');
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  }
}
