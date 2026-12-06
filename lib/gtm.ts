import { CONSENT_KEY, CONSENT_MAX_DAYS, CONSENT_VERSION } from "@/lib/consent-config"
import { site } from "@/lib/site"

/** Public container for pro100mobilier.ro. Page views stay in Tag Manager. */
export const GTM_ID = "GTM-MN2NFVXD"

/** Google Ads account that owns the website-call conversion. */
export const ADS_ID = "AW-18617516482"

/** Event snippet for a call to the number printed on the site. */
export const ADS_CALL_SEND_TO = "AW-18617516482/fKO7CJnXsMYdEMKDw61F"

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

/**
 * Queued after Consent Mode, then gtag.js is inserted.
 * A script tag in the head would be hoisted above consent, so the download starts here instead.
 * The base tag does not send its own page view; Tag Manager already records that.
 * The call number is the one visitors see, so a click on that text can count.
 */
export const gtmCallConversion = `gtag("js",new Date());
gtag("config",${JSON.stringify(ADS_ID)},{"send_page_view":false});
gtag("config",${JSON.stringify(ADS_CALL_SEND_TO)},{"phone_conversion_number":${JSON.stringify(site.phoneDisplay)}});
var adsTag=document.createElement("script");
adsTag.async=true;
adsTag.src="https://www.googletagmanager.com/gtag/js?id=${ADS_ID}";
document.head.appendChild(adsTag);`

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
