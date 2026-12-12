import {ChangeDetectionStrategy, Component, output} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {SERVICE_BUNDLES, STUDIO_SERVICES} from '../data/studio-data';

@Component({
  selector: 'app-services-section',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="services" class="py-16 md:py-20">
      <div class="mx-auto max-w-[1180px] px-[22px]">
        <h2 class="text-[clamp(40px,7vw,84px)] leading-[0.95] mb-3 [text-wrap:balance]">
          Web Design, UI/UX &amp; Marketing Services
        </h2>
        <p class="max-w-[640px] text-[18px] mb-7">
          Custom website development, UI/UX design, social media management, and performance
          marketing under one roof—built to help growing brands attract customers online.
        </p>

        <!-- Services in brief -->
        <div
          class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10 border-[3px] border-[var(--ink)] rounded-[24px] bg-[var(--card)] p-5 shadow-[6px_6px_0_var(--ink)]"
        >
          <div class="md:pr-4 md:border-r-2 md:border-[var(--ink)]/15">
            <div class="text-xs font-bold text-[var(--pink)] mb-1">01 · Build in brief</div>
            <div class="font-display font-extrabold text-xl leading-tight mb-1">
              Websites &amp; apps that convert.
            </div>
            <p class="m-0 text-sm text-[var(--muted)]">
              SEO-ready business websites, storefronts &amp; WhatsApp-integrated web apps built for
              mobile speed.
            </p>
          </div>
          <div class="md:px-2 md:border-r-2 md:border-[var(--ink)]/15">
            <div class="text-xs font-bold text-[var(--pink)] mb-1">02 · Design in brief</div>
            <div class="font-display font-extrabold text-xl leading-tight mb-1">
              UI/UX screens users trust.
            </div>
            <p class="m-0 text-sm text-[var(--muted)]">
              Wireframes, interactive Figma prototypes, UX audits &amp; brand design systems built
              from scratch.
            </p>
          </div>
          <div class="md:pl-2">
            <div class="text-xs font-bold text-[var(--pink)] mb-1">03 · Grow in brief</div>
            <div class="font-display font-extrabold text-xl leading-tight mb-1">
              Social &amp; paid ads that scale.
            </div>
            <p class="m-0 text-sm text-[var(--muted)]">
              Meta Ads, Google Search Ads, local SEO &amp; monthly social content that bring qualified
              enquiries.
            </p>
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          @for (service of services; track service.id) {
            <article
              class="border-[3px] border-[var(--ink)] rounded-[28px] p-7 shadow-[8px_8px_0_var(--ink)] flex flex-col justify-between"
              [class]="service.bgClass + ' ' + service.textClass"
            >
              <div>
                <div class="mb-2">
                  <span class="font-display font-extrabold text-xl opacity-80 tabular-nums">
                    {{ service.index }}
                  </span>
                </div>
                <h3 class="text-[32px] leading-[1.02] mb-2.5">{{ service.title }}</h3>
                <p class="mb-5 text-[16px]">{{ service.summary }}</p>
              </div>

              <ul class="m-0 p-0 list-none grid gap-2">
                @for (item of service.items; track item) {
                  <li
                    class="border-2 border-[#1b0f3a] rounded-[14px] px-3.5 py-2 bg-white/75 text-[#1b0f3a] font-medium text-[15px]"
                  >
                    {{ item }}
                  </li>
                }
              </ul>
            </article>
          }
        </div>

        <div class="mt-12">
          <div class="flex flex-wrap items-center justify-between gap-4 mb-5">
            <h3 class="text-[28px] sm:text-[32px] m-0">Popular Studio Service Packages</h3>
            <span class="text-sm font-medium text-[var(--muted)]">
              Select a package to pre-fill your project enquiry brief
            </span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            @for (bundle of bundles; track bundle.id) {
              <div
                class="border-[3px] border-[var(--ink)] rounded-[24px] p-6 bg-[var(--card)] shadow-[6px_6px_0_var(--ink)] flex flex-col justify-between gap-5"
              >
                <div>
                  <div class="mb-1">
                    <span class="font-display font-extrabold text-lg text-[var(--pink)] tabular-nums">
                      {{ bundle.index }}
                    </span>
                  </div>

                  <h4 class="font-display font-extrabold text-2xl sm:text-[26px] m-0 mb-1.5">
                    {{ bundle.name }}
                  </h4>
                  <p class="text-sm font-bold text-[var(--ink)] mb-3">{{ bundle.objective }}</p>

                  <ul class="m-0 pl-4 space-y-1.5 text-sm mb-4">
                    @for (point of bundle.highlights; track point) {
                      <li>{{ point }}</li>
                    }
                  </ul>

                  <p class="m-0 pt-3 border-t-2 border-[var(--ink)]/10 text-xs font-medium text-[var(--muted)]">
                    {{ bundle.note }}
                  </p>
                </div>

                <button
                  type="button"
                  (click)="onSelectBundle(bundle.serviceId)"
                  class="studio-btn studio-btn-alt !w-full !text-sm !py-2.5"
                >
                  <span>Choose {{ bundle.name }}</span>
                  <mat-icon class="!text-[17px] !w-[17px] !h-[17px]">arrow_forward</mat-icon>
                </button>
              </div>
            }
          </div>
        </div>
      </div>
    </section>
  `,
})
export class ServicesSection {
  readonly selectPackage = output<string>();

  readonly services = STUDIO_SERVICES;
  readonly bundles = SERVICE_BUNDLES;

  onSelectBundle(serviceName: string): void {
    this.selectPackage.emit(serviceName);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({behavior: 'smooth'});
    }
  }
}
