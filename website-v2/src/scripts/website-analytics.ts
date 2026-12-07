const measurementId = 'G-YZC4HGQSK3';
const consentKey = 'nnpc-analytics-consent';
const disableKey = `ga-disable-${measurementId}` as const;
const scenarioIds = new Set([
  'new-construction', 'factory-expansion', 'renovation', 'modernization', 'energy-smart', 'maintenance',
]);
const analyticsWindow = window as Window & {
  dataLayer?: unknown[];
  [disableKey]?: boolean;
};
type Choice = 'accepted' | 'declined';

const panel = document.querySelector<HTMLElement>('#analytics-consent');
const settings = document.querySelector<HTMLButtonElement>('[data-analytics-settings]');

if (panel && settings && location.hostname === 'www.nnpc.ai') {
  setupAnalytics(panel, settings);
}

function setupAnalytics(panel: HTMLElement, settings: HTMLButtonElement) {
  const page = new URL(panel.dataset.pageUrl ?? location.origin);
  const query = new URLSearchParams(location.search);
  for (const key of ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content']) {
    const value = query.get(key);
    if (value && /^[a-z0-9][a-z0-9_-]{0,63}$/i.test(value)) page.searchParams.set(key, value);
  }

  const pageFields = {
    page_location: page.href,
    page_referrer: document.referrer ? new URL(document.referrer).origin : '',
    site_language: panel.dataset.locale,
    site_section: panel.dataset.section,
  };
  const adsDenied = {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  };
  let choice: Choice | null = null;
  let started = false;
  let openedSettings = false;

  function gtag(..._args: unknown[]) {
    (analyticsWindow.dataLayer ??= []).push(arguments);
  }

  function currentChoice() {
    try {
      const saved = localStorage.getItem(consentKey);
      return saved === 'accepted' || saved === 'declined' ? saved : null;
    } catch {
      return choice;
    }
  }

  function applyChoice(next: Choice | null) {
    choice = next;
    panel.hidden = next !== null;
    analyticsWindow[disableKey] = next !== 'accepted';

    if (next !== 'accepted') {
      if (started) {
        // Remove the analytics cookies for this measurement ID, at both possible scopes.
        for (const name of ['_ga', `_ga_${measurementId.slice(2)}`]) {
          document.cookie = `${name}=; Max-Age=0; Path=/`;
          document.cookie = `${name}=; Max-Age=0; Path=/; Domain=www.nnpc.ai`;
        }
      }
      return;
    }

    if (started) return;
    started = true;
    gtag('consent', 'default', { ...adsDenied, analytics_storage: 'denied' });
    gtag('consent', 'update', { ...adsDenied, analytics_storage: 'granted' });
    gtag('js', new Date());
    gtag('set', pageFields);
    gtag('config', measurementId, {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_domain: 'www.nnpc.ai',
    });
    gtag('event', 'page_view', pageFields);

    const tag = document.createElement('script');
    tag.async = true;
    tag.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    document.head.append(tag);
  }

  function choose(next: Choice) {
    try {
      localStorage.setItem(consentKey, next);
    } catch {
      // Keep the choice for this page when browser storage is unavailable.
    }
    applyChoice(next);
    if (openedSettings) settings.focus();
    openedSettings = false;
  }

  settings.hidden = false;
  settings.addEventListener('click', () => {
    openedSettings = true;
    panel.hidden = false;
    panel.querySelector<HTMLElement>('h2')?.focus();
  });
  panel.querySelector('[data-analytics-choice="accepted"]')?.addEventListener('click', () => choose('accepted'));
  panel.querySelector('[data-analytics-choice="declined"]')?.addEventListener('click', () => choose('declined'));
  window.addEventListener('storage', event => {
    if (event.key === consentKey || event.key === null) applyChoice(currentChoice());
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) applyChoice(currentChoice());
  });

  document.addEventListener('click', trackLink, { capture: true });
  document.addEventListener('auxclick', trackLink, { capture: true });
  function trackLink(event: MouseEvent) {
    if (choice !== 'accepted' || (event.type === 'auxclick' && event.button !== 1)) return;
    const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href]') : null;
    if (!link) return;

    if (link.closest('.scenario-grid')) {
      const scenario = new URL(link.href).searchParams.get('scenario');
      if (scenario && scenarioIds.has(scenario)) gtag('event', 'engineering_scenario_click', { scenario_id: scenario });
    } else if (link.classList.contains('assessment-link')) {
      gtag('event', 'project_needs_assessment_click');
    } else if (link.protocol === 'mailto:' || link.hostname === 'line.me') {
      const method = link.protocol === 'mailto:' ? 'email' : 'line';
      const placement = link.closest('footer') ? 'footer' : 'contact_section';
      gtag('event', 'contact_link_click', { contact_method: method, contact_placement: placement });
    }
  }

  applyChoice(currentChoice());
}
