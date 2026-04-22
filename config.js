/**
 * Client Portal Configuration
 * ──────────────────────────────────────────────────────────
 * Update the values below to customize your portal.
 */
const PORTAL_CONFIG = {

  /**
   * MONDAY.COM BOARD EMBED
   * ─────────────────────
   * How to get your embed URL:
   *  1. Open your monday.com board
   *  2. Click the three-dot (⋮) menu → "Embed this board"
   *  3. Copy the embed URL and paste it here
   *
   * Example:
   *   MONDAY_EMBED_URL: "https://view.monday.com/embed/xxxxxxxxxxxxxxx?r=use1"
   */
  MONDAY_EMBED_URL: "https://view.monday.com/embed/18408892194-2d89f2d3af0e8227d795d750c088048b?r=use1",

  /**
   * AGENCY BRANDING
   * ───────────────
   * Customize the agency name shown in the header and footer.
   */
  AGENCY_NAME: "Greaton Agency",
  AGENCY_INITIAL: "G",   // Single letter for the logo mark

  /**
   * FORM SUBMISSION
   * ───────────────
   * Where should form submissions go?
   *
   * Options:
   *  - Leave FORM_WEBHOOK_URL empty → submissions are logged to the browser console
   *    (great for testing; hook up a real endpoint when ready)
   *  - Set a Zapier / Make / n8n webhook URL to route submissions to monday.com,
   *    email, Slack, etc.
   *
   * Example:
   *   FORM_WEBHOOK_URL: "https://hooks.zapier.com/hooks/catch/xxxxxxx/yyyyyyy/"
   */
  FORM_WEBHOOK_URL: "",

};
