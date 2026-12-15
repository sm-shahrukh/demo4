(() => {
  "use strict";

  const PROCESS_DELAY = 1000;
  const SUCCESS_DELAY = 1600;

  const FLOWS = {
    umrah: {
      title: "Confirming Payment – Umrah – TravelDeals",
      successTitle: "Payment Confirmed – Umrah – TravelDeals",
      description:
        "Please keep this window open while we verify your payment and prepare your Umrah booking.",
      successDescription:
        "Your Umrah booking is confirmed. Redirecting you to your booking details.",
      target: "umrah-booking-details.html",
      defaultAmount: 247500,
    },
    hotel: {
      title: "Confirming Payment – Hotel – TravelDeals",
      successTitle: "Payment Confirmed – Hotel – TravelDeals",
      description:
        "Please keep this window open while we verify your payment and prepare your hotel booking.",
      successDescription:
        "Your hotel payment is confirmed. Redirecting you to your hotel booking details.",
      target: "hotel-booking-details.html",
      defaultAmount: 59296,
    },
  };

  const flowName = document.body.dataset.paymentFlow === "hotel" ? "hotel" : "umrah";
  const flow = FLOWS[flowName];
  const params = new URLSearchParams(window.location.search);

  const state = {
    success: false,
    redirectTimer: 0,
  };

  const dom = {};

  function cacheDom() {
    dom.card = document.querySelector("[data-payment-card]");
    dom.eyebrow = document.querySelector("[data-payment-eyebrow]");
    dom.title = document.querySelector("[data-payment-title]");
    dom.descriptions = [...document.querySelectorAll("[data-payment-description]")];
    dom.steps = [...document.querySelectorAll(".tpl-step")];
    dom.note = document.querySelector("[data-payment-note]");
    dom.amount = document.querySelector("[data-payment-amount]");
    dom.cta = document.querySelector("[data-payment-cta]");
    dom.ctaLabel = document.querySelector("[data-payment-cta-label]");
  }

  function formatMoney(value) {
    return `PKR ${Number(value).toLocaleString("en-US")}`;
  }

  function getAmount() {
    const requestedTotal = Number(params.get("total"));
    if (Number.isFinite(requestedTotal) && requestedTotal > 0) return requestedTotal;

    if (flowName === "hotel") {
      const price = Number(params.get("price"));
      const nights = Math.max(1, Number(params.get("nights")) || 1);
      const rooms = Math.max(1, Number(params.get("rooms")) || 1);
      if (Number.isFinite(price) && price > 0) return price * nights * rooms;
      return params.get("hotel") === "avari" ? 75893 : flow.defaultAmount;
    }

    return flow.defaultAmount;
  }

  function buildTargetUrl() {
    const target = new URL(flow.target, window.location.href);
    const nextParams = new URLSearchParams(window.location.search);
    nextParams.delete("paid");
    nextParams.set("status", "paid");
    target.search = nextParams.toString();
    return target.toString();
  }

  function setText(element, text) {
    if (element) element.textContent = text;
  }

  function completePayment() {
    state.success = true;
    dom.card.classList.add("is-success");
    dom.card.dataset.state = "success";
    document.title = flow.successTitle;

    setText(dom.eyebrow, "PAYMENT SUCCESSFUL");
    setText(dom.title, "Payment confirmed");
    dom.descriptions.forEach((description) => {
      description.textContent = flow.successDescription;
    });
    dom.steps.forEach((step) => {
      step.classList.add("is-complete");
    });
    setText(dom.note, "Payment successful · ");

    dom.cta.href = buildTargetUrl();
    dom.cta.setAttribute("aria-disabled", "false");
    dom.cta.removeAttribute("tabindex");
    dom.cta.classList.add("is-ready");
    setText(dom.ctaLabel, "View Confirmed Booking");

    window.clearTimeout(state.redirectTimer);
    state.redirectTimer = window.setTimeout(() => {
      window.location.assign(buildTargetUrl());
    }, SUCCESS_DELAY);
  }

  function init() {
    cacheDom();

    document.title = flow.title;
    dom.card.dataset.state = "processing";
    dom.descriptions.forEach((description) => {
      description.textContent = flow.description;
    });
    setText(dom.amount, formatMoney(getAmount()));

    const targetUrl = buildTargetUrl();
    dom.cta.href = targetUrl;
    dom.cta.setAttribute("aria-disabled", "true");
    dom.cta.setAttribute("tabindex", "-1");
    dom.cta.addEventListener("click", (event) => {
      if (!state.success) event.preventDefault();
    });

    window.setTimeout(completePayment, PROCESS_DELAY);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
