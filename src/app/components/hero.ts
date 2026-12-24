import {ChangeDetectionStrategy, Component, inject, input, output} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {CLIENT_PROJECTS} from '../data/studio-data';
import {Analytics} from '../services/analytics';

@Component({
  selector: 'app-hero',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="relative py-12 md:py-16 lg:min-h-[76vh] flex items-center" id="top">
      <div class="mx-auto max-w-[1180px] w-full px-[22px]">
        <div class="grid grid-cols-1 lg:grid-cols-[1.22fr_1fr] gap-10 lg:gap-6 items-center">
          <div class="order-2 lg:order-1">
            <div
              class="font-display font-extrabold leading-[0.94] tracking-[-0.03em] text-[clamp(52px,11vw,148px)] select-none"
              aria-hidden="true"
            >
              @for (word of heroWords; track word.text) {
                <span class="block" [class.hero-outline]="word.outlined">
                  @for (ch of word.chars; track $index) {
                    <span
                      class="inline-block transition-transform duration-200 ease-[cubic-bezier(0.3,1.8,0.5,1)] hover:-translate-y-3 hover:-rotate-6 hover:text-[var(--pink)]"
                      >{{ ch }}</span
                    >
                  }
                </span>
              }
            </div>

            <h1 class="font-display font-extrabold text-[22px] sm:text-[26px] leading-snug mt-6 mb-3 text-[var(--ink)] [text-wrap:balance]">
              Custom Web Design, UI/UX &amp; Digital Marketing Studio for Growing Brands
            </h1>

            <p class="max-w-[540px] text-[17px] sm:text-[18px] mt-0 mb-7 text-[var(--muted)]">
              We design and build fast, mobile-first business websites, online stores, web apps, and
              social media campaigns that turn visitors into real customer enquiries.
            </p>

            <div class="flex flex-wrap items-center gap-3.5">
              <a class="studio-btn" href="#work">
                <span>Explore client websites</span>
                <mat-icon class="!text-[19px] !w-[19px] !h-[19px]">arrow_downward</mat-icon>
              </a>
              <a class="studio-btn studio-btn-alt" href="#contact">
                <span>Start your project</span>
                <mat-icon class="!text-[19px] !w-[19px] !h-[19px]">bolt</mat-icon>
              </a>
              <button
                type="button"
                (click)="toggleTheme.emit()"
                [attr.aria-label]="isDark() ? 'Switch to light theme' : 'Switch to dark theme'"
                class="studio-btn studio-btn-card !px-4 !py-2.5 !text-sm"
              >
                <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">
                  {{ isDark() ? 'light_mode' : 'dark_mode' }}
                </mat-icon>
                <span>{{ isDark() ? 'Light' : 'Dark' }}</span>
              </button>
            </div>
          </div>

          <div
            class="order-1 lg:order-2 relative max-w-[330px] sm:max-w-[420px] w-full mx-auto"
            aria-label="Our featured client brands"
          >
            <div class="relative aspect-[1/1.18] w-full">
              @for (proj of projects; track proj.id; let idx = $index) {
                <a
                  [href]="proj.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  (click)="trackBrandTile(proj.name, proj.domain)"
                  class="absolute w-[45%] aspect-[1/0.66] border-[3px] border-[var(--ink)] rounded-[22px] shadow-[6px_6px_0_var(--ink)] grid place-items-center text-center font-display font-extrabold text-[clamp(14px,1.9vw,21px)] leading-[1.08] p-2.5 no-underline animate-float-sticker-pop hover:scale-105 hover:z-20 transition-transform"
                  [class.z-10]="idx === 4"
                  [style.background-color]="proj.tileBg"
                  [style.color]="proj.tileText"
                  [style.--r]="tilePositions[idx].rotate"
                  [style.--pop-delay]="tilePositions[idx].popDelay"
                  [style.left]="tilePositions[idx].left"
                  [style.right]="tilePositions[idx].right"
                  [style.top]="tilePositions[idx].top"
                >
                  {{ proj.name }}
                </a>
              }
            </div>

            <span
              class="hidden sm:inline-block absolute right-1 -top-5 font-display font-extrabold text-[17px] border-[3px] border-[var(--ink)] rounded-full px-4 py-1.5 shadow-[4px_4px_0_var(--ink)] bg-[var(--but)] text-[#1b0f3a] animate-float-sticker-pop z-10"
              style="--r: 8deg; --pop-delay: 0.45s"
            >
              hello ✦
            </span>
            <span
              class="hidden sm:inline-block absolute left-[28%] -bottom-4 font-display font-extrabold text-[17px] border-[3px] border-[var(--ink)] rounded-full px-4 py-1.5 shadow-[4px_4px_0_var(--ink)] bg-[var(--sky)] text-[#1b0f3a] animate-float-sticker-pop z-10"
              style="--r: -6deg; --pop-delay: 0.52s"
            >
              5 live sites ✦
            </span>
          </div>
        </div>
      </div>
    </header>

    <div
      class="bg-[var(--ink)] text-[var(--bg)] border-y-[3px] border-[var(--ink)] overflow-hidden whitespace-nowrap -rotate-[1.5deg] my-6 -mx-2.5"
      aria-hidden="true"
    >
      <div class="inline-block py-3.5 font-display font-extrabold text-[26px] sm:text-[28px] animate-marquee">
        @for (item of marqueeTrack; track $index) {
          <span class="mx-5">{{ item }}</span>
          <span class="text-[var(--pink)]">✦</span>
        }
      </div>
    </div>
  `,
})
export class Hero {
  private readonly analytics = inject(Analytics);

  readonly isDark = input(false);
  readonly toggleTheme = output<void>();

  readonly projects = CLIENT_PROJECTS;

  trackBrandTile(name: string, domain: string): void {
    this.analytics.trackPortfolioClick(name, domain, 'hero');
  }

  readonly heroWords = [
    {text: 'its', outlined: false, chars: ['i', 't', 's']},
    {text: 'design', outlined: false, chars: ['d', 'e', 's', 'i', 'g', 'n']},
    {text: 'social', outlined: true, chars: ['s', 'o', 'c', 'i', 'a', 'l']},
  ];

  readonly tilePositions = [
    {left: '0%', right: 'auto', top: '2%', rotate: '-5deg', popDelay: '0s'},
    {left: 'auto', right: '0%', top: '4%', rotate: '4deg', popDelay: '0.1s'},
    {left: '1%', right: 'auto', top: '64%', rotate: '4deg', popDelay: '0.2s'},
    {left: 'auto', right: '1%', top: '66%', rotate: '-5deg', popDelay: '0.3s'},
    {left: '27.5%', right: 'auto', top: '34%', rotate: '-2deg', popDelay: '0.38s'},
  ];

  readonly marqueeTrack = Array.from({length: 12}).flatMap(() => [
    'Websites',
    'Branding',
    'UI/UX',
    'Social',
    'Motion',
  ]);
}
