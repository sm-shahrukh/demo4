(() => {
  "use strict";

  const PLANS = {
    gold: {
      id: "gold",
      name: "GOLDPLUS International",
      code: "#SP-GOLD-100",
      medical: "USD 50,000",
      premium: "PKR 71,735",
      premiumValue: 71735,
      total: "PKR 83,950",
      totalValue: 83950,
    },
    platinum: {
      id: "platinum",
      name: "PLATINUM International",
      code: "#SP-PLAT-100",
      medical: "USD 100,000",
      premium: "PKR 98,500",
      premiumValue: 98500,
      total: "PKR 112,500",
      totalValue: 112500,
    },
  };

  const state = {
    selectedPlan: "gold",
    coverMode: "Family",
    childCount: 1,
  };

  const dom = {};

  function cacheDom() {
    dom.coverButtons = [...document.querySelectorAll("[data-ins-cover-mode]")];
    dom.mobileCover = document.querySelector("[data-ins-mobile-cover]");
    dom.planCards = [...document.querySelectorAll("[data-ins-plan-card]")];
    dom.mobilePlanCards = [...document.querySelectorAll("[data-ins-mobile-plan-card]")];
    dom.planButtons = [...document.querySelectorAll("[data-ins-select-plan]")];
    dom.paymentLinks = [...document.querySelectorAll("[data-ins-payment-link]")];
    dom.summaryName = document.querySelector("[data-ins-summary-name]");
    dom.summaryCode = document.querySelector("[data-ins-summary-code]");
    dom.summaryInsured = document.querySelector("[data-ins-summary-insured]");
    dom.summaryMedical = document.querySelector("[data-ins-summary-medical]");
    dom.summaryPremium = document.querySelector("[data-ins-summary-premium]");
    dom.summaryTotal = document.querySelector("[data-ins-summary-total]");
    dom.childCountLabel = document.querySelector("[data-ins-child-count]");
    dom.childrenWrap = document.querySelector("[data-ins-children]");
    dom.addChildButton = document.querySelector("[data-ins-add-child]");
    dom.quoteUpdateButton = document.querySelector("[data-ins-quote-update]");
  }

  function getTravellerCount() {
    if (state.coverMode !== "Family") return 1;
    return 2 + state.childCount;
  }

  function buildPaymentUrl(planId) {
    const plan = PLANS[planId] || PLANS[state.selectedPlan];
    const params = new URLSearchParams({
      plan: plan.id,
      planName: plan.name,
      planCode: plan.code.replace("#", ""),
      coverMode: state.coverMode,
      travellers: String(getTravellerCount()),
      children: String(state.coverMode === "Family" ? state.childCount : 0),
      startDate: "2026-12-10",
      endDate: "2026-12-11",
      days: "2",
      medical: plan.medical,
      premium: String(plan.premiumValue),
      total: String(plan.totalValue),
    });
    return `insurance-payment.html?${params.toString()}`;
  }

  function syncSummary() {
    const plan = PLANS[state.selectedPlan] || PLANS.gold;
    if (dom.summaryName) dom.summaryName.textContent = plan.name;
    if (dom.summaryCode) dom.summaryCode.textContent = plan.code;
    if (dom.summaryMedical) dom.summaryMedical.textContent = plan.medical;
    if (dom.summaryPremium) dom.summaryPremium.textContent = plan.premium;
    if (dom.summaryTotal) dom.summaryTotal.textContent = plan.total;

    if (dom.summaryInsured) {
      const count = getTravellerCount();
      dom.summaryInsured.textContent =
        state.coverMode === "Family"
          ? `Family · ${count} traveller(s)`
          : "Individual · 1 traveller";
    }
  }

  function updatePaymentLinks() {
    dom.paymentLinks.forEach((link) => {
      const planId = link.dataset.insPlanChoice || state.selectedPlan;
      const plan = PLANS[planId] || PLANS[state.selectedPlan];
      link.href = buildPaymentUrl(planId);
      if (link.dataset.insPlanChoice) {
        link.setAttribute("aria-label", `Continue with ${plan.name}`);
      }
    });
  }

  function syncCoverMode() {
    dom.coverButtons.forEach((button) => {
      const active = button.dataset.insCoverMode === state.coverMode;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
    if (dom.mobileCover) dom.mobileCover.textContent = state.coverMode;
    syncSummary();
    updatePaymentLinks();
  }

  function syncPlanSelection() {
    dom.planCards.forEach((card) => {
      const selected = card.dataset.insPlanCard === state.selectedPlan;
      card.classList.toggle("is-selected", selected);
      const button = card.querySelector("[data-ins-select-plan]");
      if (button) {
        button.setAttribute("aria-pressed", selected ? "true" : "false");
        button.textContent = selected ? "✓ Plan selected" : "Select plan";
      }
    });
    dom.mobilePlanCards.forEach((card) => {
      card.classList.toggle(
        "is-selected",
        card.dataset.insMobilePlanCard === state.selectedPlan,
      );
    });
    syncSummary();
    updatePaymentLinks();
  }

  function selectPlan(planId) {
    if (!PLANS[planId]) return;
    state.selectedPlan = planId;
    syncPlanSelection();
  }

  function syncChildState() {
    if (dom.childCountLabel) {
      dom.childCountLabel.textContent = `${state.childCount} of 3 children added`;
    }
    if (dom.addChildButton) {
      dom.addChildButton.disabled = state.childCount >= 3;
    }
    syncSummary();
    updatePaymentLinks();
  }

  function createChildField(labelText, placeholder, isMono = false) {
    const label = document.createElement("label");
    label.className = "ti-field";

    const caption = document.createElement("span");
    caption.textContent = labelText;

    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = placeholder;
    if (isMono) input.className = "ti-mono";

    label.append(caption, input);
    return label;
  }

  function addChildRow() {
    if (state.childCount >= 3 || !dom.childrenWrap) return;
    state.childCount += 1;

    const row = document.createElement("div");
    row.className = "ti-family-row ti-family-row--new";
    row.dataset.insChildRow = "";
    row.append(
      createChildField(`Child ${state.childCount} Full name`, "Child name"),
      createChildField("Date of birth", "DD MMM YYYY"),
      createChildField("Passport number", "Passport", true),
    );
    dom.childrenWrap.append(row);
    syncChildState();
    row.querySelector("input")?.focus({ preventScroll: true });
  }

  function handleQuoteUpdate() {
    if (!dom.quoteUpdateButton) return;
    const button = dom.quoteUpdateButton;
    const original = button.dataset.originalLabel || button.textContent.trim();
    button.dataset.originalLabel = original;
    button.textContent = "Updated";
    button.setAttribute("aria-label", "Quote updated");
    syncSummary();
    updatePaymentLinks();
    window.setTimeout(() => {
      button.textContent = original;
      button.removeAttribute("aria-label");
    }, 1200);
  }

  function bindEvents() {
    dom.coverButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const mode = button.dataset.insCoverMode;
        if (mode !== "Individual" && mode !== "Family") return;
        state.coverMode = mode;
        syncCoverMode();
      });
    });

    dom.planButtons.forEach((button) => {
      button.addEventListener("click", () => {
        selectPlan(button.dataset.insSelectPlan);
      });
    });

    if (dom.addChildButton) {
      dom.addChildButton.addEventListener("click", addChildRow);
    }
    if (dom.quoteUpdateButton) {
      dom.quoteUpdateButton.addEventListener("click", handleQuoteUpdate);
    }
  }

  function init() {
    cacheDom();
    bindEvents();
    syncCoverMode();
    syncPlanSelection();
    syncChildState();
  }

  window.TD_INSURANCE_LISTING = {
    getState() {
      return {
        ...state,
        travellers: getTravellerCount(),
        plan: PLANS[state.selectedPlan],
        paymentUrl: buildPaymentUrl(state.selectedPlan),
      };
    },
    selectPlan,
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
