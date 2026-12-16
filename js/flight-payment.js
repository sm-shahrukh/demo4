(() => {
  "use strict";

  const KNOWN_AIRPORTS = {
    ISB: "Islamabad",
    DXB: "Dubai",
    JED: "Jeddah",
    IST: "Istanbul",
    KHI: "Karachi",
    LHE: "Lahore",
    DOH: "Doha",
    MLE: "Maldives",
  };

  const AIRLINE_LOGOS = {
    emirates: `<svg viewBox="0 0 36 36" aria-hidden="true"><rect width="36" height="36" rx="8" fill="#D71921"></rect><path d="M8 22 C11 13, 18 11, 27 12 C22 15, 21 19, 26 22 C20 22, 16 19, 13 22 Z" fill="#FFFFFF"></path><circle cx="26" cy="10" r="2" fill="#F5B700"></circle></svg>`,
    flydubai: `<svg viewBox="0 0 36 36" aria-hidden="true"><rect width="36" height="36" rx="7" fill="#0073CF"></rect><path d="M7 24 L26 11 L21 24 Z" fill="#F58220"></path><circle cx="13" cy="13" r="3" fill="#FFFFFF"></circle></svg>`,
    saudia: `<svg viewBox="0 0 36 36" aria-hidden="true"><rect width="36" height="36" rx="7" fill="#006C35"></rect><path d="M10 24 L26 12 M18 9 L18 25" stroke="#F5B700" stroke-width="2.2" stroke-linecap="round"></path></svg>`,
  };

  const FLIGHT_VIEWS = {
    ek: {
      key: "ek",
      title: "Emirates EK 613",
      airlineLabel: "Emirates",
      termsAirline: "Emirates",
      logoKey: "emirates",
      defaultFrom: ["ISB", "Islamabad"],
      defaultTo: ["DXB", "Dubai"],
      fromTerminal: "T1",
      toTerminal: "T3",
      outTime: "08:30",
      inTime: "11:10",
      duration: "3h 40m",
      baggage: "7 kg Cabin + 30 kg Checked",
    },
    rt: {
      key: "rt",
      title: "flydubai FZ 338 + QR 632",
      airlineLabel: "flydubai and Qatar Airways",
      termsAirline: "flydubai and Qatar Airways",
      logoKey: "flydubai",
      defaultFrom: ["ISB", "Islamabad"],
      defaultTo: ["DXB", "Dubai"],
      fromTerminal: "T1",
      toTerminal: "T2",
      outTime: "12:00",
      inTime: "14:40",
      duration: "3h 40m",
      baggage: "7 kg Cabin + 20 kg Checked",
    },
    mc: {
      key: "mc",
      title: "Multi-city · 3 Segments",
      airlineLabel: "Emirates, Qatar Airways and Turkish Airlines",
      termsAirline: "Emirates, Qatar Airways and Turkish Airlines",
      logoKey: "emirates",
      defaultFrom: ["ISB", "Islamabad"],
      defaultTo: ["IST", "Istanbul"],
      fromTerminal: "T1",
      toTerminal: "T1",
      outTime: "08:30",
      inTime: "23:45",
      duration: "3 Segments",
      baggage: "7 kg Cabin + 30 kg All Legs",
    },
    sv: {
      key: "sv",
      title: "Saudia SV 723",
      airlineLabel: "Saudia",
      termsAirline: "Saudia",
      logoKey: "saudia",
      defaultFrom: ["ISB", "Islamabad"],
      defaultTo: ["JED", "Jeddah"],
      fromTerminal: "T1",
      toTerminal: "T1",
      outTime: "14:15",
      inTime: "18:10",
      duration: "4h 55m",
      baggage: "7 kg Cabin + 40 kg Checked",
    },
  };

  const METHOD_META = {
    card: {
      desktopTitle: "Pay with credit or debit card",
      mobileTitle: "Pay with credit or debit card",
      desc: "Visa, Mastercard, UnionPay, and American Express supported with 3D Secure OTP verification.",
    },
    bank: {
      desktopTitle: "Pay via IBFT / Raast bank transfer",
      mobileTitle: "Pay via IBFT / Raast",
      desc: "Transfer the amount to TravelDeals and receive your PNR after payment verification.",
    },
    wallet: {
      desktopTitle: "Pay with JazzCash / Easypaisa",
      mobileTitle: "Pay with JazzCash / Easypaisa",
      desc: "Approve the payment request on your mobile wallet to issue your e-ticket instantly.",
    },
    branch: {
      desktopTitle: "Pay at nearest TravelDeals branch",
      mobileTitle: "Pay at nearest TravelDeals branch",
      desc: "Reserve your fare now and complete payment at any TravelDeals office.",
    },
  };

  const state = {
    context: null,
    flight: null,
    methods: { desktop: "card", mobile: "card" },
    discount: 0,
    promoCode: "",
    promoApplied: false,
    promoMessage: "",
    secondsRemaining: 1125,
    timerId: 0,
    processing: false,
    card: {
      number: "4532 8810 2944 4242",
      name: "ALI KHAN",
      expiry: "12/29",
    },
  };

  const dom = {};

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function pad2(value) {
    return String(value).padStart(2, "0");
  }

  function formatPKR(value) {
    return `PKR ${Math.round(Number(value) || 0).toLocaleString("en-US")}`;
  }

  function parseAirport(value, fallbackCode, fallbackCity) {
    const raw = String(value || "").trim();
    const parenthesized = raw.match(/\(([A-Za-z]{3})\)/);
    const trailingUpper = raw.match(/\b([A-Z]{3})\s*$/);
    const rawCode =
      parenthesized?.[1] ||
      trailingUpper?.[1] ||
      (raw.length === 3 ? raw : "") ||
      fallbackCode;
    const code = rawCode.toUpperCase();
    const withoutCode = raw
      .replace(/\([^)]*\)/g, "")
      .replace(/\b[A-Z]{3}\s*$/, "")
      .trim();
    const city =
      withoutCode && withoutCode.toUpperCase() !== code
        ? withoutCode
        : KNOWN_AIRPORTS[code] || fallbackCity;
    return { city, code };
  }

  function resolveFlightKey(params) {
    const id = String(params.get("flightId") || "").toLowerCase();
    if (FLIGHT_VIEWS[id]) return id;
    const label = String(params.get("flight") || "").toUpperCase();
    if (label.includes("FZ") || label.includes("QR")) return "rt";
    if (label.includes("MULTI") || label.includes("DOH")) return "mc";
    if (label.includes("SV") || label.includes("SAUDIA")) return "sv";
    return "ek";
  }

  function parseContext() {
    const params = new URLSearchParams(window.location.search);
    const hasContext = [...params.keys()].length > 0;
    const flightKey = resolveFlightKey(params);
    const view = FLIGHT_VIEWS[flightKey] || FLIGHT_VIEWS.ek;
    const passengerValue =
      params.get("passengers") || params.get("travelers") || "";
    const passengerMatch = passengerValue.match(/\d+/);
    const passengerCount = hasContext
      ? Math.max(1, Math.min(6, passengerMatch ? Number(passengerMatch[0]) : 1))
      : 2;
    const seatsRaw = params.get("seats");
    const addonsRaw = params.get("addons");
    const seats = hasContext
      ? (seatsRaw || "")
          .split(",")
          .map((seat) => seat.trim())
          .filter(Boolean)
      : ["7E", "7D"];
    const addons = hasContext
      ? (addonsRaw || "")
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean)
      : [];
    const tripRaw = String(params.get("trip") || "oneway")
      .toLowerCase()
      .replace(/[\s_-]/g, "");
    const trip =
      tripRaw === "roundtrip"
        ? "roundtrip"
        : tripRaw === "multicity"
          ? "multicity"
          : "oneway";

    let from = parseAirport(
      params.get("from"),
      view.defaultFrom[0],
      view.defaultFrom[1],
    );
    let to = parseAirport(params.get("to"), view.defaultTo[0], view.defaultTo[1]);
    if (flightKey === "mc" || flightKey === "sv") {
      from = parseAirport(
        params.get("from"),
        view.defaultFrom[0],
        view.defaultFrom[1],
      );
      to = { city: view.defaultTo[1], code: view.defaultTo[0] };
    }

    let base;
    let tax;
    let fare;
    let extras;
    let total;
    if (!hasContext) {
      base = 130500;
      tax = 18500;
      fare = 149000;
      extras = 5000;
      total = 154000;
    } else {
      fare =
        Number(params.get("fare")) ||
        Number(params.get("price")) ||
        149000;
      base = Number(params.get("base")) || 0;
      tax = Number(params.get("tax")) || 0;
      extras = Number(params.get("extras")) || 0;
      total = Number(params.get("total")) || fare + extras;
    }

    return {
      params,
      hasContext,
      flightKey,
      from,
      to,
      departISO: params.get("depart") || "2026-11-24",
      trip,
      passengerCount,
      seats,
      addons,
      base,
      tax,
      fare,
      extras,
      total,
    };
  }

  function getSeatLabel() {
    return state.context.seats.length
      ? state.context.seats.join(" & ")
      : "—";
  }

  function getExtrasLabel() {
    const seatLabel = getSeatLabel();
    return state.context.addons.length
      ? `Seats ${seatLabel} & add-ons`
      : `Seats (${seatLabel})`;
  }

  function getSelectedSeatsLine() {
    const seatLabel = getSeatLabel();
    const suffix = state.context.addons.length ? " + add-ons" : "";
    return `${seatLabel}${suffix} (${formatPKR(state.context.extras)})`;
  }

  function getFarePassengerLabel() {
    if (!state.context.hasContext) return "1 Adult + 1 Child";
    const count = state.context.passengerCount;
    return `${count} Adult${count === 1 ? "" : "s"}`;
  }

  function getFinalTotal() {
    return Math.max(0, state.context.total - state.discount);
  }

  function cacheDom() {
    dom.desktopForm = document.querySelector('[data-fp-form="desktop"]');
    dom.mobileForm = document.querySelector('[data-fp-form="mobile"]');
    dom.forms = [dom.desktopForm, dom.mobileForm].filter(Boolean);
    dom.methodButtons = [...document.querySelectorAll("[data-fp-method]")];
    dom.methodPanels = [
      ...document.querySelectorAll("[data-fp-method-panel]"),
    ];
    dom.methodTitles = [
      ...document.querySelectorAll("[data-fp-method-title]"),
    ];
    dom.methodDescs = [
      ...document.querySelectorAll("[data-fp-method-desc]"),
    ];
    dom.promoInputs = [
      ...document.querySelectorAll("[data-fp-promo-input]"),
    ];
    dom.promoButtons = [
      ...document.querySelectorAll("[data-fp-promo-apply]"),
    ];
    dom.promoStatuses = [
      ...document.querySelectorAll("[data-fp-promo-status]"),
    ];
    dom.backLinks = [...document.querySelectorAll("[data-fp-back]")];
    dom.editLinks = [...document.querySelectorAll("[data-fp-edit]")];
    dom.airlineMarks = [
      ...document.querySelectorAll("[data-fp-airline-mark]"),
    ];
    dom.airlineTerms = [
      ...document.querySelectorAll("[data-fp-airline-terms]"),
    ];
    dom.timers = [...document.querySelectorAll("[data-fp-timer]")];
    dom.breakdowns = [...document.querySelectorAll("[data-fp-breakdown]")];
    dom.totals = [...document.querySelectorAll("[data-fp-total]")];
    dom.cardNumberPreviews = [
      ...document.querySelectorAll("[data-fp-card-number]"),
    ];
    dom.cardNamePreviews = [
      ...document.querySelectorAll("[data-fp-card-name]"),
    ];
    dom.cardExpiryPreviews = [
      ...document.querySelectorAll("[data-fp-card-expiry]"),
    ];
    dom.liveStatus = document.querySelector("[data-fp-live-status]");
  }

  function buildAncillaryUrl() {
    if (!state.context.hasContext) return "flight-ancillary.html";
    return `flight-ancillary.html?${state.context.params.toString()}`;
  }

  function buildBookingUrl() {
    if (!state.context.hasContext) return "flight-booking.html";
    return `flight-booking.html?${state.context.params.toString()}`;
  }

  function renderSummary() {
    const context = state.context;
    const flight = state.flight;
    const passengerNames = Array.from(
      { length: context.passengerCount },
      (_, index) => ["Ali Khan", "Ayesha Khan"][index] || `Traveller ${index + 1}`,
    );
    const travellersLine = passengerNames
      .map((name, index) => {
        const seat = context.seats[index];
        return seat ? `${name} (${seat})` : name;
      })
      .join(" · ");

    document.title = `${flight.title} · Vault Checkout – TravelDeals`;

    document.querySelectorAll("[data-fp-flight-title]").forEach((element) => {
      element.textContent = flight.title;
    });
    dom.airlineMarks.forEach((mark) => {
      mark.innerHTML =
        AIRLINE_LOGOS[flight.logoKey] || AIRLINE_LOGOS.emirates;
      mark.setAttribute("aria-label", flight.airlineLabel);
    });
    dom.airlineTerms.forEach((element) => {
      element.textContent = flight.termsAirline;
    });

    document.querySelectorAll("[data-fp-from-code]").forEach((element) => {
      element.textContent = context.from.code;
    });
    document.querySelectorAll("[data-fp-from-time]").forEach((element) => {
      element.textContent = flight.outTime;
    });
    document
      .querySelectorAll("[data-fp-from-city-desktop]")
      .forEach((element) => {
        element.textContent = `${context.from.city} (${flight.fromTerminal})`;
      });
    document
      .querySelectorAll("[data-fp-from-city-mobile]")
      .forEach((element) => {
        element.textContent = context.from.city;
      });

    document.querySelectorAll("[data-fp-to-code]").forEach((element) => {
      element.textContent = context.to.code;
    });
    document.querySelectorAll("[data-fp-to-time]").forEach((element) => {
      element.textContent = flight.inTime;
    });
    document
      .querySelectorAll("[data-fp-to-city-desktop]")
      .forEach((element) => {
        element.textContent = `${context.to.city} (${flight.toTerminal})`;
      });
    document.querySelectorAll("[data-fp-to-city-mobile]").forEach((element) => {
      element.textContent = context.to.city;
    });
    document.querySelectorAll("[data-fp-duration]").forEach((element) => {
      element.textContent = flight.duration;
    });

    document
      .querySelectorAll("[data-fp-travellers-line]")
      .forEach((element) => {
        element.textContent = travellersLine;
      });
    document.querySelectorAll("[data-fp-baggage-line]").forEach((element) => {
      element.textContent = flight.baggage;
    });
    document.querySelectorAll("[data-fp-seats-line]").forEach((element) => {
      element.textContent = getSelectedSeatsLine();
    });

    dom.backLinks.forEach((link) => {
      link.href = buildAncillaryUrl();
    });
    dom.editLinks.forEach((link) => {
      link.href = buildBookingUrl();
    });

    renderBreakdowns();
    renderMethod("desktop");
    renderMethod("mobile");
    updateCardPreview();
  }

  function createSummaryRow(label, value, className = "") {
    const row = document.createElement("div");
    row.className = `fp-sum-row${className ? ` ${className}` : ""}`;
    const labelElement = document.createElement("span");
    labelElement.textContent = label;
    const valueElement = document.createElement("span");
    valueElement.textContent = value;
    row.append(labelElement, valueElement);
    return row;
  }

  function createTotalRow(total) {
    const row = document.createElement("div");
    row.className = "fp-sum-row fp-sum-row--total";
    const label = document.createElement("span");
    label.textContent = "Total amount";
    const value = document.createElement("strong");
    value.dataset.fpTotal = "";
    value.textContent = formatPKR(total);
    row.append(label, value);
    return row;
  }

  function appendBreakdown(container, rows, total) {
    container.replaceChildren();
    rows.forEach((row) => {
      const className = row.discount ? "fp-sum-row--discount" : "";
      container.append(
        createSummaryRow(row.label, row.value, className),
      );
    });
    container.append(createTotalRow(total));
  }

  function renderBreakdowns() {
    const context = state.context;
    const finalTotal = getFinalTotal();
    const seatLabel = getSeatLabel();
    const extrasLabel = getExtrasLabel();

    dom.breakdowns.forEach((container) => {
      const mode = container.dataset.fpBreakdown;
      const rows = [];

      if (mode === "desktop") {
        if (!context.hasContext) {
          rows.push(
            {
              label: "Base fare (1 Adult + 1 Child)",
              value: formatPKR(context.base),
            },
            {
              label: "Airport taxes & carrier fees",
              value: formatPKR(context.tax),
            },
            {
              label: "Seats (7E & 7D)",
              value: formatPKR(context.extras),
            },
          );
        } else {
          if (context.base > 0 && context.tax > 0) {
            rows.push(
              {
                label: `Base fare (${getFarePassengerLabel()})`,
                value: formatPKR(context.base),
              },
              {
                label: "Airport taxes & carrier fees",
                value: formatPKR(context.tax),
              },
            );
            const packageUpgrade = Math.max(
              0,
              context.fare - context.base - context.tax,
            );
            if (packageUpgrade > 0) {
              rows.push({
                label: "Fare package upgrade",
                value: formatPKR(packageUpgrade),
              });
            }
          } else {
            rows.push({
              label: "Base fare + taxes",
              value: formatPKR(context.fare),
            });
          }
          rows.push({
            label: extrasLabel,
            value: formatPKR(context.extras),
          });
        }
      } else {
        rows.push({
          label: "Base + Taxes",
          value: formatPKR(context.fare),
        });
        rows.push({
          label: extrasLabel,
          value: formatPKR(context.extras),
        });
      }

      if (state.discount > 0) {
        rows.push({
          label: "Promo / wallet credit",
          value: `- ${formatPKR(state.discount)}`,
          discount: true,
        });
      }

      appendBreakdown(container, rows, finalTotal);
    });

    dom.totals = [...document.querySelectorAll("[data-fp-total]")];
    dom.totals.forEach((element) => {
      element.textContent = formatPKR(finalTotal);
    });
    updatePayButtons();
  }

  function updatePayButtons() {
    if (state.processing) return;
    const finalTotal = getFinalPrice();
    dom.forms.forEach((form) => {
      const mode = form.dataset.fpForm;
      const button = form.querySelector("[data-fp-pay]");
      if (!button) return;
      button.textContent =
        mode === "desktop"
          ? `Pay ${formatPKR(finalTotal)} Securely →`
          : `Pay ${formatPKR(finalTotal)} →`;
    });
  }

  function getFinalPrice() {
    return getFinalTotal();
  }

  function renderMethod(mode) {
    const form = mode === "desktop" ? dom.desktopForm : dom.mobileForm;
    if (!form) return;
    const method = state.methods[mode] || "card";
    const meta = METHOD_META[method] || METHOD_META.card;

    form.querySelectorAll("[data-fp-method]").forEach((button) => {
      const active = button.dataset.fpMethod === method;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
    form.querySelectorAll("[data-fp-method-panel]").forEach((panel) => {
      panel.hidden = panel.dataset.fpMethodPanel !== method;
    });
    form
      .querySelectorAll(`[data-fp-method-title="${mode}"]`)
      .forEach((element) => {
        element.textContent =
          mode === "desktop" ? meta.desktopTitle : meta.mobileTitle;
      });
    form
      .querySelectorAll(`[data-fp-method-desc="${mode}"]`)
      .forEach((element) => {
        element.textContent = meta.desc;
      });
  }

  function renderPromo() {
    dom.promoInputs.forEach((input) => {
      if (state.promoApplied) input.value = state.promoCode;
    });
    dom.promoButtons.forEach((button) => {
      button.textContent = state.promoApplied ? "Applied" : "Apply";
      button.setAttribute(
        "aria-pressed",
        state.promoApplied ? "true" : "false",
      );
    });
    dom.promoStatuses.forEach((status) => {
      status.textContent = state.promoMessage;
      status.hidden = !state.promoMessage;
    });
  }

  function applyPromo(rawValue) {
    const code = String(rawValue || "").trim().toUpperCase();
    if (code === "FLY2026") {
      state.promoApplied = true;
      state.promoCode = code;
      state.discount = 2500;
      state.promoMessage = "FLY2026 applied · PKR 2,500 wallet credit.";
    } else if (!code) {
      state.promoApplied = false;
      state.promoCode = "";
      state.discount = 0;
      state.promoMessage = "Enter promo code FLY2026.";
    } else {
      state.promoApplied = false;
      state.promoCode = "";
      state.discount = 0;
      state.promoMessage = "This promo code is not valid.";
    }
    renderPromo();
    renderBreakdowns();
    if (dom.liveStatus) dom.liveStatus.textContent = state.promoMessage;
  }

  function formatPreviewCardNumber(value) {
    const digits = String(value || "").replace(/\D/g, "");
    if (digits.length >= 4) {
      return `${digits.slice(0, 4)} •••• •••• ${digits.slice(-4)}`;
    }
    return "•••• •••• •••• ••••";
  }

  function updateCardPreview() {
    const number = formatPreviewCardNumber(state.card.number);
    const name =
      String(state.card.name || "").trim().toUpperCase() || "ALI KHAN";
    const expiry = String(state.card.expiry || "").trim() || "12/29";
    dom.cardNumberPreviews.forEach((element) => {
      element.textContent = number;
    });
    dom.cardNamePreviews.forEach((element) => {
      element.textContent = name;
    });
    dom.cardExpiryPreviews.forEach((element) => {
      element.textContent = expiry;
    });
  }

  function clearFormErrors(form) {
    form.querySelectorAll(".is-invalid").forEach((field) => {
      field.classList.remove("is-invalid");
      field.removeAttribute("aria-invalid");
    });
    const errorBox = form.querySelector("[data-fp-error]");
    if (errorBox) {
      errorBox.hidden = true;
      errorBox.textContent = "";
    }
  }

  function clearFieldError(field) {
    if (!field?.classList) return;
    field.classList.remove("is-invalid");
    field.removeAttribute("aria-invalid");
  }

  function fieldMessage(field) {
    const key = field.dataset.fpField;
    if (key === "cardNumber") return "Enter a valid 16-digit card number.";
    if (key === "cardName") return "Enter the cardholder name.";
    if (key === "expiry") return "Enter a valid expiry date in MM/YY format.";
    if (key === "cvv") return "Enter a valid CVV.";
    if (key === "billingAddress" || key === "billingStreet" || key === "billingCity") {
      return "Enter your billing address.";
    }
    if (key === "walletNumber") {
      return "Enter a valid mobile wallet number.";
    }
    return "Complete the required payment details.";
  }

  function validateField(field) {
    const value = String(field.value || "").trim();
    if (!value) return false;
    const key = field.dataset.fpField;
    if (key === "cardNumber") {
      return value.replace(/\D/g, "").length === 16;
    }
    if (key === "cardName") return value.length >= 2;
    if (key === "expiry") return /^(0[1-9]|1[0-2])\/\d{2}$/.test(value);
    if (key === "cvv") return /^\d{3,4}$/.test(value);
    if (key === "walletNumber") {
      return value.replace(/\D/g, "").length >= 10;
    }
    return true;
  }

  function validateForm(form) {
    clearFormErrors(form);
    const mode = form.dataset.fpForm;
    const method = state.methods[mode] || "card";
    const fields = [
      ...form.querySelectorAll("[data-fp-field]"),
    ].filter((field) => field.getClientRects().length > 0);
    const invalid = [];
    let firstMessage = "";

    const relevantFields =
      method === "card"
        ? fields
        : method === "wallet"
          ? fields.filter((field) => field.dataset.fpField === "walletNumber")
          : [];

    relevantFields.forEach((field) => {
      if (validateField(field)) return;
      field.classList.add("is-invalid");
      field.setAttribute("aria-invalid", "true");
      invalid.push(field);
      if (!firstMessage) firstMessage = fieldMessage(field);
    });

    const terms = form.querySelector("[data-fp-terms]");
    if (terms && !terms.checked) {
      invalid.push(terms);
      if (!firstMessage) {
        firstMessage =
          "Please agree to the fare conditions and privacy policy.";
      }
    }

    if (invalid.length) {
      const errorBox = form.querySelector("[data-fp-error]");
      if (errorBox) {
        errorBox.textContent = firstMessage;
        errorBox.hidden = false;
      }
      if (dom.liveStatus) dom.liveStatus.textContent = firstMessage;
      invalid[0].focus({ preventScroll: false });
      return false;
    }
    return true;
  }

  function buildConfirmationUrl(method) {
    const context = state.context;
    const params = new URLSearchParams();
    if (context.hasContext) {
      for (const [key, value] of context.params) {
        params.set(key, value);
      }
    } else {
      params.set("flight", state.flight.title);
      params.set("flightId", context.flightKey);
      params.set("trip", context.trip);
      params.set(
        "from",
        `${context.from.city} (${context.from.code})`,
      );
      params.set("to", `${context.to.city} (${context.to.code})`);
      params.set("depart", context.departISO);
      params.set("travelers", String(context.passengerCount));
      params.set("passengers", String(context.passengerCount));
      params.set("base", String(context.base));
      params.set("tax", String(context.tax));
      params.set("fare", String(context.fare));
      params.set("extras", String(context.extras));
      params.set("seats", context.seats.join(","));
      params.set("addons", context.addons.join(","));
    }
    const finalTotal = getFinalPrice();
    params.set("paymentMethod", method);
    params.set("promoCode", state.promoApplied ? state.promoCode : "");
    params.set("discount", String(state.discount));
    params.set("amountPaid", String(finalTotal));
    params.set("total", String(finalTotal));
    params.set("status", "paid");
    params.set("step", "confirmation");
    return `confirm-flight.html?${params.toString()}`;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (state.processing) return;
    if (!validateForm(form)) return;

    const mode = form.dataset.fpForm;
    const method = state.methods[mode] || "card";
    const button = form.querySelector("[data-fp-pay]");
    state.processing = true;
    if (button) {
      button.disabled = true;
      button.setAttribute("aria-busy", "true");
      button.innerHTML =
        '<span class="fp-spinner" aria-hidden="true"></span><span>Processing payment...</span>';
    }
    if (dom.liveStatus) {
      dom.liveStatus.textContent = "Processing payment securely...";
    }

    window.setTimeout(() => {
      const url = buildConfirmationUrl(method);
      const finalTotal = getFinalPrice();
      sessionStorage.setItem("travelDealsPaymentAttempt", "complete");
      const completeEvent = new CustomEvent("flight-payment-complete", {
        bubbles: true,
        cancelable: true,
        detail: {
          url,
          method,
          discount: state.discount,
          total: finalTotal,
        },
      });
      if (form.dispatchEvent(completeEvent)) {
        window.location.assign(url);
        return;
      }
      state.processing = false;
      if (button) {
        button.disabled = false;
        button.removeAttribute("aria-busy");
      }
      updatePayButtons();
    }, 1200);
  }

  function renderTimer() {
    const minutes = pad2(Math.floor(state.secondsRemaining / 60));
    const seconds = pad2(state.secondsRemaining % 60);
    dom.timers.forEach((timer) => {
      timer.textContent = `${minutes}:${seconds}`;
    });
  }

  function startTimer() {
    renderTimer();
    window.clearInterval(state.timerId);
    state.timerId = window.setInterval(() => {
      if (state.secondsRemaining <= 0) {
        window.clearInterval(state.timerId);
        if (dom.liveStatus) {
          dom.liveStatus.textContent =
            "Fare hold timer has expired. Refresh the page to restart.";
        }
        return;
      }
      state.secondsRemaining -= 1;
      renderTimer();
    }, 1000);
  }

  function bindEvents() {
    dom.methodButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const form = button.closest("[data-fp-form]");
        if (!form) return;
        const mode = form.dataset.fpForm;
        state.methods[mode] = button.dataset.fpMethod || "card";
        clearFormErrors(form);
        renderMethod(mode);
      });
    });

    dom.forms.forEach((form) => {
      form.addEventListener("submit", handleSubmit);
      form.addEventListener("input", (event) => {
        const target = event.target;
        if (target.matches("[data-fp-field]")) {
          clearFieldError(target);
          const field = target.dataset.fpField;
          if (field === "cardNumber") state.card.number = target.value;
          if (field === "cardName") state.card.name = target.value;
          if (field === "expiry") state.card.expiry = target.value;
          if (
            field === "cardNumber" ||
            field === "cardName" ||
            field === "expiry"
          ) {
            updateCardPreview();
          }
          document
            .querySelectorAll(`[data-fp-field="${field}"]`)
            .forEach((other) => {
              if (other !== target) other.value = target.value;
            });
        }
        if (!form.querySelector(".is-invalid")) {
          const errorBox = form.querySelector("[data-fp-error]");
          if (errorBox) errorBox.hidden = true;
        }
      });
      form.addEventListener("change", (event) => {
        if (event.target.matches(".is-invalid, [data-fp-terms]")) {
          clearFieldError(event.target);
          if (!form.querySelector(".is-invalid")) {
            const errorBox = form.querySelector("[data-fp-error]");
            if (errorBox) errorBox.hidden = true;
          }
        }
      });
    });

    dom.promoButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const form = button.closest("[data-fp-form]");
        const input = form?.querySelector("[data-fp-promo-input]");
        applyPromo(input?.value || "");
      });
    });

    dom.promoInputs.forEach((input) => {
      input.addEventListener("keydown", (event) => {
        if (event.key !== "Enter") return;
        event.preventDefault();
        applyPromo(input.value);
      });
    });
  }

  function init() {
    state.context = parseContext();
    state.flight =
      FLIGHT_VIEWS[state.context.flightKey] || FLIGHT_VIEWS.ek;
    cacheDom();
    renderSummary();
    renderPromo();
    bindEvents();
    startTimer();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
