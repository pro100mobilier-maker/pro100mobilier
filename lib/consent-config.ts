/**
 * Shared cookie-consent constants.
 * The banner and the Tag Manager bootstrap both read these, so a saved choice
 * and the script that runs before paint stay on the same key and version.
 */

/** localStorage key for the visitor's choice. */
export const CONSENT_KEY = "pro100-consimtamant"

/**
 * Bump when the meaning of a choice changes.
 * Version 2 adds marketing (Google Ads) beside statistics, so an older yes is asked again.
 */
export const CONSENT_VERSION = 2

/** A choice older than this is asked again. */
export const CONSENT_MAX_DAYS = 365
