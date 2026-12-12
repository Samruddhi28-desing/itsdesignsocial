import {isPlatformBrowser} from '@angular/common';
import {inject, Injectable, PLATFORM_ID} from '@angular/core';

type GtagParamValue = string | number | boolean;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

@Injectable({
  providedIn: 'root',
})
export class Analytics {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly viewedSections = new Set<string>();
  private initialized = false;
  private measurementId: string | null = null;

  init(): void {
    if (!isPlatformBrowser(this.platformId) || this.initialized) {
      return;
    }
    this.initialized = true;
    this.ensureCanonicalUrl();

    if (typeof window.gtag === 'function') {
      this.measurementId = 'G-016T3D8GNQ';
      return;
    }

    void this.loadMeasurementConfig();
  }

  private ensureCanonicalUrl(): void {
    const cleanUrl = `${window.location.origin}${window.location.pathname}`;
    if (!document.querySelector('link[rel="canonical"]')) {
      const link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      link.setAttribute('href', cleanUrl);
      document.head.appendChild(link);
    }
    if (!document.querySelector('meta[property="og:url"]')) {
      const meta = document.createElement('meta');
      meta.setAttribute('property', 'og:url');
      meta.setAttribute('content', cleanUrl);
      document.head.appendChild(meta);
    }
  }

  private async loadMeasurementConfig(): Promise<void> {
    try {
      const response = await fetch('/api/analytics-config', {headers: {Accept: 'application/json'}});
      if (!response.ok) return;
      const data = (await response.json()) as {measurementId?: string | null};
      const id = data.measurementId?.trim();
      if (!id || !/^(G|GT|GTM)-[A-Z0-9]{4,20}$/i.test(id)) {
        return;
      }
      this.injectGtag(id);
    } catch {
      // Analytics endpoint unavailable; fail silently without disrupting UX
    }
  }

  private injectGtag(id: string): void {
    if (this.measurementId === id) return;
    this.measurementId = id;

    if (!document.querySelector(`script[src*="googletagmanager.com/gtag/js?id=${id}"]`)) {
      const script = document.createElement('script');
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
      document.head.appendChild(script);
    }

    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== 'function') {
      window.gtag = function gtag(...args: unknown[]) {
        window.dataLayer?.push(args);
      };
    }
    window.gtag('js', new Date());
    window.gtag('config', id, {
      send_page_view: true,
      anonymize_ip: true,
    });
  }

  trackEvent(eventName: string, params: Record<string, GtagParamValue> = {}): void {
    if (!isPlatformBrowser(this.platformId)) return;
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params);
    }
  }

  trackSectionView(sectionId: string): void {
    if (this.viewedSections.has(sectionId)) return;
    this.viewedSections.add(sectionId);
    this.trackEvent('section_view', {section_id: sectionId});
  }

  trackPortfolioClick(
    projectName: string,
    domain: string,
    placement: 'hero' | 'clients' | 'grid',
  ): void {
    this.trackEvent('select_content', {
      content_type: 'client_website',
      item_id: domain,
      item_name: projectName,
      placement,
    });
  }

  trackWorkFilter(filter: string): void {
    this.trackEvent('filter_portfolio', {filter_category: filter});
  }

  trackPackageSelect(packageName: string): void {
    this.trackEvent('select_item', {
      item_list_name: 'studio_packages',
      item_name: packageName,
    });
  }

  trackCaseStudyOpen(slug: string, title: string): void {
    this.trackEvent('view_item', {
      item_category: 'ui_ux_case_study',
      item_id: slug,
      item_name: title,
    });
    if (isPlatformBrowser(this.platformId) && typeof window.gtag === 'function' && this.measurementId) {
      window.gtag('event', 'page_view', {
        page_title: `${title} – Case Study | itsdesignsocial`,
        page_location: `${window.location.origin}/#case-${slug}`,
        page_path: `/case/${slug}`,
      });
    }
  }

  trackCaseFilter(filter: string): void {
    this.trackEvent('filter_case_studies', {filter_category: filter});
  }

  trackPrototypeClick(title: string, placement: 'section' | 'modal'): void {
    this.trackEvent('open_figma_prototype', {
      case_study: title,
      placement,
    });
  }

  trackBriefSubmit(serviceName: string): void {
    this.trackEvent('generate_lead', {
      service_category: serviceName,
      lead_source: 'project_brief_form',
    });
  }

  trackWhatsAppClick(source: 'contact_cta' | 'brief_followup' | 'floating_button' | 'popup'): void {
    this.trackEvent('contact', {
      method: 'whatsapp',
      source,
    });
  }

  trackFaqToggle(faqId: string, question: string): void {
    this.trackEvent('faq_expand', {
      faq_id: faqId,
      question,
    });
  }

  trackPopupInteraction(
    popupId: string,
    moment: string,
    action: 'shown' | 'clicked' | 'dismissed',
  ): void {
    this.trackEvent(`studio_popup_${action}`, {
      popup_id: popupId,
      popup_moment: moment,
    });
  }
}
