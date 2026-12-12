import {ChangeDetectionStrategy, Component, computed, inject, signal} from '@angular/core';
import {MatIconModule} from '@angular/material/icon';
import {CLIENT_PROJECTS, ClientProject} from '../data/studio-data';
import {Analytics} from '../services/analytics';

type WorkFilter = 'All' | 'Storefronts' | 'Local Brands';

@Component({
  selector: 'app-work-section',
  imports: [MatIconModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section id="work" class="py-16 md:py-20">
      <div class="mx-auto max-w-[1180px] px-[22px]">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h2 class="text-[clamp(40px,7vw,84px)] leading-[0.95] mb-3 [text-wrap:balance]">
              Client Website Design Portfolio
            </h2>
            <p class="max-w-[560px] text-[18px] m-0">
              Live custom websites, online storefronts, and lead-generation builds created for
              beauty, fitness, jewellery, and coffee brands.
            </p>
          </div>

          <div
            class="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-full border-[3px] border-[var(--ink)] bg-[var(--card)] shadow-[4px_4px_0_var(--ink)] self-start"
            role="tablist"
            aria-label="Filter client websites"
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

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          @for (project of filteredProjects(); track project.id) {
            <a
              [href]="project.url"
              target="_blank"
              rel="noopener noreferrer"
              class="block no-underline [perspective:900px] group"
              (click)="trackProjectClick(project)"
              (mousemove)="onMouseMove($event, project.id)"
              (mouseleave)="onMouseLeave(project.id)"
            >
              <div
                class="border-[3px] border-[var(--ink)] rounded-[22px] overflow-hidden bg-[var(--card)] shadow-[8px_8px_0_var(--ink)] group-hover:shadow-[12px_12px_0_var(--pink)] transition-[transform,box-shadow] duration-150 ease-out"
                [style.transform]="cardTilts()[project.id] || ''"
              >
                <div
                  class="flex items-center gap-2 px-3.5 py-2.5 border-b-[3px] border-[var(--ink)] bg-[var(--bg)]"
                >
                  <span class="w-3 h-3 rounded-full border-2 border-[var(--ink)] bg-[#ff5f57]"></span>
                  <span class="w-3 h-3 rounded-full border-2 border-[var(--ink)] bg-[#febc2e]"></span>
                  <span class="w-3 h-3 rounded-full border-2 border-[var(--ink)] bg-[#28c840]"></span>
                  <span
                    class="flex-1 ml-2 text-[13px] font-medium bg-[var(--card)] border-2 border-[var(--ink)] rounded-full px-3 py-0.5 truncate"
                  >
                    {{ project.domain }}
                  </span>
                </div>

                <div
                  class="shot-blobs h-[260px] relative grid place-items-center overflow-hidden text-center p-6"
                  [style.background-color]="project.themeBg"
                  [style.color]="project.themeText"
                  [style.--blob-a]="project.blobA"
                  [style.--blob-b]="project.blobB"
                >
                  <div class="relative z-10">
                    <div class="font-display font-extrabold text-[clamp(34px,5vw,56px)] leading-[0.95] m-0">
                      @for (line of project.heroTitleLines; track $index) {
                        <span class="block">{{ line }}</span>
                      }
                    </div>
                    <span class="block mt-2.5 text-[15px] font-bold opacity-90">
                      {{ project.tagline }}
                    </span>
                  </div>
                </div>

                <div class="p-5 sm:p-6">
                  <div class="flex items-center justify-between gap-3">
                    <h3 class="font-display font-extrabold text-[26px] tracking-[-0.02em] m-0">
                      {{ project.name }}
                    </h3>
                    <span
                      class="inline-flex items-center gap-1 font-bold text-[var(--pink)] whitespace-nowrap shrink-0"
                    >
                      <span>Visit site</span>
                      <mat-icon class="!text-[18px] !w-[18px] !h-[18px]">north_east</mat-icon>
                    </span>
                  </div>

                  <p class="mt-2 mb-3 text-[16px]">{{ project.description }}</p>

                  <div class="flex flex-wrap items-center justify-between gap-2 pt-3 border-t-2 border-[var(--ink)]/10 text-sm">
                    <span class="font-medium text-[var(--muted)]">
                      {{ project.deliverables.join(' · ') }}
                    </span>
                    <span class="font-bold text-[var(--ink)] tabular-nums">
                      {{ project.outcome }}
                    </span>
                  </div>
                </div>
              </div>
            </a>
          }
        </div>
      </div>
    </section>
  `,
})
export class WorkSection {
  private readonly analytics = inject(Analytics);

  readonly filterTabs: WorkFilter[] = ['All', 'Storefronts', 'Local Brands'];
  readonly activeFilter = signal<WorkFilter>('All');
  readonly cardTilts = signal<Record<string, string>>({});

  readonly filteredProjects = computed<ClientProject[]>(() => {
    const filter = this.activeFilter();
    if (filter === 'All') {
      return CLIENT_PROJECTS;
    }
    return CLIENT_PROJECTS.filter((project) => project.category === filter);
  });

  setFilter(tab: WorkFilter): void {
    this.activeFilter.set(tab);
    this.analytics.trackWorkFilter(tab);
  }

  trackProjectClick(project: ClientProject): void {
    this.analytics.trackPortfolioClick(project.name, project.domain, 'grid');
  }

  onMouseMove(event: MouseEvent, projectId: string): void {
    const target = event.currentTarget as HTMLElement | null;
    if (!target) return;
    const rect = target.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    const transform = `rotateY(${(px * 9).toFixed(2)}deg) rotateX(${(-py * 9).toFixed(2)}deg)`;
    this.cardTilts.update((prev) => ({...prev, [projectId]: transform}));
  }

  onMouseLeave(projectId: string): void {
    this.cardTilts.update((prev) => ({...prev, [projectId]: ''}));
  }
}
