import {ChangeDetectionStrategy, Component, inject, signal} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {CLIENT_REVIEWS, PROCESS_STEPS, STUDIO_FAQS} from '../data/studio-data';
import {Analytics} from '../services/analytics';

@Component({
  selector: 'app-about-process-reviews',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="about" class="py-16 md:py-20">
      <div class="mx-auto max-w-[1180px] px-[22px]">
        <div class="grid grid-cols-1 md:grid-cols-[1fr_1.2fr] gap-10 md:gap-12 items-center">
          <div class="max-w-[420px] w-full mx-auto md:mx-0 space-y-4">
            <div
              class="border-[3px] border-[var(--ink)] rounded-[24px] bg-[#fcfaf7] p-3 shadow-[6px_6px_0_var(--ink)] overflow-hidden"
            >
              <img
                src="/assets/aistudio/Itsdesignsocial_Creative_Studio_Logo_1a4893d2.png"
                alt="itsdesignsocial — Web Design, UI/UX and Digital Marketing Studio Logo"
                width="1672"
                height="941"
                loading="lazy"
                referrerpolicy="no-referrer"
                class="w-full h-auto block rounded-xl object-contain"
              />
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div
                class="border-[3px] border-[var(--ink)] rounded-[22px] shadow-[5px_5px_0_var(--ink)] py-5 grid place-items-center font-display font-extrabold text-[22px] sm:text-[24px] text-center p-2.5 bg-[var(--pink)] text-white -rotate-2"
              >
                Websites
              </div>
              <div
                class="border-[3px] border-[var(--ink)] rounded-[22px] shadow-[5px_5px_0_var(--ink)] py-5 grid place-items-center font-display font-extrabold text-[22px] sm:text-[24px] text-center p-2.5 bg-[var(--sky)] text-[#1b0f3a] rotate-2"
              >
                UI/UX
              </div>
              <div
                class="border-[3px] border-[var(--ink)] rounded-[22px] shadow-[5px_5px_0_var(--ink)] py-5 grid place-items-center font-display font-extrabold text-[22px] sm:text-[24px] text-center p-2.5 bg-[var(--but)] text-[#1b0f3a] rotate-2"
              >
                Marketing
              </div>
              <div
                class="border-[3px] border-[var(--ink)] rounded-[22px] shadow-[5px_5px_0_var(--ink)] py-5 grid place-items-center font-display font-extrabold text-[22px] sm:text-[24px] text-center p-2.5 bg-[var(--org)] text-[#1b0f3a] -rotate-2"
              >
                Software
              </div>
            </div>
          </div>

          <div class="max-w-[580px]">
            <div class="text-xs font-bold text-[var(--pink)] mb-2">
              Design · Create · Grow · Prop. Samruddhi Kulkarni
            </div>
            <h2 class="text-[clamp(40px,7vw,84px)] leading-[0.95] mb-4 [text-wrap:balance]">
              About Our Web Design &amp; Marketing Studio
            </h2>
            <p class="font-display font-bold text-[21px] sm:text-[23px] leading-snug mb-4 text-[var(--ink)]">
              Small studio, big visuals—big-brand polish without the big-agency drama.
            </p>
            <p class="mb-4">
              Led by proprietor <strong>Samruddhi Kulkarni</strong>, itsdesignsocial helps local and
              growing businesses turn visitors into paying customers through custom website design,
              UI/UX engineering, and performance marketing.
            </p>
            <p class="mb-6">
              From beauty e-commerce storefronts and fitness clubs to fine jewellery catalogues and
              specialty coffee brands, we build fast, mobile-first digital experiences tailored to
              each business.
            </p>

            <div class="flex flex-wrap gap-4">
              <div
                class="border-[3px] border-[var(--ink)] rounded-[20px] px-5 py-3 bg-[var(--card)] shadow-[4px_4px_0_var(--ink)]"
              >
                <b class="block font-display font-extrabold text-[34px] leading-none tabular-nums">4</b>
                <span class="text-sm font-medium">live client sites</span>
              </div>
              <div
                class="border-[3px] border-[var(--ink)] rounded-[20px] px-5 py-3 bg-[var(--card)] shadow-[4px_4px_0_var(--ink)]"
              >
                <b class="block font-display font-extrabold text-[34px] leading-none tabular-nums">100%</b>
                <span class="text-sm font-medium">mobile friendly</span>
              </div>
              <div
                class="border-[3px] border-[var(--ink)] rounded-[20px] px-5 py-3 bg-[var(--card)] shadow-[4px_4px_0_var(--ink)]"
              >
                <b class="block font-display font-extrabold text-[34px] leading-none">∞</b>
                <span class="text-sm font-medium">chai-fuelled ideas</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="process" class="py-16 md:py-20">
      <div class="mx-auto max-w-[1180px] px-[22px]">
        <h2 class="text-[clamp(40px,7vw,84px)] leading-[0.95] mb-3 [text-wrap:balance]">
          Our Website &amp; App Design Process
        </h2>
        <p class="max-w-[580px] text-[18px] mb-10">
          Four transparent steps from initial discovery to mobile-tested launch and growth.
        </p>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          @for (step of steps; track step.number) {
            <div
              class="border-[3px] border-[var(--ink)] rounded-[24px] p-6 bg-[var(--card)] shadow-[5px_5px_0_var(--ink)]"
            >
              <b
                class="inline-grid place-items-center w-10 h-10 rounded-full bg-[var(--org)] text-[#1b0f3a] border-[3px] border-[var(--ink)] font-display font-extrabold text-[20px] mb-3 tabular-nums"
              >
                {{ step.number }}
              </b>
              <h3 class="text-[26px] leading-tight mb-1.5">{{ step.title }}</h3>
              <p class="m-0 text-[15px]">{{ step.description }}</p>
            </div>
          }
        </div>
      </div>
    </section>

    <section id="reviews" class="py-16 md:py-20">
      <div class="mx-auto max-w-[1180px] px-[22px]">
        <h2 class="text-[clamp(40px,7vw,84px)] leading-[0.95] mb-3 [text-wrap:balance]">
          Client Website Results &amp; Reviews
        </h2>
        <p class="max-w-[580px] text-[18px] mb-10">
          Verified outcomes from local businesses across beauty, fitness, and jewellery.
        </p>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          @for (review of reviews; track review.id; let idx = $index) {
            <article
              class="border-[3px] border-[var(--ink)] rounded-[24px] p-6 bg-[var(--card)] shadow-[6px_6px_0_var(--ink)] flex flex-col justify-between gap-5"
              [class.-rotate-1]="idx === 0"
              [class.rotate-1]="idx === 1"
            >
              <div>
                <div class="text-xs font-bold text-[var(--pink)] mb-3">
                  {{ review.brand }} · {{ review.outcome }}
                </div>
                <blockquote class="m-0 text-[17px] leading-[1.48] font-medium">
                  “{{ review.quote }}”
                </blockquote>
              </div>

              <div class="pt-3 border-t-2 border-[var(--ink)]/10">
                <div class="font-bold text-[15px]">{{ review.brand }}</div>
              </div>
            </article>
          }
        </div>
      </div>
    </section>

    <section id="faq" class="py-16 md:py-20">
      <div class="mx-auto max-w-[1180px] px-[22px]">
        <div class="grid grid-cols-1 lg:grid-cols-[0.9fr_1.3fr] gap-10 items-start">
          <div>
            <h2 class="text-[clamp(36px,6vw,68px)] leading-[0.95] mb-3 [text-wrap:balance]">
              Website, UI/UX &amp; Marketing FAQs
            </h2>
            <p class="text-[18px] m-0">
              Common questions business owners ask before starting a web design, app, or marketing
              project.
            </p>
          </div>

          <div class="grid gap-4">
            @for (item of faqs; track item.id) {
              <div
                class="border-[3px] border-[var(--ink)] rounded-[20px] bg-[var(--card)] shadow-[5px_5px_0_var(--ink)] overflow-hidden"
              >
                <button
                  type="button"
                  (click)="toggleFaq(item.id)"
                  [attr.aria-expanded]="openFaqId() === item.id"
                  class="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-display font-extrabold text-[19px] sm:text-[21px] cursor-pointer bg-transparent border-0 text-[var(--ink)]"
                >
                  <span>{{ item.question }}</span>
                  <mat-icon class="shrink-0 transition-transform duration-200" [class.rotate-180]="openFaqId() === item.id">
                    expand_more
                  </mat-icon>
                </button>
                @if (openFaqId() === item.id) {
                  <div class="px-5 pb-5 pt-1 text-[16px] text-[var(--muted)] border-t-2 border-[var(--ink)]/10">
                    {{ item.answer }}
                  </div>
                }
              </div>
            }
          </div>
        </div>
      </div>
    </section>
  `,
})
export class AboutProcessReviews {
  private readonly analytics = inject(Analytics);

  readonly steps = PROCESS_STEPS;
  readonly reviews = CLIENT_REVIEWS;
  readonly faqs = STUDIO_FAQS;

  readonly openFaqId = signal<string | null>('process');

  toggleFaq(id: string): void {
    const next = this.openFaqId() === id ? null : id;
    this.openFaqId.set(next);
    if (next) {
      const faq = this.faqs.find((item) => item.id === id);
      if (faq) {
        this.analytics.trackFaqToggle(faq.id, faq.question);
      }
    }
  }
}
