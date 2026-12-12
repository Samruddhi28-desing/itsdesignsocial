import {isPlatformBrowser} from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnDestroy,
  OnInit,
  PLATFORM_ID,
  signal,
} from '@angular/core';
import {AboutProcessReviews} from './components/about-process-reviews';
import {CaseStudiesSection} from './components/case-studies-section';
import {CaseViewerModal} from './components/case-viewer-modal';
import {ClientsSection} from './components/clients-section';
import {ContactFooter} from './components/contact-footer';
import {Hero} from './components/hero';
import {Navbar} from './components/navbar';
import {ServicesSection} from './components/services-section';
import {StudioPopup} from './components/studio-popup';
import {WorkSection} from './components/work-section';
import {CASE_STUDIES, PopupMessage, PopupMoment, STUDIO_POPUPS} from './data/studio-data';
import {Analytics} from './services/analytics';

@Component({
  selector: 'app-root',
  imports: [
    Navbar,
    Hero,
    ClientsSection,
    WorkSection,
    ServicesSection,
    CaseStudiesSection,
    AboutProcessReviews,
    ContactFooter,
    CaseViewerModal,
    StudioPopup,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app.html',
  styleUrl: './app.css',
  host: {
    '(window:hashchange)': 'syncHashCaseStudy()',
  },
})
export class App implements OnInit, OnDestroy {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly analytics = inject(Analytics);

  readonly activeCaseSlug = signal<string | null>(null);
  readonly selectedService = signal<string | null>(null);
  readonly isDark = signal(false);
  readonly activePopup = signal<PopupMessage | null>(null);

  private dwellReady = false;
  private userInteracted = false;
  private lastPopupShownAt = 0;
  private readonly shownMoments = new Set<PopupMoment>();
  private readonly shownIds = new Set<string>();
  private dwellTimer: ReturnType<typeof setTimeout> | null = null;
  private sectionObserver: IntersectionObserver | null = null;
  private engagementObserver: IntersectionObserver | null = null;
  private cleanupListeners: (() => void)[] = [];

  ngOnInit(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }

    this.analytics.init();

    const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
    const saved = localStorage.getItem('itsdesignsocial-theme');
    const initialDark = saved ? saved === 'dark' : prefersDark;
    this.applyTheme(initialDark);
    this.syncHashCaseStudy();
    this.setupPopupTriggers();
    this.setupSectionAnalytics();
  }

  ngOnDestroy(): void {
    if (this.dwellTimer) {
      clearTimeout(this.dwellTimer);
    }
    if (this.sectionObserver) {
      this.sectionObserver.disconnect();
    }
    if (this.engagementObserver) {
      this.engagementObserver.disconnect();
    }
    for (const cleanup of this.cleanupListeners) {
      cleanup();
    }
    this.cleanupListeners = [];
  }

  toggleTheme(): void {
    this.applyTheme(!this.isDark());
  }

  private applyTheme(dark: boolean): void {
    this.isDark.set(dark);
    if (!isPlatformBrowser(this.platformId)) return;
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('itsdesignsocial-theme', dark ? 'dark' : 'light');
  }

  openCaseStudy(slug: string): void {
    this.activeCaseSlug.set(slug);
    this.activePopup.set(null);
    const study = CASE_STUDIES.find((item) => item.slug === slug);
    if (study) {
      this.analytics.trackCaseStudyOpen(study.slug, study.title);
    }
    if (isPlatformBrowser(this.platformId)) {
      window.location.hash = `case-${slug}`;
      document.body.style.overflow = 'hidden';
    }
  }

  closeCaseStudy(): void {
    this.activeCaseSlug.set(null);
    if (isPlatformBrowser(this.platformId)) {
      document.body.style.overflow = '';
      if (/^#case-/.test(window.location.hash)) {
        window.location.hash = 'ui-ux';
      }
    }
  }

  navigateCaseStudy(direction: 1 | -1): void {
    const current = this.activeCaseSlug();
    if (!current) return;
    const idx = CASE_STUDIES.findIndex((item) => item.slug === current);
    if (idx === -1) return;
    const nextIdx = (idx + direction + CASE_STUDIES.length) % CASE_STUDIES.length;
    this.openCaseStudy(CASE_STUDIES[nextIdx].slug);
  }

  syncHashCaseStudy(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    const match = /^#case-(.+)$/.exec(window.location.hash);
    if (match && CASE_STUDIES.some((study) => study.slug === match[1])) {
      this.activeCaseSlug.set(match[1]);
      document.body.style.overflow = 'hidden';
    } else if (this.activeCaseSlug()) {
      this.activeCaseSlug.set(null);
      document.body.style.overflow = '';
    }
  }

  onSelectPackage(serviceName: string): void {
    this.selectedService.set(serviceName);
    this.analytics.trackPackageSelect(serviceName);
  }

  dismissPopup(): void {
    const current = this.activePopup();
    if (current) {
      this.analytics.trackPopupInteraction(current.id, current.moment, 'dismissed');
    }
    this.activePopup.set(null);
  }

  handlePopupAction(popup: PopupMessage): void {
    this.analytics.trackPopupInteraction(popup.id, popup.moment, 'clicked');
    this.activePopup.set(null);
    if (!isPlatformBrowser(this.platformId)) return;

    switch (popup.actionType) {
      case 'scroll-work':
        document.getElementById('work')?.scrollIntoView({behavior: 'smooth'});
        break;
      case 'scroll-services':
        document.getElementById('services')?.scrollIntoView({behavior: 'smooth'});
        break;
      case 'scroll-contact':
        document.getElementById('contact')?.scrollIntoView({behavior: 'smooth'});
        break;
      case 'open-case':
        this.openCaseStudy('chefconnect');
        break;
      default:
        break;
    }
  }

  private setupSectionAnalytics(): void {
    if (!('IntersectionObserver' in window)) return;
    const sections = [
      'clients',
      'work',
      'services',
      'ui-ux',
      'about',
      'process',
      'reviews',
      'faq',
      'contact',
    ];
    this.engagementObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target.id) {
            this.analytics.trackSectionView(entry.target.id);
          }
        }
      },
      {threshold: 0.25},
    );

    requestAnimationFrame(() => {
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          this.engagementObserver?.observe(el);
        }
      }
    });
  }

  private setupPopupTriggers(): void {
    const markInteraction = (): void => {
      this.userInteracted = true;
      if (this.dwellReady && !this.shownMoments.has('first-visit') && window.scrollY < 450) {
        this.triggerMoment('first-visit');
      }
    };

    const onScroll = (): void => markInteraction();
    const onPointer = (): void => markInteraction();
    window.addEventListener('scroll', onScroll, {passive: true});
    window.addEventListener('pointerdown', onPointer, {passive: true});
    this.cleanupListeners.push(() => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointerdown', onPointer);
    });

    this.dwellTimer = setTimeout(() => {
      this.dwellReady = true;
      if (this.userInteracted && !this.shownMoments.has('first-visit') && window.scrollY < 450) {
        this.triggerMoment('first-visit');
      }
    }, 10000);

    const onMouseLeave = (event: MouseEvent): void => {
      if (event.clientY <= 8 && this.dwellReady && this.userInteracted) {
        this.triggerMoment('exit-intent', true);
      }
    };
    document.addEventListener('mouseleave', onMouseLeave);
    this.cleanupListeners.push(() => document.removeEventListener('mouseleave', onMouseLeave));

    if ('IntersectionObserver' in window) {
      this.sectionObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting || !this.dwellReady || !this.userInteracted) continue;
            const id = entry.target.id;
            if (id === 'work') {
              this.triggerMoment('client-work');
            } else if (id === 'ui-ux') {
              this.triggerMoment('case-studies');
            } else if (id === 'contact') {
              this.triggerMoment('ready-to-contact');
            }
          }
        },
        {threshold: 0.3},
      );

      requestAnimationFrame(() => {
        for (const sectionId of ['work', 'ui-ux', 'contact']) {
          const el = document.getElementById(sectionId);
          if (el) {
            this.sectionObserver?.observe(el);
          }
        }
      });
    }
  }

  private triggerMoment(moment: PopupMoment, bypassCooldown = false): void {
    if (this.activeCaseSlug() || this.shownMoments.has(moment)) {
      return;
    }

    const now = Date.now();
    if (!bypassCooldown && this.activePopup()) {
      return;
    }
    if (!bypassCooldown && now - this.lastPopupShownAt < 14000) {
      return;
    }

    const candidates = STUDIO_POPUPS.filter(
      (item) => item.moment === moment && !this.shownIds.has(item.id),
    );
    if (candidates.length === 0) return;

    const chosen = candidates[Math.floor(Math.random() * candidates.length)];
    this.shownMoments.add(moment);
    this.shownIds.add(chosen.id);
    this.lastPopupShownAt = now;
    this.activePopup.set(chosen);
    this.analytics.trackPopupInteraction(chosen.id, chosen.moment, 'shown');
  }
}
