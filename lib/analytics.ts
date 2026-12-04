// Google Tag Manager and Consent Mode for whatsfire.com, the same setup as datingtechniques.com and knifesets.com.
// Container GTM-PBGLQRV3 ("whatsfire.com" in the Blue and White Media Tag Manager account) loads GA4 G-B4Q9BMPRRY
// (property 567391309), affiliate_click and sign_up. Tested by `npm run test:tracking`.

export const GTM_CONTAINER_ID = 'GTM-PBGLQRV3'
export const GTM_DELAY_MS = 3000
// Set on /privacy-choices: no tags in this browser, the same as Global Privacy Control.
export const OPT_OUT_COOKIE = 'wf_no_tracking'
// Set by ?wf_internal=1 on Jonathan's own devices, so GA4 leaves his visits out (its Internal Traffic filter).
export const INTERNAL_COOKIE = 'wf_internal'
// Where tracking needs asking first (the EU and the rest of the EEA, the UK, Switzerland). Consent Mode starts every
// signal denied there; Google's consent message, on pages with ads, can then turn them on.
export const ASK_FIRST_REGIONS = ['AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'IS', 'LI', 'NO', 'GB', 'CH']

// Production only, and only once analytics is switched on in Vercel at launch (ANALYTICS_ENABLED and SITE_INDEXABLE
// are "true" on production alone), so previews and local builds never send anything.
export function isGtmEnabled(environment: Record<string, string | undefined> = process.env) {
  return environment.ANALYTICS_ENABLED === 'true' && environment.SITE_INDEXABLE === 'true' && environment.VERCEL_ENV === 'production'
}

export function gtmBootstrap() {
  // Tag Manager starts on the first tap, click, keypress or mouse-wheel scroll, or 3 seconds after the page has
  // loaded, whichever comes first, so analytics never competes with the first render on phones. (Not "scroll":
  // browsers fire it on their own while a page settles.)
  // Consent defaults go in first. U.S. privacy law works by opting out, so tags are allowed there; where it needs
  // asking first, everything starts denied (the same rule as fireinstitute.com, Jonathan, Nov 3).
  const denied = "ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied'"
  const granted = "ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'"
  return `(() => {
    if (!['whatsfire.com', 'www.whatsfire.com'].includes(window.location.hostname)) return;
    if (navigator.globalPrivacyControl || document.cookie.split('; ').includes('${OPT_OUT_COOKIE}=1')) return;
    window.dataLayer = window.dataLayer || [];
    const gtag = function () { window.dataLayer.push(arguments); };
    gtag('consent', 'default', {${denied}, region: ${JSON.stringify(ASK_FIRST_REGIONS)}});
    gtag('consent', 'default', {${granted}});
    gtag('set', 'ads_data_redaction', true);
    const mark = new URLSearchParams(window.location.search).get('${INTERNAL_COOKIE}');
    if (mark === '1') document.cookie = '${INTERNAL_COOKIE}=1; max-age=63072000; path=/; secure; samesite=lax';
    if (mark === '0') document.cookie = '${INTERNAL_COOKIE}=; max-age=0; path=/; secure; samesite=lax';
    if (document.cookie.split('; ').includes('${INTERNAL_COOKIE}=1')) window.dataLayer.push({traffic_type: 'internal'});
    const start = () => {
      if (document.getElementById('whatsfire-gtm-container')) return;
      window.dataLayer.push({'gtm.start': Date.now(), event: 'gtm.js'});
      const container = document.createElement('script');
      container.id = 'whatsfire-gtm-container';
      container.async = true;
      container.src = 'https://www.googletagmanager.com/gtm.js?id=${GTM_CONTAINER_ID}';
      document.head.appendChild(container);
    };
    for (const type of ['pointerdown', 'keydown', 'touchstart', 'wheel']) window.addEventListener(type, start, {once: true, passive: true});
    setTimeout(start, ${GTM_DELAY_MS});
  })();`
}
