import {ChangeDetectionStrategy, Component, inject, input, output} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {PopupMessage, WHATSAPP_DEFAULT_URL} from '../data/studio-data';
import {Analytics} from '../services/analytics';

@Component({
  selector: 'app-studio-popup',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(window:keydown.escape)': 'onEscape()',
  },
  template: `
    @if (popup(); as item) {
      <aside
        role="dialog"
        aria-live="polite"
        [attr.aria-label]="item.headline"
        class="fixed bottom-20 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-auto sm:w-[348px] z-40 border-[3px] border-[var(--ink)] rounded-[22px] bg-[var(--card)] text-[var(--ink)] shadow-[7px_7px_0_var(--ink)] overflow-hidden transition-transform duration-200"
      >
        <div class="h-2 w-full border-b-[3px] border-[var(--ink)]" [class]="item.accentBg"></div>

        <div class="p-4">
          <div class="flex items-start justify-between gap-2 mb-1">
            <span class="text-[11px] font-bold text-[var(--pink)]">
              itsdesignsocial · {{ item.momentLabel }}
            </span>

            <button
              type="button"
              (click)="dismiss.emit()"
              aria-label="Dismiss popup"
              class="w-7 h-7 -mt-1 -mr-1 rounded-full border-2 border-[var(--ink)] bg-[var(--bg)] text-[var(--ink)] inline-flex items-center justify-center cursor-pointer hover:bg-[var(--but)] hover:text-[#1b0f3a] transition-colors shrink-0"
            >
              <mat-icon class="!text-[16px] !w-4 !h-4">close</mat-icon>
            </button>
          </div>

          <h3 class="font-display font-extrabold text-[19px] leading-snug m-0 mb-1.5">
            {{ item.headline }}
          </h3>

          <p class="text-[13px] leading-snug text-[var(--muted)] m-0 mb-3.5">
            {{ item.body }}
          </p>

          @if (item.actionType === 'whatsapp') {
            <a
              [href]="whatsAppUrl"
              target="_blank"
              rel="noopener noreferrer"
              (click)="onWhatsAppClick(item)"
              class="studio-btn !py-2 !px-4 !text-xs !shadow-[3px_3px_0_var(--ink)]"
            >
              <span>{{ item.buttonLabel }}</span>
              <mat-icon class="!text-[15px] !w-[15px] !h-[15px]">open_in_new</mat-icon>
            </a>
          } @else {
            <button
              type="button"
              (click)="action.emit(item)"
              class="studio-btn studio-btn-alt !py-2 !px-4 !text-xs !shadow-[3px_3px_0_var(--ink)]"
            >
              <span>{{ item.buttonLabel }}</span>
              <mat-icon class="!text-[15px] !w-[15px] !h-[15px]">arrow_forward</mat-icon>
            </button>
          }
        </div>
      </aside>
    }
  `,
})
export class StudioPopup {
  private readonly analytics = inject(Analytics);

  readonly popup = input<PopupMessage | null>(null);
  readonly dismiss = output<void>();
  readonly action = output<PopupMessage>();

  readonly whatsAppUrl = WHATSAPP_DEFAULT_URL;

  onWhatsAppClick(item: PopupMessage): void {
    this.analytics.trackWhatsAppClick('popup');
    this.analytics.trackPopupInteraction(item.id, item.moment, 'clicked');
    this.dismiss.emit();
  }

  onEscape(): void {
    if (this.popup()) {
      this.dismiss.emit();
    }
  }
}
