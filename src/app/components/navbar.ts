import {ChangeDetectionStrategy, Component, signal} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';

@Component({
  selector: 'app-navbar',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <nav
      aria-label="Primary"
      class="sticky top-2.5 z-40 mx-auto max-w-[1180px] px-4 sm:px-[22px] pt-2"
    >
      <div
        class="flex items-center justify-between gap-4 md:gap-8 rounded-full border-[3px] border-[var(--ink)] bg-[var(--card)] py-2 pl-5 pr-2.5 shadow-[4px_4px_0_var(--ink)]"
      >
        <a
          href="#top"
          aria-label="itsdesignsocial home"
          class="inline-flex items-center gap-2.5 no-underline whitespace-nowrap shrink-0 rounded-full focus-visible:outline-offset-4 group"
        >
          <span
            class="relative w-[50px] h-[36px] overflow-hidden rounded-xl bg-[#fcfaf7] border-2 border-[var(--ink)]/15 shrink-0 block"
          >
            <img
              src="/assets/aistudio/Itsdesignsocial_Creative_Studio_Logo_1a4893d2.png"
              alt=""
              width="1672"
              height="941"
              referrerpolicy="no-referrer"
              class="absolute w-[156px] max-w-none h-auto -left-[55px] -top-[14px] pointer-events-none"
            />
          </span>
          <span class="font-display text-lg sm:text-xl font-extrabold tracking-tight leading-none">
            <span class="text-[var(--ink)]">itsdesign</span
            ><span class="bg-gradient-to-r from-[#ff8a3d] to-[#ff3d97] bg-clip-text text-transparent">social</span>
          </span>
        </a>

        <div class="hidden md:flex items-center gap-6">
          <a
            href="#clients"
            class="text-[15px] font-bold text-[var(--ink)] no-underline hover:text-[var(--pink)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Clients
          </a>
          <a
            href="#work"
            class="text-[15px] font-bold text-[var(--ink)] no-underline hover:text-[var(--pink)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Customer sites
          </a>
          <a
            href="#services"
            class="text-[15px] font-bold text-[var(--ink)] no-underline hover:text-[var(--pink)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            Services
          </a>
          <a
            href="#ui-ux"
            class="text-[15px] font-bold text-[var(--ink)] no-underline hover:text-[var(--pink)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            UI/UX
          </a>
          <a
            href="#about"
            class="text-[15px] font-bold text-[var(--ink)] no-underline hover:text-[var(--pink)] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            About
          </a>
        </div>

        <div class="flex items-center gap-2 shrink-0">
          <button
            type="button"
            (click)="toggleMobileMenu()"
            [attr.aria-expanded]="mobileMenuOpen()"
            aria-label="Toggle navigation menu"
            class="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border-2 border-[var(--ink)] bg-[var(--bg)] text-[var(--ink)] cursor-pointer"
          >
            <mat-icon class="!text-[20px] !w-5 !h-5">{{ mobileMenuOpen() ? 'close' : 'menu' }}</mat-icon>
          </button>

          <a
            href="#contact"
            class="studio-btn studio-btn-alt !py-1.5 !px-[18px] !text-[15px] !shadow-[3px_3px_0_var(--ink)]"
          >
            Let’s talk
          </a>
        </div>
      </div>

      @if (mobileMenuOpen()) {
        <div
          class="md:hidden mt-2 rounded-3xl border-[3px] border-[var(--ink)] bg-[var(--card)] p-4 shadow-[6px_6px_0_var(--ink)] flex flex-col gap-2"
        >
          <a
            href="#clients"
            (click)="closeMobileMenu()"
            class="px-3 py-2.5 rounded-xl font-bold text-[var(--ink)] no-underline hover:bg-[var(--bg)]"
          >
            Clients
          </a>
          <a
            href="#work"
            (click)="closeMobileMenu()"
            class="px-3 py-2.5 rounded-xl font-bold text-[var(--ink)] no-underline hover:bg-[var(--bg)]"
          >
            Customer sites
          </a>
          <a
            href="#services"
            (click)="closeMobileMenu()"
            class="px-3 py-2.5 rounded-xl font-bold text-[var(--ink)] no-underline hover:bg-[var(--bg)]"
          >
            Services
          </a>
          <a
            href="#ui-ux"
            (click)="closeMobileMenu()"
            class="px-3 py-2.5 rounded-xl font-bold text-[var(--ink)] no-underline hover:bg-[var(--bg)]"
          >
            UI/UX case studies
          </a>
          <a
            href="#about"
            (click)="closeMobileMenu()"
            class="px-3 py-2.5 rounded-xl font-bold text-[var(--ink)] no-underline hover:bg-[var(--bg)]"
          >
            About
          </a>
          <a
            href="#reviews"
            (click)="closeMobileMenu()"
            class="px-3 py-2.5 rounded-xl font-bold text-[var(--ink)] no-underline hover:bg-[var(--bg)]"
          >
            Reviews
          </a>
        </div>
      }
    </nav>
  `,
})
export class Navbar {
  readonly mobileMenuOpen = signal(false);

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((open) => !open);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }
}
