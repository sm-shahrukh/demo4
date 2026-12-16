(() => {
  "use strict";

  const WEEKDAYS_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const MONTHS_SHORT = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const MONTHS_INDEX = {
    jan: 0,
    feb: 1,
    mar: 2,
    apr: 3,
    may: 4,
    jun: 5,
    jul: 6,
    aug: 7,
    sep: 8,
    oct: 9,
    nov: 10,
    dec: 11,
  };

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
      airlineHeader: "Emirates · Boeing 777-300ER",
      airlineShort: "Emirates",
      airlineLabel: "Emirates",
      code: "EK 613",
      logoKey: "emirates",
      defaultFrom: ["ISB", "Islamabad", "T1"],
      defaultTo: ["DXB", "Dubai", "T3"],
      outTime: "08:30",
      inTime: "11:10",
      duration: "3h 40m",
      stopLabel: "Non-stop",
      routeBaggage: "30 kg Checked · 7 kg Cabin",
      eticketBaggage: "30 kg + 7 kg",
      checklistBaggage: "30 kg checked & 7 kg cabin included.",
      heroImage: "images/dubai.jpg",
    },
    rt: {
      key: "rt",
      title: "flydubai FZ 338 + QR 632",
      airlineHeader: "flydubai · Qatar Airways · Boeing 737 MAX 8",
      airlineShort: "flydubai · Qatar Airways",
      airlineLabel: "flydubai and Qatar Airways",
      code: "FZ 338",
      logoKey: "flydubai",
      defaultFrom: ["ISB", "Islamabad", "T1"],
      defaultTo: ["DXB", "Dubai", "T2"],
      outTime: "12:00",
      inTime: "14:40",
      duration: "3h 40m",
      stopLabel: "Non-stop",
      routeBaggage: "20 kg Checked · 7 kg Cabin",
      eticketBaggage: "20 kg + 7 kg",
      checklistBaggage: "20 kg checked & 7 kg cabin included.",
      heroImage: "images/dubai.jpg",
    },
    mc: {
      key: "mc",
      title: "Multi-city · 3 Segments",
      airlineHeader: "Emirates · Qatar · Turkish · 3 Segments",
      airlineShort: "Multi-city · 3 Segments",
      airlineLabel: "Emirates, Qatar Airways and Turkish Airlines",
      code: "MULTI-CITY",
      logoKey: "emirates",
      defaultFrom: ["ISB", "Islamabad", "T1"],
      defaultTo: ["IST", "Istanbul", "T1"],
      outTime: "08:30",
      inTime: "23:45",
      duration: "3 Segments",
      stopLabel: "Direct segments",
      routeBaggage: "30 kg All Legs · 7 kg Cabin",
      eticketBaggage: "30 kg + 7 kg",
      checklistBaggage: "30 kg checked across all legs & 7 kg cabin included.",
      heroImage: "images/istanbul.jpg",
    },
    sv: {
      key: "sv",
      title: "Saudia SV 723",
      airlineHeader: "Saudia · Boeing 787-9",
      airlineShort: "Saudia",
      airlineLabel: "Saudia",
      code: "SV 723",
      logoKey: "saudia",
      defaultFrom: ["ISB", "Islamabad", "T1"],
      defaultTo: ["JED", "Jeddah", "T1"],
      outTime: "14:15",
      inTime: "18:10",
      duration: "4h 55m",
      stopLabel: "Non-stop",
      routeBaggage: "40 kg Checked · 7 kg Cabin",
      eticketBaggage: "40 kg + 7 kg",
      checklistBaggage: "40 kg checked & 7 kg cabin included.",
      heroImage: "images/mosque.jpg",
    },
  };

  const PAYMENT_LABELS = {
    card: "Visa •••• 4242",
    bank: "IBFT / Raast",
    wallet: "JazzCash / Easypaisa",
    branch: "Branch payment",
  };

  const state = {
    context: null,
    flight: null,
    passengers: [],
    toastTimer: 0,
  };

  const dom = {};

  function pad2(value) {
    return String(value).padStart(2, "0");
  }

  function formatPKR(value) {
    return `PKR ${Math.round(Number(value) || 0).toLocaleString("en-US")}`;
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function parseAirport(value, defaults) {
    const raw = String(value || "").trim();
    const parenthesized = raw.match(/\(([A-Za-z]{3})\)/);
    const trailingUpper = raw.match(/\b([A-Z]{3})\s*$/);
    const rawCode =
      parenthesized?.[1] ||
      trailingUpper?.[1] ||
      (raw.length === 3 ? raw : "") ||
      defaults[0];
    const code = rawCode.toUpperCase();
    const withoutCode = raw
      .replace(/\([^)]*\)/g, "")
      .replace(/\b[A-Z]{3}\s*$/, "")
      .trim();
    const city =
      withoutCode && withoutCode.toUpperCase() !== code
        ? withoutCode
        : KNOWN_AIRPORTS[code] || defaults[1];
    return {
      code,
      city,
      terminal: defaults[2],
    };
  }

  function parseDate(value, fallbackISO = "2026-11-24") {
    const raw = String(value || "").trim();
    const iso = raw.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (iso) {
      const date = new Date(Number(iso[1]), Number(iso[2]) - 1, Number(iso[3]));
      if (
        date.getFullYear() === Number(iso[1]) &&
        date.getMonth() === Number(iso[2]) - 1 &&
        date.getDate() === Number(iso[3])
      ) {
        return date;
      }
    }
    const display = raw.match(
      /\b(\d{1,2})\s+(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+(\d{4})/i,
    );
    if (display) {
      const month = MONTHS_INDEX[display[2].slice(0, 3).toLowerCase()];
      const date = new Date(
        Number(display[3]),
        month,
        Number(display[1]),
      );
      if (!Number.isNaN(date.getTime())) return date;
    }
    const parts = fallbackISO.split("-").map(Number);
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }

  function formatDesktopDate(date) {
    return `${WEEKDAYS_SHORT[date.getDay()]}, ${date.getDate()} ${MONTHS_SHORT[date.getMonth()]} ${date.getFullYear()}`;
  }

  function formatMobileDate(date) {
    return `${date.getDate()} ${MONTHS_SHORT[date.getMonth()]} ${date.getFullYear()}`;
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
    let from = parseAirport(params.get("from"), view.defaultFrom);
    let to = parseAirport(params.get("to"), view.defaultTo);
    if (flightKey === "mc" || flightKey === "sv") {
      from = parseAirport(params.get("from"), view.defaultFrom);
      to = {
        code: view.defaultTo[0],
        city: view.defaultTo[1],
        terminal: view.defaultTo[2],
      };
    }
    const paymentKey = String(params.get("paymentMethod") || "card").toLowerCase();
    const paymentMethod = PAYMENT_LABELS[paymentKey] ? paymentKey : "card";

    let fare;
    let extras;
    let discount;
    let total;
    if (!hasContext) {
      fare = 149000;
      extras = 5000;
      discount = 0;
      total = 154000;
    } else {
      fare =
        Number(params.get("fare")) ||
        Number(params.get("price")) ||
        149000;
      extras = Number(params.get("extras")) || 0;
      discount = Number(params.get("discount")) || 0;
      total =
        Number(params.get("amountPaid")) ||
        Number(params.get("total")) ||
        Math.max(0, fare + extras - discount);
    }

    return {
      params,
      hasContext,
      flightKey,
      from,
      to,
      depart: parseDate(params.get("depart"), "2026-11-24"),
      trip,
      passengerCount,
      seats,
      addons,
      pnr: params.get("pnr") || "BK7X2P",
      transactionId: params.get("transactionId") || "TXN-99402184",
      paymentMethod,
      paymentLabel: PAYMENT_LABELS[paymentMethod],
      fare,
      extras,
      discount,
      total,
      cabin: params.get("cabin") || "Economy",
    };
  }

  function buildPassengers() {
    const context = state.context;
    const flight = state.flight;
    const defaultNames = ["Ali Khan", "Ayesha Khan"];
    return Array.from({ length: context.passengerCount }, (_, index) => {
      const name = defaultNames[index] || `Traveller ${index + 1}`;
      const seat = context.seats[index] || "—";
      const type = index === 1 ? "Child" : "Adult";
      const ticketNumber = `176-24891034${pad2(12 + index)}`;
      return {
        name,
        type,
        seat,
        ticketNumber,
        baggage: flight.eticketBaggage,
      };
    });
  }

  function cacheDom() {
    dom.heroTitles = [...document.querySelectorAll("[data-fc-hero-title]")];
    dom.heroImages = [...document.querySelectorAll("[data-fc-hero-image]")];
    dom.airlineMarks = [
      ...document.querySelectorAll("[data-fc-airline-mark]"),
    ];
    dom.flightCodes = [...document.querySelectorAll("[data-fc-flight-code]")];
    dom.desktopAirlineName = document.querySelector(
      ".fc-pass [data-fc-airline-name]",
    );
    dom.mobileAirlineName = document.querySelector(
      ".fc-pass-mobile [data-fc-airline-name]",
    );
    dom.desktopDate = document.querySelector("[data-fc-flight-date-desktop]");
    dom.mobileDate = document.querySelector("[data-fc-flight-date-mobile]");
    dom.fromTimes = [...document.querySelectorAll("[data-fc-from-time]")];
    dom.toTimes = [...document.querySelectorAll("[data-fc-to-time]")];
    dom.desktopFromPlace = document.querySelector(
      "[data-fc-from-place-desktop]",
    );
    dom.mobileFromPlace = document.querySelector(
      "[data-fc-from-place-mobile]",
    );
    dom.desktopToPlace = document.querySelector("[data-fc-to-place-desktop]");
    dom.mobileToPlace = document.querySelector("[data-fc-to-place-mobile]");
    dom.desktopDuration = document.querySelector(
      ".fc-pass [data-fc-duration]",
    );
    dom.mobileDuration = document.querySelector(
      ".fc-pass-mobile [data-fc-duration]",
    );
    dom.routeBaggage = document.querySelector("[data-fc-route-baggage]");
    dom.passengerLists = [
      ...document.querySelectorAll("[data-fc-passengers-list]"),
    ];
    dom.seatsAssigned = document.querySelector("[data-fc-seats-assigned]");
    dom.seatsMobile = document.querySelector("[data-fc-seats-mobile]");
    dom.cabinMeal = document.querySelector("[data-fc-cabin-meal]");
    dom.pnrs = [...document.querySelectorAll("[data-fc-pnr]")];
    dom.totals = [...document.querySelectorAll("[data-fc-total]")];
    dom.paymentMethod = document.querySelector("[data-fc-payment-method]");
    dom.eticketContainers = [
      ...document.querySelectorAll("[data-fc-etickets]"),
    ];
    dom.receiptContainers = [
      ...document.querySelectorAll("[data-fc-receipt]"),
    ];
    dom.receiptTitle = document.querySelector("[data-fc-receipt-title]");
    dom.checklistBaggage = [
      ...document.querySelectorAll("[data-fc-checklist-baggage]"),
    ];
    dom.crossTitle = document.querySelector("[data-fc-cross-title]");
    dom.hotelLinks = [...document.querySelectorAll("[data-fc-hotel-link]")];
    dom.insuranceLinks = [
      ...document.querySelectorAll("[data-fc-insurance-link]"),
    ];
    dom.detailsLinks = [
      ...document.querySelectorAll("[data-fc-details-link]"),
    ];
    dom.downloadButtons = [
      ...document.querySelectorAll("[data-fc-download]"),
    ];
    dom.toast = document.querySelector("[data-fc-toast]");
    dom.toastPnr = document.querySelector("[data-fc-toast-pnr]");
    dom.toastClose = document.querySelector("[data-fc-toast-close]");
    dom.liveStatus = document.querySelector("[data-fc-live-status]");
  }

  function buildDetailsUrl() {
    const context = state.context;
    const params = new URLSearchParams();
    if (context.hasContext) {
      for (const [key, value] of context.params) {
        params.set(key, value);
      }
    } else {
      const flight = state.flight;
      params.set("flight", flight.title);
      params.set("flightId", context.flightKey);
      params.set("trip", context.trip);
      params.set("from", `${context.from.city} (${context.from.code})`);
      params.set("to", `${context.to.city} (${context.to.code})`);
      params.set("depart", "2026-11-24");
      params.set("travelers", String(context.passengerCount));
      params.set("passengers", String(context.passengerCount));
      params.set("seats", context.seats.join(","));
      params.set("fare", String(context.fare));
      params.set("extras", String(context.extras));
      params.set("total", String(context.total));
      params.set("pnr", context.pnr);
      params.set("transactionId", context.transactionId);
    }
    params.set("status", "paid");
    params.set("step", "booking-details");
    return `flight-booking-details.html?${params.toString()}`;
  }

  function renderHero() {
    const { to } = state.context;
    const flight = state.flight;
    dom.heroTitles.forEach((title) => {
      title.textContent = `You're going to ${to.city}.`;
    });
    dom.heroImages.forEach((image) => {
      image.src = flight.heroImage;
      image.alt = `${to.city} skyline`;
    });
    document.title = `Booking Confirmed – ${flight.title} | TravelDeals`;
  }

  function renderPass() {
    const context = state.context;
    const flight = state.flight;
    const seats = context.seats.filter(Boolean);
    const seatLabel = seats.join(", ");
    const confirmedSeatLabel = seatLabel
      ? `${seatLabel} (Confirmed)`
      : "Pending confirmation";
    const mobileSeatLabel = seatLabel ? `Seats ${seatLabel}` : "Seats pending";
    const passengerNames = state.passengers.map((passenger) => passenger.name);

    dom.flightCodes.forEach((code) => {
      code.textContent = flight.code;
    });
    if (dom.desktopAirlineName) {
      dom.desktopAirlineName.textContent = flight.airlineHeader;
    }
    if (dom.mobileAirlineName) {
      dom.mobileAirlineName.textContent = flight.airlineShort;
    }
    dom.airlineMarks.forEach((mark) => {
      mark.innerHTML =
        AIRLINE_LOGOS[flight.logoKey] || AIRLINE_LOGOS.emirates;
      mark.setAttribute("aria-label", flight.airlineLabel);
    });
    if (dom.desktopDate) {
      dom.desktopDate.textContent = formatDesktopDate(context.depart);
    }
    if (dom.mobileDate) {
      dom.mobileDate.textContent = formatMobileDate(context.depart);
    }
    dom.fromTimes.forEach((time) => {
      time.textContent = flight.outTime;
    });
    dom.toTimes.forEach((time) => {
      time.textContent = flight.inTime;
    });
    if (dom.desktopFromPlace) {
      dom.desktopFromPlace.textContent = `${context.from.city} (${context.from.code} · ${context.from.terminal})`;
    }
    if (dom.mobileFromPlace) {
      dom.mobileFromPlace.textContent = `${context.from.code} (${context.from.terminal})`;
    }
    if (dom.desktopToPlace) {
      dom.desktopToPlace.textContent = `${context.to.city} (${context.to.code} · ${context.to.terminal})`;
    }
    if (dom.mobileToPlace) {
      dom.mobileToPlace.textContent = `${context.to.code} (${context.to.terminal})`;
    }
    if (dom.desktopDuration) {
      dom.desktopDuration.textContent = `${flight.duration} · ${flight.stopLabel}`;
    }
    if (dom.mobileDuration) {
      dom.mobileDuration.textContent = flight.duration;
    }
    if (dom.routeBaggage) {
      dom.routeBaggage.textContent = flight.routeBaggage;
    }
    dom.passengerLists.forEach((list) => {
      list.textContent = passengerNames.join(", ");
    });
    if (dom.seatsAssigned) {
      dom.seatsAssigned.textContent = confirmedSeatLabel;
    }
    if (dom.seatsMobile) {
      dom.seatsMobile.textContent = mobileSeatLabel;
    }
    if (dom.cabinMeal) {
      dom.cabinMeal.textContent = `${context.cabin} · Halal (MOML)`;
    }
    dom.pnrs.forEach((pnr) => {
      pnr.textContent = context.pnr;
    });
    dom.totals.forEach((total) => {
      total.textContent = formatPKR(context.total);
    });
    if (dom.paymentMethod) {
      dom.paymentMethod.textContent = context.paymentLabel;
    }
    if (dom.toastPnr) {
      dom.toastPnr.textContent = context.pnr;
    }
    dom.checklistBaggage.forEach((item) => {
      item.textContent = flight.checklistBaggage;
    });
    if (dom.crossTitle) {
      dom.crossTitle.textContent = `Complete your ${context.to.city} trip`;
    }

    const detailsUrl = buildDetailsUrl();
    dom.detailsLinks.forEach((link) => {
      link.href = detailsUrl;
    });
    const destination = encodeURIComponent(context.to.city);
    dom.hotelLinks.forEach((link) => {
      link.href = `hotel-listing.html?destination=${destination}`;
    });
    dom.insuranceLinks.forEach((link) => {
      link.href = `insurance-listing.html?destination=${destination}`;
    });
  }

  function renderEtickets() {
    dom.eticketContainers.forEach((container) => {
      const mode = container.dataset.fcEtickets;
      if (mode === "desktop") {
        container.innerHTML = state.passengers
          .map(
            (passenger) => `
              <div class="fc-eticket-row">
                <div class="fc-eticket-row__copy">
                  <strong>${escapeHtml(passenger.name)} (${passenger.type})</strong>
                  <span>Seat ${escapeHtml(passenger.seat)} · ${escapeHtml(passenger.baggage)}</span>
                </div>
                <span class="fc-ticket-number">${passenger.ticketNumber}</span>
              </div>
            `,
          )
          .join("");
      } else {
        container.innerHTML = state.passengers
          .map(
            (passenger) => `
              <div class="fc-eticket-row">
                <strong>${escapeHtml(passenger.name)} (${escapeHtml(passenger.seat)})</strong>
                <span class="fc-ticket-number">${passenger.ticketNumber}</span>
              </div>
            `,
          )
          .join("");
      }
    });
  }

  function createReceiptRow(label, value, options = {}) {
    const row = document.createElement("div");
    row.className = `fc-receipt-row${options.className ? ` ${options.className}` : ""}`;
    const labelElement = document.createElement("span");
    labelElement.textContent = label;
    if (options.total) {
      const valueElement = document.createElement("strong");
      valueElement.textContent = value;
      row.append(labelElement, valueElement);
      return row;
    }
    const valueElement = document.createElement("span");
    valueElement.textContent = value;
    if (options.mono) valueElement.classList.add("fc-mono-value");
    row.append(labelElement, valueElement);
    return row;
  }

  function renderReceipts() {
    const context = state.context;
    const seats = context.seats.filter(Boolean);
    const seatLabel = seats.length ? seats.join(", ") : "—";
    const extrasLabel = context.addons.length
      ? `Seats (${seatLabel}) & add-ons`
      : `Seats (${seatLabel})`;

    dom.receiptContainers.forEach((container) => {
      const mode = container.dataset.fcReceipt;
      container.replaceChildren();

      if (mode === "desktop") {
        container.append(
          createReceiptRow(
            "Transaction ID",
            context.transactionId,
            { mono: true },
          ),
          createReceiptRow("Base + Taxes", formatPKR(context.fare)),
          createReceiptRow(
            context.addons.length
              ? `Seat Selection (${seatLabel}) & add-ons`
              : `Seat Selection (${seatLabel})`,
            formatPKR(context.extras),
          ),
        );
        if (context.discount > 0) {
          container.append(
            createReceiptRow(
              "Promo / wallet credit",
              `- ${formatPKR(context.discount)}`,
              { className: "fc-receipt-row--discount" },
            ),
          );
        }
        container.append(
          createReceiptRow("Total Paid", formatPKR(context.total), {
            total: true,
            className: "fc-receipt-row--total",
          }),
        );
      } else {
        if (dom.receiptTitle) {
          dom.receiptTitle.textContent = `Receipt · ${context.transactionId}`;
        }
        container.append(
          createReceiptRow("Base + Taxes", formatPKR(context.fare)),
          createReceiptRow(extrasLabel, formatPKR(context.extras)),
        );
        if (context.discount > 0) {
          container.append(
            createReceiptRow(
              "Promo / wallet credit",
              `- ${formatPKR(context.discount)}`,
              { className: "fc-receipt-row--discount" },
            ),
          );
        }
        container.append(
          createReceiptRow(
            `Paid via ${context.paymentLabel}`,
            formatPKR(context.total),
            { total: true, className: "fc-receipt-row--total" },
          ),
        );
      }
    });
  }

  function showToast() {
    if (!dom.toast) return;
    window.clearTimeout(state.toastTimer);
    dom.toast.classList.add("is-visible");
    dom.toast.setAttribute("aria-hidden", "false");
    if (dom.liveStatus) {
      dom.liveStatus.textContent = `Ticket downloaded for ${state.context.pnr}.`;
    }
    state.toastTimer = window.setTimeout(hideToast, 4000);
  }

  function hideToast() {
    if (!dom.toast) return;
    window.clearTimeout(state.toastTimer);
    dom.toast.classList.remove("is-visible");
    dom.toast.setAttribute("aria-hidden", "true");
  }

  function bindEvents() {
    dom.downloadButtons.forEach((button) => {
      button.addEventListener("click", showToast);
    });
    if (dom.toastClose) {
      dom.toastClose.addEventListener("click", hideToast);
    }
  }

  function init() {
    state.context = parseContext();
    state.flight =
      FLIGHT_VIEWS[state.context.flightKey] || FLIGHT_VIEWS.ek;
    state.passengers = buildPassengers();
    cacheDom();
    renderHero();
    renderPass();
    renderEtickets();
    renderReceipts();
    bindEvents();
    sessionStorage.removeItem("travelDealsPaymentAttempt");

    if (dom.liveStatus) {
      dom.liveStatus.textContent = `Payment confirmed for ${state.flight.title}.`;
    }
    const heading = window.matchMedia("(min-width: 1200px)").matches
      ? document.getElementById("fcDesktopTitle")
      : document.getElementById("fcMobileTitle");
    heading?.focus({ preventScroll: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
