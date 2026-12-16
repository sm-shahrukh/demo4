(() => {
  "use strict";

  const PLANS = {
    gold: {
      id: "gold",
      name: "GOLDPLUS International",
      code: "#SP-GOLD-100",
      badge: "Recommended",
      rating: "8.9 Excellent · 612 claims",
      shortRating: "8.9 Excellent",
      medical: "USD 50,000",
      premium: 71735,
      total: 83950,
    },
    platinum: {
      id: "platinum",
      name: "PLATINUM International",
      code: "#SP-PLAT-100",
      badge: "Premium",
      rating: "9.2 Excellent · 418 claims",
      shortRating: "9.2 Excellent",
      medical: "USD 100,000",
      premium: 98500,
      total: 112500,
    },
  };

  const DEFAULT_START = new Date(2026, 11, 10);
  const DEFAULT_END = new Date(2026, 11, 11);
  const CERTIFICATE_ID = "#TD-EFU-88412";
  const INSURED_EMAIL = "ali.ahmed@traveldeals.pk";

  function startOfDay(date) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
  }

  function addDays(date, days) {
    const next = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    next.setDate(next.getDate() + days);
    return next;
  }

  function fromISO(value) {
    const parts = String(value || "").split("-").map(Number);
    if (parts.length !== 3 || parts.some((part) => !Number.isFinite(part))) return null;
    const date = new Date(parts[0], parts[1] - 1, parts[2]);
    if (date.getFullYear() !== parts[0] || date.getMonth() !== parts[1] - 1 || date.getDate() !== parts[2]) {
      return null;
    }
    return startOfDay(date);
  }

  function toISO(date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  }

  function differenceInDays(start, end) {
    return Math.round((startOfDay(end) - startOfDay(start)) / 86400000);
  }

  function formatMoney(value) {
    return `PKR ${Number(value).toLocaleString("en-US")}`;
  }

  function parseMoneyParam(value, fallback) {
    if (value === null || value === undefined || value === "") return fallback;
    const parsed = Number(String(value).replace(/[^\d.]/g, ""));
    if (!Number.isFinite(parsed) || parsed <= 0) return fallback;
    return Math.round(parsed);
  }

  function normalizePlanCode(value, fallback) {
    const raw = String(value || "").trim();
    if (!raw) return fallback;
    return raw.startsWith("#") ? raw : `#${raw}`;
  }

  function formatDate(date) {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
  }

  function formatRangeLong(start, end) {
    return `${formatDate(start)} – ${formatDate(end)}`;
  }

  function formatRangeCompact(start, end) {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    if (start.getFullYear() === end.getFullYear() && start.getMonth() === end.getMonth()) {
      return `${start.getDate()}–${end.getDate()} ${months[start.getMonth()]} ${start.getFullYear()}`;
    }
    return formatRangeLong(start, end);
  }

  function parseContext() {
    const params = new URLSearchParams(window.location.search);
    const requestedPlan = String(params.get("plan") || "gold").toLowerCase();
    const planId = PLANS[requestedPlan]
      ? requestedPlan
      : requestedPlan.includes("plat")
        ? "platinum"
        : "gold";
    const base = PLANS[planId];
    const coverMode = String(params.get("coverMode") || "Family").toLowerCase() === "individual" ? "Individual" : "Family";
    const travellers = Math.max(
      1,
      Number(params.get("travellers")) || (coverMode === "Family" ? 3 : 1),
    );
    const fallbackChildren = coverMode === "Family" ? 1 : 0;
    const childrenRaw = params.get("children");
    const children =
      childrenRaw === null || childrenRaw === ""
        ? fallbackChildren
        : Math.max(0, Number(childrenRaw) || 0);
    const start = fromISO(params.get("startDate")) || startOfDay(DEFAULT_START);
    let end = fromISO(params.get("endDate")) || startOfDay(DEFAULT_END);
    if (end <= start) end = addDays(start, 1);
    const computedDays = Math.max(1, differenceInDays(start, end) + 1);
    const days = Math.max(1, Number(params.get("days")) || computedDays);
    const premium = parseMoneyParam(params.get("premium"), base.premium);
    const total = parseMoneyParam(params.get("total"), base.total);
    const plan = {
      ...base,
      name: String(params.get("planName") || base.name).trim() || base.name,
      code: normalizePlanCode(params.get("planCode"), base.code),
      medical: String(params.get("medical") || base.medical).trim() || base.medical,
      premium,
      total,
    };

    return {
      planId,
      plan,
      coverMode,
      travellers,
      children,
      start,
      end,
      days,
    };
  }

  const state = {
    ...parseContext(),
    paymentMethod: "card",
    issued: false,
  };

  const dom = {};

  function cacheDom() {
    dom.backLinks = [...document.querySelectorAll("[data-ins-pay-back]")];
    dom.paymentSections = [...document.querySelectorAll("[data-ins-payment-section]")];
    dom.issuedSections = [...document.querySelectorAll("[data-ins-issued]")];
    dom.methodButtons = [...document.querySelectorAll("[data-ins-method]")];
    dom.methodPanels = [...document.querySelectorAll("[data-ins-method-panel]")];
    dom.branchNotes = [...document.querySelectorAll("[data-ins-branch-note]")];
    dom.termsInputs = [...document.querySelectorAll("[data-ins-terms]")];
    dom.issueButtons = [...document.querySelectorAll("[data-ins-issue-policy]")];
    dom.stepPay = document.querySelector("[data-ins-step-pay]");
    dom.stepCovered = document.querySelector("[data-ins-step-covered]");
  }

  function setTextAll(selector, text) {
    document.querySelectorAll(selector).forEach((element) => {
      element.textContent = text;
    });
  }

  function buildListingUrl() {
    const params = new URLSearchParams({
      plan: state.planId,
      planName: state.plan.name,
      planCode: state.plan.code.replace("#", ""),
      coverMode: state.coverMode,
      travellers: String(state.travellers),
      children: String(state.children),
    });
    return `insurance-listing.html?${params.toString()}`;
  }

  function renderBackLinks() {
    const listingUrl = buildListingUrl();
    dom.backLinks.forEach((link) => {
      link.href = listingUrl;
    });
  }

  function renderFamilyDetails() {
    const isFamily = state.coverMode === "Family";
    document.querySelectorAll("[data-ins-family-detail]").forEach((element) => {
      element.hidden = !isFamily;
    });
    document.querySelectorAll("[data-ins-child-detail]").forEach((element) => {
      element.hidden = !isFamily || state.children < 1;
    });

    const childValue = document.querySelector("[data-ins-child-value]");
    if (childValue) {
      childValue.textContent =
        state.children > 1
          ? `Zayd Ahmed + ${state.children - 1} more`
          : "Zayd Ahmed (EF1029384)";
    }

    const mobileFamily = document.querySelector("[data-ins-mobile-family]");
    if (mobileFamily) {
      mobileFamily.textContent =
        state.children > 1
          ? `Sara Ahmed + ${state.children} children`
          : "Sara & Zayd Ahmed";
    }
  }

  function renderSummary() {
    const plan = state.plan;
    const travellerWord = state.travellers === 1 ? "traveller" : "travellers";
    const planMetaDesktop = `${plan.name} · Worldwide (WW) · ${plan.code}`;
    const planMetaMobile = `${plan.name} · EFU Allianz · ${plan.code}`;
    const datesLong = formatRangeLong(state.start, state.end);
    const datesCompact = formatRangeCompact(state.start, state.end);

    document.title = `Insurance Payment – ${plan.name} – TravelDeals`;
    setTextAll("[data-ins-plan-name]", plan.name);
    setTextAll("[data-ins-plan-code]", plan.code);
    setTextAll("[data-ins-plan-badge]", plan.badge);
    setTextAll("[data-ins-plan-total]", formatMoney(plan.total));
    setTextAll("[data-ins-plan-premium]", formatMoney(plan.premium));
    setTextAll("[data-ins-travellers]", String(state.travellers));
    setTextAll("[data-ins-plan-dates-long]", datesLong);
    setTextAll("[data-ins-issued-dates]", datesLong);
    setTextAll("[data-ins-issued-cert]", CERTIFICATE_ID);
    setTextAll("[data-ins-issued-email]", INSURED_EMAIL);
    setTextAll(
      "[data-ins-traveller-summary]",
      `${state.coverMode} · ${state.travellers} ${state.travellers === 1 ? "traveller" : "travellers"} · Verified against passport`,
    );
    setTextAll(
      "[data-ins-mobile-summary-meta]",
      `Worldwide · ${datesCompact} · ${state.travellers} ${travellerWord}`,
    );
    setTextAll(
      "[data-ins-pay-button-label]",
      `Pay ${formatMoney(plan.total)} & Issue Policy →`,
    );

    document.querySelectorAll('[data-ins-plan-meta="desktop"]').forEach((element) => {
      element.textContent = planMetaDesktop;
    });
    document.querySelectorAll('[data-ins-plan-meta="mobile"]').forEach((element) => {
      element.textContent = planMetaMobile;
    });
    document.querySelectorAll('[data-ins-plan-rating="full"]').forEach((element) => {
      element.textContent = plan.rating;
    });
    document.querySelectorAll('[data-ins-plan-rating="short"]').forEach((element) => {
      element.textContent = plan.shortRating;
    });
  }

  function getBranchNote() {
    return state.paymentMethod === "card"
      ? "Continue to the payment provider to enter your card details securely."
      : "Visit your nearest TravelDeals branch to complete payment and receive your e-policy.";
  }

  function clearErrors() {
    document.querySelectorAll("[data-ins-error]").forEach((error) => {
      error.hidden = true;
      error.textContent = "";
    });
  }

  function syncPaymentMethod() {
    dom.methodButtons.forEach((button) => {
      const active = button.dataset.insMethod === state.paymentMethod;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
    dom.methodPanels.forEach((panel) => {
      panel.hidden = panel.dataset.insMethodPanel !== state.paymentMethod;
    });
    dom.branchNotes.forEach((element) => {
      element.textContent = getBranchNote();
    });
    clearErrors();
  }

  function setPaymentMethod(method) {
    state.paymentMethod = method === "branch" ? "branch" : "card";
    syncPaymentMethod();
  }

  function showError(section, message, focusTarget) {
    const error = section.querySelector("[data-ins-error]");
    if (!error) return;
    error.textContent = message;
    error.hidden = false;
    focusTarget?.focus();
  }

  function markPolicyIssued() {
    dom.paymentSections.forEach((section) => {
      section.hidden = true;
    });
    dom.issuedSections.forEach((section) => {
      section.hidden = false;
    });

    if (dom.stepPay) {
      dom.stepPay.classList.remove("is-active");
      dom.stepPay.classList.add("is-complete");
      const icon = dom.stepPay.querySelector(".ti-pay-step__icon");
      if (icon) icon.textContent = "✓";
    }
    if (dom.stepCovered) {
      dom.stepCovered.classList.add("is-active");
    }

    state.issued = true;
    renderSummary();

    const visibleIssued = dom.issuedSections.find((section) => section.getClientRects().length > 0);
    if (visibleIssued) {
      visibleIssued.setAttribute("tabindex", "-1");
      visibleIssued.focus({ preventScroll: true });
      visibleIssued.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        block: "center",
      });
    }
  }

  function issuePolicy(mode) {
    if (state.issued) return;
    const section = document.querySelector(`[data-ins-payment-section="${mode}"]`);
    if (!section) return;

    const terms = section.querySelector("[data-ins-terms]");
    if (!terms?.checked) {
      showError(
        section,
        "Confirm that the policy details are accurate and agree to the Policy Terms before continuing.",
        terms,
      );
      return;
    }

    if (mode === "desktop" && state.paymentMethod === "branch") {
      const branch = section.querySelector("[data-ins-branch]");
      if (!branch?.value) {
        showError(section, "Select a TravelDeals branch to continue.", branch);
        return;
      }
    }

    markPolicyIssued();
  }

  function bindEvents() {
    dom.methodButtons.forEach((button) => {
      button.addEventListener("click", () => {
        setPaymentMethod(button.dataset.insMethod);
      });
    });
    dom.termsInputs.forEach((checkbox) => {
      checkbox.addEventListener("change", clearErrors);
    });
    dom.issueButtons.forEach((button) => {
      button.addEventListener("click", () => {
        issuePolicy(button.dataset.insIssuePolicy);
      });
    });
  }

  function init() {
    cacheDom();
    bindEvents();
    renderBackLinks();
    syncPaymentMethod();
    renderSummary();
    renderFamilyDetails();
  }

  window.TD_INSURANCE_PAYMENT = {
    getState() {
      return {
        planId: state.planId,
        plan: state.plan,
        coverMode: state.coverMode,
        travellers: state.travellers,
        children: state.children,
        dates: {
          start: toISO(state.start),
          end: toISO(state.end),
        },
        paymentMethod: state.paymentMethod,
        issued: state.issued,
      };
    },
    setPaymentMethod,
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
