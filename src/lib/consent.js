// First-party cookie consent for Google Analytics 4 (via GTM and gtag.js).
//
// The only non-essential cookies on the site are Google Analytics ones, so there is a
// single consent category: analytics. Google Consent Mode v2 does the gating: everything
// defaults to "denied" in an inline <head> script, and analytics_storage is switched to
// "granted" only once the visitor accepts.
//
// The banner is server-rendered and shown/hidden purely with CSS through the
// `data-consent` attribute on <html> ("unset" = show), which the head script sets before
// first paint, so it appears immediately and never flashes for returning visitors.

const STORAGE_KEY = "reach-smart-consent";
// Bump to ask everyone again (e.g. when a new category of cookies is added).
const CONSENT_VERSION = 1;
// CNIL / EDPB guidance: ask again after 6 months, whatever the answer was.
const MAX_AGE_MS = 182 * 24 * 60 * 60 * 1000;

const OPEN_EVENT = "reach-smart:open-cookie-settings";

/**
 * Runs synchronously in <head>, before GTM and before first paint:
 * 1. sets Consent Mode defaults (all denied except security),
 * 2. re-applies a stored, still-valid choice,
 * 3. sets html[data-consent] so CSS shows the banner only when no choice exists.
 */
export const consentHeadScript = `(function(){
var w=window,h=document.documentElement;
w.dataLayer=w.dataLayer||[];
w.gtag=w.gtag||function(){w.dataLayer.push(arguments);};
gtag('consent','default',{ad_personalization:'denied',ad_storage:'denied',ad_user_data:'denied',analytics_storage:'denied',functionality_storage:'denied',personalization_storage:'denied',security_storage:'granted',wait_for_update:500});
gtag('set','ads_data_redaction',true);
gtag('set','url_passthrough',false);
var c=null;try{c=JSON.parse(localStorage.getItem('${STORAGE_KEY}'));}catch(e){}
if(c&&c.v===${CONSENT_VERSION}&&Date.now()-c.t<${MAX_AGE_MS}){
h.setAttribute('data-consent','set');
if(c.analytics){gtag('consent','update',{analytics_storage:'granted'});}
}else{h.setAttribute('data-consent','unset');}
})();`;

// window.gtag is defined by consentHeadScript. It pushes the `arguments` object, the
// only shape Consent Mode accepts (a plain array is ignored).
function gtag(...args) {
  window.gtag?.(...args);
}

/** Removes Google Analytics cookies (_ga, _ga_<id>, _gid, _gat…) after a refusal. */
function clearAnalyticsCookies() {
  const host = window.location.hostname;
  const domains = ["", host, `.${host}`, `.${host.replace(/^www\./, "")}`];
  for (const cookie of document.cookie.split(";")) {
    const name = cookie.split("=")[0].trim();
    if (!/^_(ga|gid|gat)/.test(name)) continue;
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; path=/` + (domain ? `; domain=${domain}` : "");
    }
  }
}

export function saveConsent(analytics) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ v: CONSENT_VERSION, t: Date.now(), analytics })
    );
  } catch {
    // Storage blocked (private mode, etc.): the choice still applies to this page view.
  }

  gtag("consent", "update", { analytics_storage: analytics ? "granted" : "denied" });
  if (!analytics) clearAnalyticsCookies();

  document.documentElement.setAttribute("data-consent", "set");
}

/** Re-opens the banner (footer "Cookie settings" link). */
export function openCookieSettings() {
  document.documentElement.setAttribute("data-consent", "unset");
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export function onOpenCookieSettings(listener) {
  window.addEventListener(OPEN_EVENT, listener);
  return () => window.removeEventListener(OPEN_EVENT, listener);
}
