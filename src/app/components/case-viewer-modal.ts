import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  output,
  signal,
} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {CASE_STUDIES, CaseStudy} from '../data/studio-data';
import {Analytics} from '../services/analytics';
import {ChefConnectDeck, JourneyCraftDeck} from './case-study-decks';

@Component({
  selector: 'app-case-viewer-modal',
  imports: [MatIconModule, ChefConnectDeck, JourneyCraftDeck],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(window:keydown)': 'onKeydown($event)',
  },
  template: `
    @if (activeStudy(); as study) {
      <div
        class="fixed inset-0 z-50 bg-[#150b2e]/90 flex flex-col"
        role="dialog"
        aria-modal="true"
        [attr.aria-label]="study.title + ' case study viewer'"
      >
        <div
          class="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 bg-[var(--bg)] border-b-[3px] border-[var(--ink)]"
        >
          <div class="flex items-center gap-3 min-w-0">
            <span class="font-display font-extrabold text-xl sm:text-2xl truncate">
              {{ study.title }} case study
            </span>
            <span class="hidden sm:inline text-xs font-medium text-[var(--muted)] whitespace-nowrap">
              {{ study.role }} · {{ study.tools }}
            </span>
          </div>

          <div class="flex flex-wrap items-center gap-2">
            <button
              type="button"
              (click)="navigate.emit(-1)"
              aria-label="Previous case study"
              class="studio-btn studio-btn-card !py-1.5 !px-3 !text-sm !shadow-[3px_3px_0_var(--ink)]"
            >
              <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">chevron_left</mat-icon>
              <span class="hidden sm:inline">Prev</span>
            </button>

            <button
              type="button"
              (click)="navigate.emit(1)"
              aria-label="Next case study"
              class="studio-btn studio-btn-card !py-1.5 !px-3 !text-sm !shadow-[3px_3px_0_var(--ink)]"
            >
              <span class="hidden sm:inline">Next</span>
              <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">chevron_right</mat-icon>
            </button>

            @if (hasCrispDeck()) {
              <button
                type="button"
                (click)="toggleViewMode()"
                class="studio-btn studio-btn-card !py-1.5 !px-3 !text-sm !shadow-[3px_3px_0_var(--ink)]"
              >
                <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">
                  {{ showOriginalImage() ? 'auto_awesome' : 'image' }}
                </mat-icon>
                <span class="hidden md:inline">
                  {{ showOriginalImage() ? 'Crisp Presentation' : 'Original Board' }}
                </span>
              </button>
            }

            <button
              type="button"
              (click)="toggleZoom()"
              class="studio-btn studio-btn-card !py-1.5 !px-3 !text-sm !shadow-[3px_3px_0_var(--ink)]"
            >
              <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">
                {{ zoomed() ? 'zoom_out' : 'zoom_in' }}
              </mat-icon>
              <span class="hidden md:inline">{{ zoomed() ? 'Fit' : 'Zoom' }}</span>
            </button>

            @if (study.prototypeUrl) {
              <a
                [href]="study.prototypeUrl"
                target="_blank"
                rel="noopener noreferrer"
                (click)="trackPrototype(study.title)"
                class="studio-btn studio-btn-alt !py-1.5 !px-3.5 !text-sm !shadow-[3px_3px_0_var(--ink)]"
              >
                <span>Open prototype</span>
                <mat-icon class="!text-[16px] !w-4 !h-4">open_in_new</mat-icon>
              </a>
            }

            <button
              type="button"
              (click)="copyShareLink()"
              class="studio-btn studio-btn-alt !py-1.5 !px-3.5 !text-sm !shadow-[3px_3px_0_var(--ink)]"
            >
              <mat-icon class="!text-[16px] !w-4 !h-4">
                {{ copied() ? 'check' : 'link' }}
              </mat-icon>
              <span>{{ copied() ? 'Copied!' : 'Copy link' }}</span>
            </button>

            <button
              type="button"
              (click)="closeViewer.emit()"
              aria-label="Close case study viewer"
              class="studio-btn !py-1.5 !px-3.5 !text-sm !shadow-[3px_3px_0_var(--ink)]"
            >
              <span>Close</span>
              <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">close</mat-icon>
            </button>
          </div>
        </div>

        <div class="flex-1 overflow-auto p-4 sm:p-6 flex justify-center items-start">
          @if (study.slug === 'chefconnect' && !showOriginalImage()) {
            <app-chefconnect-deck [zoomed]="zoomed()" class="w-full flex justify-center" />
          } @else if (study.slug === 'journeycraft' && !showOriginalImage()) {
            <app-journeycraft-deck [zoomed]="zoomed()" class="w-full flex justify-center" />
          } @else if (!imageError()) {
            <img
              [src]="study.fullImage"
              [alt]="study.title + ' full UI/UX case study'"
              referrerpolicy="no-referrer"
              (error)="imageError.set(true)"
              class="h-auto bg-white border-[3px] border-[var(--ink)] rounded-[18px] transition-[max-width] duration-200 w-full"
              [class.max-w-[684px]]="study.slug === 'chefconnect' && !zoomed()"
              [class.max-w-[768px]]="study.slug === 'journeycraft' && !zoomed()"
              [class.max-w-[900px]]="study.slug !== 'chefconnect' && study.slug !== 'journeycraft' && !zoomed()"
              [class.max-w-[1340px]]="zoomed()"
            />
          } @else {
            <div
              class="max-w-lg w-full border-[3px] border-[var(--ink)] rounded-[24px] bg-[var(--card)] p-8 text-center shadow-[8px_8px_0_var(--ink)]"
            >
              <mat-icon class="!text-[48px] !w-12 !h-12 text-[var(--pink)] mb-3">image_not_supported</mat-icon>
              <h3 class="text-2xl mb-2">{{ study.title }}</h3>
              <p class="mb-4">{{ study.summary }}</p>
              @if (study.prototypeUrl) {
                <a
                  [href]="study.prototypeUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="studio-btn"
                >
                  Open Figma Prototype
                </a>
              }
            </div>
          }
        </div>
      </div>
    }
  `,
})
export class CaseViewerModal {
  private readonly analytics = inject(Analytics);

  readonly activeSlug = input<string | null>(null);
  readonly closeViewer = output<void>();
  readonly navigate = output<1 | -1>();

  readonly zoomed = linkedSignal(() => {
    this.activeSlug();
    return false;
  });
  readonly copied = signal(false);
  readonly imageError = linkedSignal(() => {
    this.activeSlug();
    return false;
  });
  readonly showOriginalImage = linkedSignal(() => {
    this.activeSlug();
    return false;
  });

  readonly activeStudy = computed<CaseStudy | null>(() => {
    const slug = this.activeSlug();
    if (!slug) return null;
    return CASE_STUDIES.find((study) => study.slug === slug) ?? null;
  });

  readonly hasCrispDeck = computed<boolean>(() => {
    const slug = this.activeSlug();
    return slug === 'chefconnect' || slug === 'journeycraft';
  });

  onKeydown(event: KeyboardEvent): void {
    if (!this.activeSlug()) return;
    if (event.key === 'Escape') {
      this.closeViewer.emit();
    } else if (event.key === 'ArrowRight') {
      this.navigate.emit(1);
    } else if (event.key === 'ArrowLeft') {
      this.navigate.emit(-1);
    }
  }

  toggleZoom(): void {
    this.zoomed.update((val) => !val);
  }

  toggleViewMode(): void {
    this.showOriginalImage.update((val) => !val);
  }

  trackPrototype(title: string): void {
    this.analytics.trackPrototypeClick(title, 'modal');
  }

  async copyShareLink(): Promise<void> {
    if (typeof window === 'undefined') return;
    try {
      await navigator.clipboard.writeText(window.location.href);
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 1800);
    } catch {
      this.copied.set(false);
    }
  }
}
