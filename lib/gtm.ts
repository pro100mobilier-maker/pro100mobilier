import { CONSENT_KEY, CONSENT_MAX_DAYS, CONSENT_VERSION } from "@/lib/consent-config"

/** Public container for pro100mobilier.ro. Conversion labels stay inside Tag Manager. */
export const GTM_ID = "GTM-MN2NFVXD"

export type LeadMethod = "phone" | "whatsapp" | "email"

export type GoogleConsentChoice = {
  statistici: boolean
  marketing: boolean
}

declare global {
  interface Window {
    /** Queued commands. Consent Mode and lead events land here before and after gtm.js. */
    dataLayer?: object[]
    gtag?: (...args: unknown[]) => void
  }
}

/**
 * Runs in the document head, before gtm.js.
 * Restores a saved choice; otherwise analytics and ads storage stay denied.
 * url_passthrough keeps the ad click id in the address so a later grant can still be tied to the click.
 * ads_data_redaction strips ad identifiers until marketing is granted.
 */
export const gtmConsentBootstrap = `(function(){
  window.dataLayer=window.dataLayer||[];
  function gtag(){window.dataLayer.push(arguments);}
  window.gtag=gtag;
  var analytics="denied",ads="denied";
  try{
    var raw=localStorage.getItem(${JSON.stringify(CONSENT_KEY)});
    if(raw){
      var saved=JSON.parse(raw);
      var age=(Date.now()-new Date(saved.data).getTime())/86400000;
      if(saved.versiune===${CONSENT_VERSION}&&age<${CONSENT_MAX_DAYS}){
        if(saved.statistici===true)analytics="granted";
        if(saved.marketing===true)ads="granted";
      }
    }
  }catch(e){}
  gtag("consent","default",{
    ad_storage:ads,
    ad_user_data:ads,
    ad_personalization:ads,
    analytics_storage:analytics
  });
  gtag("set","ads_data_redaction",ads!=="granted");
  gtag("set","url_passthrough",true);
})();`

/** Maps a banner choice onto the four Consent Mode signals Google Ads requires. */
function consentParams(choice: GoogleConsentChoice) {
  const ads = choice.marketing ? "granted" : "denied"
  const analytics = choice.statistici ? "granted" : "denied"
  return {
    ad_storage: ads,
    ad_user_data: ads,
    ad_personalization: ads,
    analytics_storage: analytics,
  }
}

/** Applies a banner save, including a later withdrawal, to Consent Mode. */
export function updateGoogleConsent(choice: GoogleConsentChoice) {
  if (typeof window.gtag !== "function") return
  // Redaction first, so a grant does not briefly send ad identifiers under the old denied state.
  window.gtag("set", "ads_data_redaction", !choice.marketing)
  window.gtag("consent", "update", consentParams(choice))
}

/**
 * Records a phone, WhatsApp, or email start.
 * The event is pushed even when consent is denied; tags that write cookies stay blocked in Tag Manager.
 */
export function trackLead(method: LeadMethod) {
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({
    event: "generate_lead",
    lead_method: method,
    page_path: window.location.pathname,
  })
}

/** Records a client-side navigation. The first document load is left to Tag Manager's own page view. */
export function trackPageView(path: string) {
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({
    event: "page_view",
    page_path: path,
    page_location: window.location.href,
    page_title: document.title,
  })
}
