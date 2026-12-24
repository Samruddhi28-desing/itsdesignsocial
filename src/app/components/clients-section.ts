import {ChangeDetectionStrategy, Component, inject, signal} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {Analytics} from '../services/analytics';

interface StudioClientLogo {
  id: 'millennium' | 'khoobbsurat' | 'satyam' | 'pahat' | 'dreambig';
  name: string;
  sector: string;
  domain: string;
  url: string;
  surfaceBg: string;
  surfaceText: string;
}

@Component({
  selector: 'app-clients-section',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="clients" class="py-14 md:py-16">
      <div class="mx-auto max-w-[1180px] px-[22px]">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
          <div>
            <div class="text-xs font-bold text-[var(--pink)] mb-1.5">
              Brands We Partner With
            </div>
            <h2 class="text-[clamp(36px,6vw,72px)] leading-[0.95] m-0 [text-wrap:balance]">
              Our Clients
            </h2>
          </div>
          <p class="max-w-[460px] text-[17px] text-[var(--muted)] m-0">
            Fitness clubs, designer boutiques, fine jewellery houses, and specialty coffee roasters
            powered by custom design and web engineering.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          @for (client of clients; track client.id) {
            <a
              [href]="client.url"
              target="_blank"
              rel="noopener noreferrer"
              [attr.aria-label]="'Visit ' + client.name + ' website'"
              (click)="trackClientClick(client)"
              class="group block no-underline border-[3px] border-[var(--ink)] rounded-[22px] overflow-hidden bg-[var(--card)] shadow-[6px_6px_0_var(--ink)] hover:-translate-y-1 hover:shadow-[9px_9px_0_var(--pink)] transition-[transform,box-shadow] duration-150 ease-out"
            >
              <div
                class="h-[164px] w-full grid place-items-center p-4 border-b-[3px] border-[var(--ink)]"
                [style.background-color]="client.surfaceBg"
                [style.color]="client.surfaceText"
              >
                @switch (client.id) {
                  @case ('millennium') {
                    <div
                      class="flex flex-col items-center justify-center gap-2.5 text-center transition-transform duration-150 group-hover:scale-105"
                    >
                      <span
                        class="w-11 h-11 rounded-[12px] bg-gradient-to-br from-[#f97316] to-[#c2410c] grid place-items-center text-white font-display font-extrabold text-[22px] leading-none shadow-[0_8px_22px_rgba(249,115,22,0.4)]"
                      >
                        M
                      </span>
                      <span
                        class="font-display font-extrabold text-[16px] leading-[1.14] tracking-[-0.02em] text-[#f4f4f5]"
                      >
                        Millennium Fitness Club
                      </span>
                    </div>
                  }

                  @case ('dreambig') {
                    @if (!dreamBigLogoError()) {
                      <img
                        src="/assets/aistudio/Dreambig_Fitness__1ee97ac7_1ee97ac7.PNG"
                        alt="Dream Big Fitness logo"
                        width="3516"
                        height="3384"
                        loading="lazy"
                        referrerpolicy="no-referrer"
                        (error)="dreamBigLogoError.set(true)"
                        class="w-[122px] h-auto max-h-[126px] object-contain transition-transform duration-150 group-hover:scale-105"
                      />
                    } @else {
                      <div
                        class="flex flex-col items-center justify-center gap-2 text-center"
                      >
                        <span
                          class="w-14 h-14 rounded-full bg-gradient-to-br from-[#c84b18] to-[#5e1103] grid place-items-center text-white font-display font-extrabold text-[22px] leading-none"
                        >
                          DB
                        </span>
                        <span class="px-2.5 py-0.5 bg-[#26a9bd] text-white font-bold text-xs tracking-wider uppercase">
                          Fitness
                        </span>
                      </div>
                    }
                  }

                  @case ('khoobbsurat') {
                    <div
                      class="flex flex-col items-center justify-center gap-2 text-center transition-transform duration-150 group-hover:scale-105"
                    >
                      <span
                        class="w-10 h-10 rounded-full border border-[#D4AF37] bg-gradient-to-br from-[#121212] to-[#252015] grid place-items-center shadow-inner"
                      >
                        <span class="font-serif text-[18px] font-bold text-[#E6C87D] leading-none">
                          K
                        </span>
                      </span>
                      <div class="flex flex-col items-center">
                        <span
                          class="font-serif text-[15px] font-bold uppercase tracking-[0.12em] text-[#1A1A1A] leading-tight"
                        >
                          Khoobbsurat
                        </span>
                        <span
                          class="text-[8px] font-medium uppercase tracking-[0.16em] text-[#C5A059] mt-0.5"
                        >
                          Designer Sarees n Kurtis
                        </span>
                      </div>
                    </div>
                  }

                  @case ('satyam') {
                    @if (!satyamLogoError()) {
                      <img
                        src="/assets/clients/satyam-jewellers-logo.png"
                        alt="Satyam Jewellers logo"
                        width="474"
                        height="474"
                        loading="lazy"
                        referrerpolicy="no-referrer"
                        (error)="satyamLogoError.set(true)"
                        class="w-[118px] h-[118px] object-contain rounded-full transition-transform duration-150 group-hover:scale-105"
                      />
                    } @else {
                      <div
                        class="w-[118px] h-[118px] rounded-full bg-[#223476] text-white grid place-items-center text-center p-3"
                      >
                        <span class="font-serif font-bold text-base tracking-wider">SATYAM</span>
                      </div>
                    }
                  }

                  @case ('pahat') {
                    <div
                      class="flex items-center justify-center gap-2.5 transition-transform duration-150 group-hover:scale-105"
                    >
                      <svg
                        viewBox="0 0 80 84"
                        class="w-[46px] h-[49px] shrink-0"
                        aria-hidden="true"
                      >
                        <defs>
                          <clipPath id="pahatArchClip">
                            <path d="M0 40 A40 40 0 0 1 80 40 L80 78 Q80 84 74 84 L6 84 Q0 84 0 78 Z" />
                          </clipPath>
                        </defs>
                        <g clip-path="url(#pahatArchClip)">
                          <rect x="0" y="0" width="80" height="84" fill="#17233B" />
                          <circle cx="40" cy="40" r="24" fill="#F0A81C" />
                          <rect x="0" y="64" width="80" height="20" fill="#C8442F" />
                          <path d="M26 57 H54 V66 A14 14 0 0 1 26 66 Z" fill="#EEF2F1" />
                          <path
                            d="M54 59 H58 A5 5 0 0 1 58 69 H53"
                            fill="none"
                            stroke="#EEF2F1"
                            stroke-width="3.5"
                            stroke-linecap="round"
                          />
                        </g>
                      </svg>
                      <div class="flex flex-col text-left">
                        <span
                          class="font-display font-extrabold text-[21px] leading-none tracking-[-0.02em] text-[#17233B]"
                        >
                          Pahat
                        </span>
                        <span class="text-[10px] font-bold text-[#55657A] mt-1">
                          Coffee Roasters
                        </span>
                      </div>
                    </div>
                  }
                }
              </div>

              <div class="p-3.5 flex items-center justify-between gap-2">
                <div class="min-w-0">
                  <h3 class="font-display font-extrabold text-[16px] leading-tight m-0 text-[var(--ink)] truncate">
                    {{ client.name }}
                  </h3>
                  <div class="text-[11px] font-medium text-[var(--muted)] mt-0.5 truncate">
                    {{ client.sector }} · {{ client.domain }}
                  </div>
                </div>
                <mat-icon
                  class="!text-[17px] !w-[17px] !h-[17px] text-[var(--pink)] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  north_east
                </mat-icon>
              </div>
            </a>
          }
        </div>
      </div>
    </section>
  `,
})
export class ClientsSection {
  private readonly analytics = inject(Analytics);
  readonly satyamLogoError = signal(false);
  readonly dreamBigLogoError = signal(false);

  readonly clients: StudioClientLogo[] = [
    {
      id: 'millennium',
      name: 'Millennium Fitness Club',
      sector: 'Fitness & Gym',
      domain: 'millenniumfitnessclub.co.in',
      url: 'https://www.millenniumfitnessclub.co.in',
      surfaceBg: '#0c0d10',
      surfaceText: '#f4f4f5',
    },
    {
      id: 'dreambig',
      name: 'Dream Big Fitness',
      sector: 'Gym & CrossFit',
      domain: 'dreambigfitness.in',
      url: 'https://www.dreambigfitness.in/',
      surfaceBg: '#ffffff',
      surfaceText: '#1c0f0c',
    },
    {
      id: 'khoobbsurat',
      name: 'Khoobbsurat',
      sector: 'Designer Sarees & Kurtis',
      domain: 'khoobbsurat.in',
      url: 'https://www.khoobbsurat.in',
      surfaceBg: '#FAF7F2',
      surfaceText: '#1A1A1A',
    },
    {
      id: 'satyam',
      name: 'Satyam Jewellers',
      sector: 'Fine Jewellery',
      domain: 'satyamjewelers.shop',
      url: 'https://www.satyamjewelers.shop',
      surfaceBg: '#faf7f0',
      surfaceText: '#223476',
    },
    {
      id: 'pahat',
      name: 'Pahat Coffee Roasters',
      sector: 'Specialty Coffee',
      domain: 'pahat-coffee-roasters.vercel.app',
      url: 'https://pahat-coffee-roasters.vercel.app/',
      surfaceBg: '#EEF2F1',
      surfaceText: '#17233B',
    },
  ];

  trackClientClick(client: StudioClientLogo): void {
    this.analytics.trackPortfolioClick(client.name, client.domain, 'clients');
  }
}
