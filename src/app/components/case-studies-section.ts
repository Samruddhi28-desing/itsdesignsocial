import {ChangeDetectionStrategy, Component, computed, inject, output, signal} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {CASE_STUDIES, CaseStudy} from '../data/studio-data';
import {Analytics} from '../services/analytics';

type CaseFilter = 'All' | 'Mobile App' | 'Web & Design System';

@Component({
  selector: 'app-case-studies-section',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="ui-ux" class="py-16 md:py-20">
      <div class="mx-auto max-w-[1180px] px-[22px]">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <h2 class="text-[clamp(40px,7vw,84px)] leading-[0.95] mb-3 [text-wrap:balance]">
              Mobile App &amp; Web UI/UX Case Studies
            </h2>
            <p class="max-w-[580px] text-[18px] m-0">
              End-to-end UI/UX case studies covering user research, wireframes, design systems, and
              interactive prototypes. Open any card to inspect the full presentation.
            </p>
          </div>

          <div
            class="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-full border-[3px] border-[var(--ink)] bg-[var(--card)] shadow-[4px_4px_0_var(--ink)] self-start"
            role="tablist"
            aria-label="Filter UI/UX case studies"
          >
            @for (tab of filterTabs; track tab) {
              <button
                type="button"
                role="tab"
                [attr.aria-selected]="activeFilter() === tab"
                (click)="setFilter(tab)"
                class="px-4 py-1.5 rounded-full text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                [class.bg-[var(--pink)]]="activeFilter() === tab"
                [class.text-white]="activeFilter() === tab"
                [class.text-[var(--ink)]]="activeFilter() !== tab"
              >
                {{ tab }}
              </button>
            }
          </div>
        </div>

        <div
          class="inline-flex items-center gap-3 border-[3px] border-[var(--ink)] rounded-full bg-[var(--card)] py-2 pl-3.5 pr-5 font-bold shadow-[4px_4px_0_var(--ink)] mb-10"
        >
          <svg viewBox="0 0 38 57" class="w-[20px] h-[30px] shrink-0" aria-hidden="true">
            <path fill="#1abcfe" d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" />
            <path fill="#0acf83" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" />
            <path fill="#ff7262" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" />
            <path fill="#f24e1e" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" />
            <path fill="#a259ff" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" />
          </svg>
          <span>We design everything in Figma</span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          @for (item of filteredStudies(); track item.slug) {
            <button
              type="button"
              (click)="openCase.emit(item.slug)"
              class="border-[3px] border-[var(--ink)] rounded-[28px] overflow-hidden bg-[var(--card)] shadow-[8px_8px_0_var(--ink)] text-left p-0 cursor-pointer flex flex-col transition-[transform,box-shadow] duration-200 hover:-translate-y-1.5 hover:-rotate-1 hover:shadow-[12px_12px_0_var(--pink)]"
            >
              <div
                class="h-[290px] w-full grid place-items-start justify-items-center pt-5 px-5 overflow-hidden border-b-[3px] border-[var(--ink)]"
                [style.background-color]="item.backdropColor"
              >
                @if (item.slug === 'chefconnect') {
                  <div
                    class="w-full max-w-[268px] h-full border-[3px] border-[#1b0f3a] border-b-0 rounded-t-[16px] bg-[#f7f7f5] text-[#1a1a1a] p-4 flex flex-col justify-between overflow-hidden"
                  >
                    <div>
                      <div class="flex items-center justify-between gap-2 mb-1">
                        <span class="font-display font-extrabold text-[22px] leading-none text-[#1b5e3a]">
                          ChefConnect
                        </span>
                        <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#d8f3dc] text-[#1b5e3a]">
                          Figma
                        </span>
                      </div>
                      <div class="text-[11px] font-bold text-[#d97706] mb-3">
                        UI/UX Case Study · Chef Booking
                      </div>

                      <div class="rounded-xl border-2 border-[#1b0f3a] bg-white p-2.5 shadow-[3px_3px_0_#1b5e3a] space-y-1.5">
                        <div class="flex items-center justify-between text-[11px] font-bold">
                          <span class="text-[#1b5e3a]">Chef Aarav · 4.9 ★</span>
                          <span>₹1,800/hr</span>
                        </div>
                        <div class="text-[10px] text-[#4b5563]">
                          Live slots open · Sat 7:30 PM
                        </div>
                        <div class="rounded-md bg-[#1b5e3a] text-white text-center py-1 text-[10px] font-bold">
                          Book Private Chef
                        </div>
                      </div>
                    </div>

                    <div class="border-t border-[#e5e7eb] pt-2.5 flex justify-between text-[10px] font-bold text-[#4b5563]">
                      <span>Problem &amp; Solution</span>
                      <span>Personas · Flow</span>
                    </div>
                  </div>
                } @else if (item.slug === 'journeycraft') {
                  <div
                    class="w-full max-w-[268px] h-full border-[3px] border-[#1b0f3a] border-b-0 rounded-t-[16px] bg-[#dff0ff] text-[#0b1b3a] p-4 flex flex-col justify-between overflow-hidden"
                  >
                    <div>
                      <div class="flex items-center justify-between gap-2 mb-1">
                        <span class="font-display font-extrabold text-[22px] leading-none text-[#000080]">
                          Journey Craft
                        </span>
                        <span class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#03bfff] text-[#0b1b3a]">
                          Figma
                        </span>
                      </div>
                      <div class="text-[11px] font-bold text-[#1d4ed8] mb-3">
                        UI Case Study · Travel Booking
                      </div>

                      <div class="rounded-xl border-2 border-[#0b1b3a] bg-white p-2.5 shadow-[3px_3px_0_#000080] space-y-1.5">
                        <div class="flex items-center justify-between text-[11px] font-bold">
                          <span class="text-[#000080]">Mumbai → Pune</span>
                          <span>₹780</span>
                        </div>
                        <div class="grid grid-cols-4 gap-1 text-center text-[9px] font-bold">
                          <span class="p-0.5 rounded bg-[#e5e7eb]">1A</span>
                          <span class="p-0.5 rounded bg-[#1fff5b] border border-[#0b1b3a]">1B</span>
                          <span class="p-0.5 rounded bg-[#e0efff]">1C</span>
                          <span class="p-0.5 rounded bg-[#e0efff]">1D</span>
                        </div>
                        <div class="rounded-md bg-[#000080] text-white text-center py-1 text-[10px] font-bold">
                          Live Seat Selection
                        </div>
                      </div>
                    </div>

                    <div class="border-t border-[#bfdbfe] pt-2.5 flex justify-between text-[10px] font-bold text-[#1e3a8a]">
                      <span>Style Guide · Grid</span>
                      <span>Hi-Fi Screens</span>
                    </div>
                  </div>
                } @else if (!failedImages()[item.slug]) {
                  <img
                    [src]="item.previewImage"
                    [alt]="item.title + ' case study preview'"
                    loading="lazy"
                    referrerpolicy="no-referrer"
                    (error)="markImageFailed(item.slug)"
                    class="w-full max-w-[260px] block border-[3px] border-[var(--ink)] border-b-0 rounded-t-[16px] bg-white object-cover"
                  />
                } @else {
                  <div
                    class="w-full max-w-[260px] h-full border-[3px] border-[var(--ink)] border-b-0 rounded-t-[16px] bg-white/80 p-6 flex flex-col justify-center items-center text-center text-[#1b0f3a]"
                  >
                    <mat-icon class="!text-[40px] !w-10 !h-10 mb-2">design_services</mat-icon>
                    <span class="font-display font-extrabold text-xl">{{ item.title }}</span>
                  </div>
                }
              </div>

              <div class="p-5 sm:p-6 flex-1 flex flex-col justify-between w-full">
                <div>
                  <div class="text-xs font-medium text-[var(--muted)] mb-1.5">
                    {{ item.category }} · {{ item.tools }}
                  </div>
                  <h3 class="text-[28px] leading-[1.05] mb-2">{{ item.title }}</h3>
                  <p class="m-0 mb-4 text-[16px]">{{ item.summary }}</p>
                </div>

                <span class="inline-flex items-center gap-1 font-bold text-[var(--pink)]">
                  <span>{{ item.actionLabel }}</span>
                  <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">north_east</mat-icon>
                </span>
              </div>
            </button>
          }
        </div>

        <div class="flex flex-wrap items-center gap-3.5 mt-10">
          <span class="font-bold mr-1">Try the clickable Figma prototypes:</span>
          @for (proto of prototypeStudies; track proto.slug) {
            <a
              [href]="proto.prototypeUrl"
              target="_blank"
              rel="noopener noreferrer"
              (click)="trackPrototype(proto.title)"
              class="studio-btn studio-btn-alt !py-2 !px-4 !text-[15px] !shadow-[3px_3px_0_var(--ink)]"
            >
              <svg viewBox="0 0 38 57" class="w-4 h-6 shrink-0" aria-hidden="true">
                <path fill="#1abcfe" d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" />
                <path fill="#0acf83" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" />
                <path fill="#ff7262" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" />
                <path fill="#f24e1e" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" />
                <path fill="#a259ff" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" />
              </svg>
              <span>{{ proto.title }} prototype</span>
              <mat-icon class="!text-[16px] !w-4 !h-4">open_in_new</mat-icon>
            </a>
          }
        </div>
      </div>
    </section>
  `,
})
export class CaseStudiesSection {
  private readonly analytics = inject(Analytics);

  readonly openCase = output<string>();

  readonly filterTabs: CaseFilter[] = ['All', 'Mobile App', 'Web & Design System'];
  readonly activeFilter = signal<CaseFilter>('All');
  readonly failedImages = signal<Record<string, boolean>>({});

  readonly filteredStudies = computed<CaseStudy[]>(() => {
    const filter = this.activeFilter();
    if (filter === 'All') {
      return CASE_STUDIES;
    }
    return CASE_STUDIES.filter((study) => study.category === filter);
  });

  readonly prototypeStudies = CASE_STUDIES.filter((study) => Boolean(study.prototypeUrl));

  setFilter(tab: CaseFilter): void {
    this.activeFilter.set(tab);
    this.analytics.trackCaseFilter(tab);
  }

  trackPrototype(title: string): void {
    this.analytics.trackPrototypeClick(title, 'section');
  }

  markImageFailed(slug: string): void {
    this.failedImages.update((prev) => ({...prev, [slug]: true}));
  }
}
