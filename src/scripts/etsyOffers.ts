/**
 * Etsy offer analytics and the mobile bar.
 * Uses the existing gtag queue. Does not load a second tag, and does not
 * block the click that follows.
 */

type EtsyWindow = Window & {
  gtag?: (command: string, eventName: string, params?: Record<string, string>) => void;
  dataLayer?: unknown[];
  __ceEtsy?: { bound?: boolean };
};

const DESKTOP = window.matchMedia("(min-width: 768px)");

function paramsFrom(el: Element): Record<string, string> {
  const data = (el as HTMLElement).dataset;
  const params: Record<string, string> = {};
  if (data.articleSlug) params.article_slug = data.articleSlug;
  if (data.productId) params.product_id = data.productId;
  if (data.productTitle) params.product_title = data.productTitle;
  if (data.placement) params.placement = data.placement;
  if (data.destinationType) params.destination_type = data.destinationType;
  if (data.destinationUrl) params.destination_url = data.destinationUrl;
  return params;
}

function analyticsAllowed(): boolean {
  try {
    const raw = localStorage.getItem("ce-consent");
    const parsed = raw ? JSON.parse(raw) : null;
    return (
      parsed?.version === 1 &&
      parsed?.decided === true &&
      parsed?.analytics === true
    );
  } catch {
    return false;
  }
}

function send(eventName: string, el: Element) {
  if (!analyticsAllowed()) return;
  try {
    const w = window as EtsyWindow;
    const params = paramsFrom(el);
    w.dataLayer = w.dataLayer || [];
    if (typeof w.gtag === "function") {
      w.gtag("event", eventName, params);
      return;
    }
    // The site's own gtag() lives inside its setup script, not on window.
    // One Arguments push matches that queue. A second object is not added.
    (function push(this: void, ..._args: unknown[]) {
      w.dataLayer?.push(arguments as unknown);
    })("event", eventName, params);
  } catch {
    /* Analytics blocked or unavailable. The link still works. */
  }
}

function consentOpen(): boolean {
  const banner = document.getElementById("ce-consent");
  if (banner && !banner.hidden) return true;
  const google = document.querySelector(
    "#googlefc-dialog, .fc-dialog, .fc-consent-root",
  );
  if (google instanceof HTMLElement && google.getClientRects().length > 0) return true;
  return false;
}

function consentOrMenuOpen(): boolean {
  if (consentOpen()) return true;
  const menu = document.getElementById("site-menu");
  if (menu?.hasAttribute("data-open")) return true;
  return false;
}

function articleProgress(): number {
  const article = document.querySelector<HTMLElement>("[data-article-slug]");
  if (!article) return 0;
  const height = article.offsetHeight;
  if (height <= 0) return 0;
  return (window.scrollY - article.offsetTop) / height;
}

function topOfferVisible(): boolean {
  const blocks = document.querySelectorAll<HTMLElement>("[data-etsy-offer-block]");
  for (const card of blocks) {
    const rect = card.getBoundingClientRect();
    if (rect.bottom > 64 && rect.top < window.innerHeight * 0.92) return true;
  }
  return false;
}

function stickyBar(): HTMLElement | null {
  return document.querySelector<HTMLElement>("[data-etsy-sticky]");
}

function dismissed(): boolean {
  try {
    return sessionStorage.getItem("ce-etsy-sticky-dismiss") === "1";
  } catch {
    return false;
  }
}

/** Arrival close lasts seven days and also keeps the mobile bar quiet. */
function arrivalDismissed(): boolean {
  try {
    const until = Number(localStorage.getItem("ce-etsy-arrival-until") || 0);
    return Number.isFinite(until) && until > Date.now();
  } catch {
    return false;
  }
}

function setBar(open: boolean) {
  const bar = stickyBar();
  if (!bar) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!open || DESKTOP.matches) {
    bar.classList.remove("is-in");
    bar.hidden = true;
    bar.setAttribute("aria-hidden", "true");
    document.body.classList.remove("ce-sticky-pad");
    return;
  }
  if (!bar.hidden && bar.classList.contains("is-in")) return;
  bar.hidden = false;
  bar.setAttribute("aria-hidden", "false");
  document.body.classList.add("ce-sticky-pad");
  if (reduce) {
    bar.classList.add("is-in");
    return;
  }
  requestAnimationFrame(() => bar.classList.add("is-in"));
  if (bar.dataset.etsyViewed !== "1") {
    bar.dataset.etsyViewed = "1";
    send("etsy_offer_view", bar);
  }
}

function updateSticky() {
  const bar = stickyBar();
  if (!bar || dismissed() || arrivalDismissed() || DESKTOP.matches || consentOrMenuOpen()) {
    setBar(false);
    return;
  }
  const farEnough = articleProgress() >= 0.25;
  setBar(farEnough && !topOfferVisible());
}

let scrollQueued = false;
function onScroll() {
  if (scrollQueued) return;
  scrollQueued = true;
  requestAnimationFrame(() => {
    scrollQueued = false;
    updateSticky();
  });
}

function onClick(event: Event) {
  const target = event.target instanceof Element ? event.target : null;
  if (!target) return;

  const filter = target.closest<HTMLButtonElement>("[data-premium-filter]");
  if (filter) {
    const id = filter.dataset.premiumFilter || "all";
    const grid = filter.closest("[data-premium-grid]");
    if (!grid) return;
    for (const button of grid.querySelectorAll<HTMLButtonElement>("[data-premium-filter]")) {
      const on = (button.dataset.premiumFilter || "all") === id;
      button.setAttribute("aria-pressed", on ? "true" : "false");
    }
    for (const card of grid.querySelectorAll<HTMLElement>("[data-category]")) {
      card.hidden = id !== "all" && card.dataset.category !== id;
    }
    return;
  }

  const arrivalDismiss = target.closest<HTMLButtonElement>("[data-arrival-dismiss]");
  if (arrivalDismiss) {
    try {
      localStorage.setItem(
        "ce-etsy-arrival-until",
        String(Date.now() + 7 * 24 * 60 * 60 * 1000),
      );
    } catch {
      /* Private mode still hides the card for this view. */
    }
    document.documentElement.dataset.arrivalOff = "1";
    const card = arrivalDismiss.closest<HTMLElement>(".arrival-offer");
    if (card) card.hidden = true;
    send("etsy_offer_dismiss", arrivalDismiss);
    setBar(false);
    return;
  }

  const dismiss = target.closest<HTMLButtonElement>("[data-etsy-dismiss]");
  if (dismiss) {
    try {
      sessionStorage.setItem("ce-etsy-sticky-dismiss", "1");
    } catch {
      /* Private mode. Hiding for this page is still correct. */
    }
    setBar(false);
    return;
  }

  const link = target.closest<HTMLElement>("[data-etsy-event]");
  if (!link) return;
  const name = link.dataset.etsyEvent;
  if (!name) return;
  send(name, link);
}

let viewObserver: IntersectionObserver | null = null;

function watchViews() {
  viewObserver?.disconnect();
  const nodes = document.querySelectorAll<HTMLElement>("[data-etsy-view]");
  if (nodes.length === 0 || typeof IntersectionObserver === "undefined") return;
  viewObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting || entry.intersectionRatio < 0.45) continue;
        const el = entry.target as HTMLElement;
        if (el.dataset.etsyViewed === "1" || !analyticsAllowed()) continue;
        el.dataset.etsyViewed = "1";
        send("etsy_offer_view", el);
        viewObserver?.unobserve(el);
      }
    },
    { threshold: [0.45] },
  );
  for (const node of nodes) {
    if (node.dataset.etsyViewed === "1") continue;
    viewObserver.observe(node);
  }
}

export function initEtsyOffers() {
  const w = window as EtsyWindow;
  if (!w.__ceEtsy) w.__ceEtsy = {};
  if (!w.__ceEtsy.bound) {
    w.__ceEtsy.bound = true;
    document.addEventListener("click", onClick, true);
    document.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const banner = document.getElementById("ce-consent");
    if (banner) {
      new MutationObserver(() => {
        onScroll();
        if (banner.hidden) watchViews();
      }).observe(banner, {
        attributes: true,
        attributeFilter: ["hidden"],
      });
    }
    const menu = document.getElementById("site-menu");
    if (menu) {
      new MutationObserver(onScroll).observe(menu, {
        attributes: true,
        attributeFilter: ["data-open"],
      });
    }
  }
  watchViews();
  updateSticky();
}
