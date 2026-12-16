(() => {
  const mark =
    '<svg viewBox="-6 -6 198 212" aria-hidden="true"><path class="m1" pathLength="1" d="M0 0H86L139.11 53.11L96.11 96.11Z"/><path class="m2" pathLength="1" d="M0 200H86L139.11 146.89L96.11 103.89Z"/><path class="m3" pathLength="1" d="M100 100L143 57L186 100L143 143Z"/></svg>';
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let navigation = false;
  try {
    navigation = sessionStorage.getItem("td-navigation") === "1";
    sessionStorage.removeItem("td-navigation");
  } catch (_) {}
  const isHome =
    location.pathname.endsWith("/") ||
    location.pathname.endsWith("/index.html");
  const revealNavigation = () => {
    const reveal = () => {
      const header = document.querySelector(".td-site-header");
      if (!header) return false;
      header.classList.add("td-nav-reveal");
      return true;
    };
    if (reveal()) return;
    const observer = new MutationObserver(() => {
      if (reveal()) observer.disconnect();
    });
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
    });
    setTimeout(() => observer.disconnect(), 5000);
  };
  if (navigation && !isHome && !reduced)
    addEventListener("load", () => setTimeout(revealNavigation, 120), {
      once: true,
    });
  if (isHome && !reduced && window.TDLogo) {
    const stage = document.createElement("div");
    stage.className = "td-first-loader";
    stage.setAttribute("role", "status");
    stage.setAttribute("aria-label", "Loading TravelDeals");
    stage.innerHTML = TDLogo.svg();
    document.body.append(stage);
    const started = Date.now();
    const hide = () =>
      setTimeout(
        () => {
          const blinds = document.createElement("div");
          blinds.className = "td-blinds";
          for (let i = 0; i < 16; i++) {
            const blind = document.createElement("i");
            blind.style.setProperty("--blind-index", i);
            blinds.append(blind);
          }
          stage.append(blinds);
          stage.classList.add("is-opening");
          setTimeout(() => {
            stage.remove();
            revealNavigation();
          }, 1500);
        },
        Math.max(0, 4300 - (Date.now() - started)),
      );
    if (document.readyState === "complete") hide();
    else addEventListener("load", hide, { once: true });
  }
  const route = document.createElement("div");
  route.className = "td-route-loader";
  route.setAttribute("aria-hidden", "true");
  route.innerHTML = mark;
  document.body.append(route);
  const bar = document.createElement("div");
  bar.className = "td-route-progress";
  document.body.append(bar);
  document.addEventListener("click", (event) => {
    const a = event.target.closest("a[href]");
    if (
      !a ||
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      a.hasAttribute("download") ||
      (a.target && a.target !== "_self")
    )
      return;
    const url = new URL(a.href, location.href);
    if (
      url.origin !== location.origin ||
      !/^https?:$/.test(url.protocol) ||
      (url.pathname === location.pathname && url.search === location.search)
    )
      return;
    if (reduced) return;
    const accountPages = {
      bookings: "my-bookings.html",
      rewards: "rewards.html",
      profile: "profile.html",
      wallet: "wallet.html",
    };
    const accountTab = url.pathname.endsWith("/Account") && url.searchParams.get("tab");
    const destination = accountPages[accountTab]
      ? new URL(accountPages[accountTab], url).href
      : url.href;
    event.preventDefault();
    try {
      sessionStorage.setItem("td-navigation", "1");
    } catch (_) {}
    route.replaceChildren();
    const blinds = document.createElement("div");
    blinds.className = "td-route-blinds";
    for (let i = 0; i < 16; i++) {
      const blind = document.createElement("i");
      blinds.append(blind);
    }
    route.append(blinds);
    route.insertAdjacentHTML(
      "beforeend",
      `${mark}<div class="td-route-label" role="status">Loading<span></span></div>`,
    );
    route.classList.add("is-active");
    bar.style.width = "82%";
    setTimeout(() => {
      route.classList.add("is-opening");
      setTimeout(() => {
        location.href = destination;
      }, 800);
    }, 3000);
  });
  document.addEventListener(
    "submit",
    (event) => {
      const form = event.target;
      if (!(form instanceof HTMLFormElement) || reduced) return;
      if (form.matches(".hs, .pf-form, .pm-form, .traveller-form")) {
        const target = form.querySelector('[type="submit"]') || form;
        window.TDPageLoader.show(target.parentElement || form);
        setTimeout(
          () => window.TDPageLoader.hide(target.parentElement || form),
          1800,
        );
      }
    },
    true,
  );
  window.addEventListener("pageshow", () => {
    route.classList.remove("is-active");
    bar.style.width = "0";
  });
  window.TDPageLoader = {
    show(target) {
      if (!target) return;
      this.hide(target);
      if (getComputedStyle(target).position === "static")
        target.style.position = "relative";
      const overlay = document.createElement("div");
      overlay.className = "td-mini-overlay";
      overlay.setAttribute("role", "status");
      overlay.setAttribute("aria-label", "Loading");
      overlay.innerHTML = mark;
      target.append(overlay);
    },
    hide(target) {
      target?.querySelector(":scope > .td-mini-overlay")?.remove();
    },
  };
})();
