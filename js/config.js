export const WORKFLOW = "daily.yml";
export const REPORT_PATH = "data/library-status.html";
export const SETTINGS_PATH = "data/settings.json";
export const MAGAZINES_PATH = "data/magazines.json";
export const DEFAULT_REPO = "scatterb/borrow-holds";
export const STALE_MS = 5 * 60 * 1000;    // refetch when the app comes back after this long
export const TOKEN_WARN_DAYS = 14;
// Runs are scheduled twice a day (at most ~15 h apart) on the Raspberry Pi at home. When the Pi or the
// home connection is down, nothing updates and runs sit in the queue; warn about both.
export const STALE_REPORT_HOURS = 20;
export const QUEUED_WARN_MINUTES = 10;
