/**
 * Homepage PDF offers. Events are sent only after analytics consent.
 * A click is never delayed or redirected by this script.
 */

const SEEN_KEY = "ce-offer-panel-seen";
const UNTIL_KEY = "ce-offer-panel-until";
const WEEK = 7 * 24 * 60 * 60 * 1000;
const OPEN_MS = 2500;
const COUNTDOWN_SECONDS = 5;

type OfferWindow = Window & {
  gtag?: (command: string, eventName: string, params?: Record<string, string>) => void;
  dataLayer?: unknown[];
  __ceOffers?: { bound?: boolean; shown?: boolean };
};

function analyticsAllowed(): boolean {
  try {
    const raw = localStorage.getItem("ce-consent");
    const parsed = raw ? JSON.parse(raw) : null;
    return parsed?.version === 1 && parsed?.decided === true && parsed?.analytics === true;
  } catch {
    return false;
  }
}

function send(eventName: string, params: Record<string, string>): boolean {
  if (!analyticsAllowed()) return false;
  try {
    const w = window as OfferWindow;
    w.dataLayer = w.dataLayer || [];
    if (typeof w.gtag === "function") {
      w.gtag("event", eventName, params);
      return true;
    }
    (function push(this: void, ..._args: unknown[]) {
      w.dataLayer?.push(arguments as unknown);
    })("event", eventName, params);
    return true;
  } catch {
    return false;
  }
}

function suppressed(): boolean {
  if (document.documentElement.dataset.offerPanelOff === "1") return true;
  try {
    const until = Number(localStorage.getItem(UNTIL_KEY) || 0);
    return Number.isFinite(until) && until > Date.now();
  } catch {
    return false;
  }
}

function consentOpen(): boolean {
  const banner = document.getElementById("ce-consent");
  return Boolean(banner && !banner.hidden);
}

function panel(): HTMLElement | null {
  return document.querySelector<HTMLElement>("[data-offer-panel]");
}

let panelDue = false;
let slideIndex = 0;
let countdownTimer = 0;
let nextOffer = 0;
let scrollDownArmed = false;

function slides(): HTMLElement[] {
  return [...document.querySelectorAll<HTMLElement>("[data-offer-slide]")];
}

function showSlide(index: number, trackView: boolean) {
  const items = slides();
  if (items.length === 0) return;
  slideIndex = (index + items.length) % items.length;
  items.forEach((item, i) => {
    item.hidden = i !== slideIndex;
  });
  const count = document.querySelector<HTMLElement>("[data-offer-count]");
  if (count) count.textContent = `${slideIndex + 1} / ${items.length}`;
  const current = items[slideIndex];
  if (!trackView || current.dataset.offerViewed === "1") return;
  const id = current.dataset.offerId;
  if (!id) return;
  if (!send("offer_popup_view", { offer_id: id, placement: "popup" })) return;
  current.dataset.offerViewed = "1";
}

function armScrollDown() {
  if (scrollDownArmed || suppressed() || nextOffer >= slides().length) return;
  scrollDownArmed = true;
  let lastY = window.scrollY;
  const finish = () => {
    scrollDownArmed = false;
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("wheel", onWheel);
  };
  const onScroll = () => {
    const y = window.scrollY;
    const down = y > lastY + 6;
    lastY = y;
    if (!down) return;
    finish();
    showPanel();
  };
  const onWheel = (event: WheelEvent) => {
    if (event.deltaY <= 8) return;
    finish();
    showPanel();
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("wheel", onWheel, { passive: true });
}

function showPanel() {
  const w = window as OfferWindow;
  if (!w.__ceOffers) w.__ceOffers = {};
  if (w.__ceOffers.shown || suppressed() || nextOffer >= slides().length) return;
  if (consentOpen()) {
    panelDue = true;
    return;
  }
  const el = panel();
  if (!el) return;
  panelDue = false;
  w.__ceOffers.shown = true;
  el.hidden = false;
  document.documentElement.classList.add("offer-open");
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) el.classList.add("is-in");
  else requestAnimationFrame(() => el.classList.add("is-in"));
  showSlide(nextOffer, true);
  startCountdown();
}

function stopCountdown() {
  window.clearInterval(countdownTimer);
  countdownTimer = 0;
}

function startCountdown() {
  stopCountdown();
  const node = document.querySelector<HTMLElement>("[data-offer-countdown]");
  let left = COUNTDOWN_SECONDS;
  if (node) node.textContent = String(left);
  countdownTimer = window.setInterval(() => {
    const el = panel();
    if (!el || el.hidden) {
      stopCountdown();
      return;
    }
    left -= 1;
    if (node) node.textContent = String(Math.max(left, 0));
    if (left <= 0) {
      stopCountdown();
      hidePanel(false);
    }
  }, 1000);
}

function hidePanel(persist: boolean) {
  stopCountdown();
  const el = panel();
  if (el) {
    el.classList.remove("is-in");
    el.hidden = true;
  }
  document.documentElement.classList.remove("offer-open");
  const w = window as OfferWindow;
  if (persist) {
    nextOffer = slides().length;
    if (w.__ceOffers) w.__ceOffers.shown = true;
    try {
      localStorage.setItem(UNTIL_KEY, String(Date.now() + WEEK));
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* Hiding for this view is still correct. */
    }
    document.documentElement.dataset.offerPanelOff = "1";
    return;
  }
  nextOffer += 1;
  if (w.__ceOffers) w.__ceOffers.shown = false;
  armScrollDown();
}

function trackBanner(el: HTMLElement) {
  if (el.dataset.offerViewed === "1" || !analyticsAllowed()) return;
  const id = el.dataset.offerId;
  if (!id) return;
  if (!send("offer_banner_view", { offer_id: id, placement: "banner" })) return;
  el.dataset.offerViewed = "1";
}

function bannerInView(el: HTMLElement): boolean {
  const rect = el.getBoundingClientRect();
  if (rect.height <= 0) return false;
  const visible = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
  return visible / rect.height >= 0.5;
}

function watchBanners() {
  const nodes = document.querySelectorAll<HTMLElement>("[data-offer-banner]");
  if (nodes.length === 0) return;
  if (typeof IntersectionObserver === "undefined") {
    for (const node of nodes) if (bannerInView(node)) trackBanner(node);
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting || entry.intersectionRatio < 0.5) continue;
        const el = entry.target as HTMLElement;
        trackBanner(el);
        if (el.dataset.offerViewed === "1") observer.unobserve(el);
      }
    },
    { threshold: [0.5] },
  );
  for (const node of nodes) {
    if (node.dataset.offerViewed === "1") continue;
    observer.observe(node);
  }
}

export function initOfferPromos() {
  const w = window as OfferWindow;
  if (!w.__ceOffers) w.__ceOffers = {};
  if (w.__ceOffers.bound) {
    watchBanners();
    return;
  }
  w.__ceOffers.bound = true;
  watchBanners();

  document.addEventListener(
    "click",
    (event) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!target) return;
      const dismiss = target.closest<HTMLButtonElement>("[data-offer-dismiss]");
      if (dismiss) {
        hidePanel(true);
        return;
      }
      if (target === panel()) {
        hidePanel(true);
        return;
      }
      const link = target.closest<HTMLElement>("[data-offer-click]");
      if (!link?.dataset.offerId) return;
      send("offer_click", {
        offer_id: link.dataset.offerId,
        placement: link.dataset.offerPlacement || "banner",
      });
    },
    true,
  );

  document.addEventListener("keydown", (event) => {
    const el = panel();
    if (!el || el.hidden) return;
    if (event.key === "Escape") hidePanel(true);
  });

  if (suppressed() || !panel()) return;

  const openFromGesture = (event: Event) => {
    if (event instanceof WheelEvent && event.deltaY === 0 && event.deltaX === 0) return;
    window.clearTimeout(timer);
    window.removeEventListener("scroll", openFromGesture);
    window.removeEventListener("wheel", openFromGesture);
    window.removeEventListener("touchmove", openFromGesture);
    showPanel();
  };
  const timer = window.setTimeout(() => {
    window.removeEventListener("scroll", openFromGesture);
    window.removeEventListener("wheel", openFromGesture);
    window.removeEventListener("touchmove", openFromGesture);
    showPanel();
  }, OPEN_MS);
  window.addEventListener("scroll", openFromGesture, { passive: true });
  window.addEventListener("wheel", openFromGesture, { passive: true });
  window.addEventListener("touchmove", openFromGesture, { passive: true });

  const banner = document.getElementById("ce-consent");
  if (banner) {
    new MutationObserver(() => {
      if (consentOpen()) return;
      document.querySelectorAll<HTMLElement>("[data-offer-banner]").forEach((node) => {
        if (bannerInView(node)) trackBanner(node);
      });
      if (panelDue) showPanel();
    }).observe(banner, { attributes: true, attributeFilter: ["hidden"] });
  }
}
