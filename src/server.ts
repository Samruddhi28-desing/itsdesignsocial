import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import express, {Request} from 'express';
import {join} from 'node:path';

const browserDistFolder = join(import.meta.dirname, '../browser');

const app = express();
const angularApp = new AngularNodeAppEngine();

const CASE_IMAGES = [
  {
    loc: '/assets/aistudio/Itsdesignsocial_Creative_Studio_Logo_1a4893d2.png',
    title: 'itsdesignsocial Web Design, UI/UX and Digital Marketing Studio Logo',
  },
  {
    loc: '/assets/clients/satyam-jewellers-logo.png',
    title: 'Satyam Jewellers Client Brand Logo',
  },
  {
    loc: '/assets/cases/ecofood-preview.jpg',
    title: 'EcoFood Mobile Food Ordering App UI/UX Case Study',
  },
  {
    loc: '/assets/cases/chefconnect-preview.jpg',
    title: 'ChefConnect Private Chef Booking App UI/UX Case Study',
  },
  {
    loc: '/assets/cases/journeycraft-preview.jpg',
    title: 'Journey Craft Travel Booking App UI/UX Case Study',
  },
  {
    loc: '/assets/cases/smartbites-preview.jpg',
    title: 'SmartBites Web and Mobile Design System Case Study',
  },
  {
    loc: '/assets/cases/smartbitesweb-preview.jpg',
    title: 'SmartBites Responsive Desktop Website Design',
  },
];

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function escapeXml(value: string): string {
  return escapeHtml(value);
}

function resolveOrigin(req: Request): string {
  const configured = process.env['APP_URL']?.trim();
  if (configured && /^https?:\/\//i.test(configured) && !configured.includes('MY_APP_URL')) {
    return configured.replace(/\/+$/, '');
  }

  const forwardedProto = req.get('x-forwarded-proto')?.split(',')[0]?.trim();
  const protocol = forwardedProto || req.protocol || 'https';
  const forwardedHost = req.get('x-forwarded-host')?.split(',')[0]?.trim();
  const host = forwardedHost || req.get('host') || 'localhost:3000';
  return `${protocol}://${host}`.replace(/\/+$/, '');
}

function getMeasurementId(): string | null {
  const raw = process.env['GA_MEASUREMENT_ID']?.trim();
  if (!raw || !/^(G|GT|GTM)-[A-Z0-9]{4,20}$/i.test(raw)) {
    return null;
  }
  return raw.toUpperCase();
}

function getVerificationToken(): string | null {
  const raw = process.env['GOOGLE_SITE_VERIFICATION']?.trim();
  if (!raw) return null;
  const cleaned = raw.replace(/^google/i, '').replace(/\.html$/i, '');
  if (/^[a-zA-Z0-9_-]{8,128}$/.test(raw)) {
    return raw;
  }
  if (/^[a-zA-Z0-9_-]{8,128}$/.test(cleaned)) {
    return cleaned;
  }
  return null;
}

function getVerificationHtmlFilename(): string | null {
  const raw = process.env['GOOGLE_SITE_VERIFICATION']?.trim();
  if (!raw) return null;
  if (/^google[a-zA-Z0-9_-]{8,128}\.html$/i.test(raw)) {
    return raw;
  }
  if (/^[a-zA-Z0-9_-]{8,128}$/.test(raw)) {
    return `google${raw}.html`;
  }
  return null;
}

/**
 * Public analytics config endpoint (never exposes secrets; only public GA4 measurement ID).
 */
app.get('/api/analytics-config', (_req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.json({
    measurementId: getMeasurementId(),
  });
});

/**
 * Dynamic robots.txt for Google Search Console & search engine crawlers.
 */
app.get('/robots.txt', (req, res) => {
  const origin = resolveOrigin(req);
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.send(
    [
      'User-agent: *',
      'Allow: /',
      'Disallow: /api/',
      '',
      `Sitemap: ${origin}/sitemap.xml`,
      '',
    ].join('\n'),
  );
});

/**
 * Dynamic XML sitemap with image entries for Google Search Console indexing.
 */
app.get('/sitemap.xml', (req, res) => {
  const origin = resolveOrigin(req);
  const lastMod = new Date().toISOString().split('T')[0];

  const imageXml = CASE_IMAGES.map(
    (img) =>
      `    <image:image>\n      <image:loc>${escapeXml(`${origin}${img.loc}`)}</image:loc>\n      <image:title>${escapeXml(img.title)}</image:title>\n    </image:image>`,
  ).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
>
  <url>
    <loc>${escapeXml(`${origin}/`)}</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
${imageXml}
  </url>
</urlset>
`;

  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.send(xml);
});

/**
 * Automatic Google Search Console HTML file verification handler.
 */
app.get(/^\/(google[a-zA-Z0-9_-]{8,128}\.html)$/, (req, res, next) => {
  const expected = getVerificationHtmlFilename();
  const requested = req.path.replace(/^\//, '');
  if (expected && requested.toLowerCase() === expected.toLowerCase()) {
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.send(`google-site-verification: ${expected}`);
    return;
  }
  next();
});

/**
 * Serve static files from /browser
 */
app.use(
  express.static(browserDistFolder, {
    maxAge: '1y',
    index: false,
    redirect: false,
  }),
);

/**
 * Handle all other requests by rendering the Angular application and enriching SEO/GA4 head tags.
 */
app.use(async (req, res, next) => {
  try {
    const response = await angularApp.handle(req);
    if (!response) {
      next();
      return;
    }

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('text/html')) {
      writeResponseToNodeResponse(response, res);
      return;
    }

    const html = await response.text();
    const origin = resolveOrigin(req);
    const cleanPath = req.path === '/' ? '/' : req.path.replace(/\/+$/, '');
    const canonicalUrl = `${origin}${cleanPath}`;
    const ogImageUrl = `${origin}/assets/aistudio/Itsdesignsocial_Creative_Studio_Logo_1a4893d2.png`;

    const gaId = getMeasurementId();
    const verificationToken = getVerificationToken();

    const headAdditions: string[] = [
      `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`,
      `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`,
      `<meta property="og:image" content="${escapeHtml(ogImageUrl)}" />`,
      `<meta property="og:image:alt" content="itsdesignsocial – Web Design, UI/UX and Digital Marketing Studio" />`,
      `<meta name="twitter:image" content="${escapeHtml(ogImageUrl)}" />`,
      `<meta name="twitter:image:alt" content="itsdesignsocial – Web Design, UI/UX and Digital Marketing Studio" />`,
      `<script type="application/ld+json">${JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'itsdesignsocial',
        url: `${origin}/`,
        description:
          'Custom website design, mobile app UI/UX design, web applications, and digital marketing studio for growing brands.',
        publisher: {
          '@type': 'ProfessionalService',
          name: 'itsdesignsocial',
          url: `${origin}/`,
          logo: ogImageUrl,
          image: ogImageUrl,
          telephone: '+91-86689-29159',
        },
      })}</script>`,
    ];

    if (verificationToken) {
      headAdditions.push(
        `<meta name="google-site-verification" content="${escapeHtml(verificationToken)}" />`,
      );
    }

    if (gaId && !html.includes(`id=${gaId}`)) {
      if (gaId.startsWith('GTM-')) {
        headAdditions.push(
          `<script async src="https://www.googletagmanager.com/gtm.js?id=${escapeHtml(gaId)}"></script>`,
          `<script>window.dataLayer=window.dataLayer||[];window.dataLayer.push({'gtm.start':new Date().getTime(),event:'gtm.js'});function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());</script>`,
        );
      } else {
        headAdditions.push(
          `<script async src="https://www.googletagmanager.com/gtag/js?id=${escapeHtml(gaId)}"></script>`,
          `<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${escapeHtml(gaId)}',{send_page_view:true,anonymize_ip:true});</script>`,
        );
      }
    }

    const enrichedHtml = html.includes('</head>')
      ? html.replace('</head>', `${headAdditions.join('\n')}\n  </head>`)
      : html;

    const headers = new Headers(response.headers);
    headers.delete('content-length');
    headers.set('X-Robots-Tag', 'index, follow, max-image-preview:large, max-snippet:-1');

    const enrichedResponse = new Response(enrichedHtml, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });

    writeResponseToNodeResponse(enrichedResponse, res);
  } catch (error) {
    next(error);
  }
});

/**
 * Start the server if this module is the main entry point, or it is ran via PM2.
 * The server listens on the port defined by the `PORT` environment variable, or defaults to 4000.
 */
if (isMainModule(import.meta.url) || process.env['pm_id']) {
  const port = process.env['PORT'] || 4000;
  app.listen(port, (error) => {
    if (error) {
      throw error;
    }

    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

/**
 * Request handler used by the Angular CLI (for dev-server and during build) or Firebase Cloud Functions.
 */
export const reqHandler = createNodeRequestHandler(app);
