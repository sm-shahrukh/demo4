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
    qatar: `<svg viewBox="0 0 36 36" aria-hidden="true"><rect width="36" height="36" rx="7" fill="#5C0632"></rect><path d="M12 26 C12 18, 17 13, 25 10 C22 15, 22 20, 26 26 Z" fill="#FFFFFF"></path><path d="M18 11 L26 7" stroke="#F5B700" stroke-width="2" stroke-linecap="round"></path></svg>`,
    saudia: `<svg viewBox="0 0 36 36" aria-hidden="true"><rect width="36" height="36" rx="7" fill="#006C35"></rect><path d="M10 24 L26 12 M18 9 L18 25" stroke="#F5B700" stroke-width="2.2" stroke-linecap="round"></path></svg>`,
  };

  const FLIGHT_VIEWS = {
    ek: {
      key: "ek",
      code: "EK 613",
      aircraft: "BOEING 777-300ER",
      mobileCode: "EK 613 · 777",
      logoKey: "emirates",
      airlineLabel: "Emirates",
      defaultFrom: ["ISB", "Islamabad"],
      defaultTo: ["DXB", "Dubai"],
    },
    rt: {
      key: "rt",
      code: "FZ 338 + QR 632",
      aircraft: "737 MAX 8",
      mobileCode: "FZ 338 · 738",
      logoKey: "flydubai",
      airlineLabel: "flydubai and Qatar Airways",
      defaultFrom: ["ISB", "Islamabad"],
      defaultTo: ["DXB", "Dubai"],
    },
    mc: {
      key: "mc",
      code: "MULTI-CITY · 3 SEGMENTS",
      aircraft: "3 AIRLINES",
      mobileCode: "3 LEGS · MULTI-CITY",
      logoKey: "emirates",
      airlineLabel: "Emirates, Qatar Airways and Turkish Airlines",
      defaultFrom: ["ISB", "Islamabad"],
      defaultTo: ["IST", "Istanbul"],
    },
    sv: {
      key: "sv",
      code: "SV 723",
      aircraft: "BOEING 787-9",
      mobileCode: "SV 723 · 789",
      logoKey: "saudia",
      airlineLabel: "Saudia",
      defaultFrom: ["ISB", "Islamabad"],
      defaultTo: ["JED", "Jeddah"],
    },
  };

  const DEFAULT_LEGS = [
    "Leg 1 · ISB→DXB",
    "Leg 2 · DXB→ISB",
    "Leg 3 · DXB→DOH",
    "Leg 4 · DOH→IST",
  ];

  const TAKEN_DESKTOP = new Set([
    "1A",
    "1F",
    "2C",
    "2D",
    "3B",
    "4E",
    "5A",
    "5B",
    "6D",
    "8C",
    "9F",
    "11A",
    "12D",
    "14B",
  ]);

  const TAKEN_MOBILE = new Set([
    "1A",
    "1F",
    "2C",
    "3B",
    "5A",
    "6D",
    "8C",
    "9F",
    "11A",
  ]);

  const EXTRA_LEGROOM_ROWS = new Set([1, 2, 3, 8]);

  const MEALS = [
    {
      id: "vegetarian",
      name: "Vegetarian meal",
      desc: "Hot seasonal plate · 420 kcal",
      price: 1800,
      img: "images/meal2.jpg",
    },
    {
      id: "chicken-rice",
      name: "Chicken rice",
      desc: "Grilled spiced chicken · 540 kcal",
      price: 2200,
      img: "images/meal1.jpg",
    },
    {
      id: "chicken-sandwich",
      name: "Chicken sandwich",
      desc: "Artisan sourdough · 380 kcal",
      price: 1500,
      img: "images/meal3.jpg",
    },
    {
      id: "fruit",
      name: "Fresh fruit plate",
      desc: "Chilled tropical cut · 190 kcal",
      price: 1200,
      img: "images/meal4.jpg",
    },
    {
      id: "lamb-biryani",
      name: "Halal lamb biryani",
      mobileName: "Lamb biryani",
      desc: "Saffron basmati · 610 kcal",
      price: 2600,
      img: "images/meal1.jpg",
    },
    {
      id: "kids-bento",
      name: "Kids bento box",
      mobileName: "Kids bento",
      desc: "Mini sliders & juice · 320 kcal",
      price: 1400,
      img: "images/meal6.jpg",
    },
    {
      id: "mezze",
      name: "Mediterranean mezze",
      desc: "Hummus & warm pita · 360 kcal",
      price: 1950,
      img: "images/meal2.jpg",
      desktopOnly: true,
    },
    {
      id: "breakfast",
      name: "Executive breakfast",
      desc: "Omelette & croissant · 450 kcal",
      price: 1650,
      img: "images/meal5.jpg",
      desktopOnly: true,
    },
  ];

  const BAGGAGE = [
    { id: "bag5", name: "+ 5 kg", price: 4500, icon: "work" },
    { id: "bag10", name: "+ 10 kg", price: 8000, icon: "work" },
    { id: "bag15", name: "+ 15 kg", price: 11000, icon: "luggage" },
    { id: "bag20", name: "+ 20 kg", price: 14000, icon: "luggage" },
    {
      id: "bag25",
      name: "+ 25 kg",
      price: 17500,
      icon: "luggage",
      desktopOnly: true,
    },
    {
      id: "sports",
      name: "Sports Gear",
      price: 9500,
      icon: "sports_golf",
      desktopOnly: true,
    },
    {
      id: "fasttrack",
      name: "Fast Track",
      price: 3500,
      icon: "bolt",
      desktopOnly: true,
    },
    {
      id: "lounge",
      name: "Lounge Pass",
      price: 6800,
      icon: "weekend",
      desktopOnly: true,
    },
  ];

  const ADDON_MAP = new Map(
    [...MEALS, ...BAGGAGE].map((item) => [item.id, item]),
  );

  const state = {
    context: null,
    flight: null,
    legs: [],
    passengers: [],
    activeLeg: 0,
    activePassenger: 0,
    seats: [],
    addons: new Set(),
    takenDesktop: TAKEN_DESKTOP,
    takenMobile: TAKEN_MOBILE,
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

  function formatPKR(value) {
    return `PKR ${Math.round(Number(value) || 0).toLocaleString("en-US")}`;
  }

  function pad2(value) {
    return String(value).padStart(2, "0");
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
    const tripRaw = String(params.get("trip") || "oneway")
      .toLowerCase()
      .replace(/[\s_-]/g, "");
    const trip =
      tripRaw === "roundtrip"
        ? "roundtrip"
        : tripRaw === "multicity"
          ? "multicity"
          : "oneway";

    return {
      params,
      hasContext,
      flightKey,
      from: parseAirport(
        params.get("from"),
        view.defaultFrom[0],
        view.defaultFrom[1],
      ),
      to: parseAirport(
        params.get("to"),
        view.defaultTo[0],
        view.defaultTo[1],
      ),
      departISO: params.get("depart") || "2026-11-24",
      trip,
      passengerCount,
      farePrice: Number(params.get("price")) || 149000,
    };
  }

  function buildPassengers(context) {
    const defaults = [
      { name: "Ali Khan", short: "Ali", icon: "person" },
      { name: "Ayesha Khan", short: "Ayesha", icon: "child_care" },
    ];
    return Array.from({ length: context.passengerCount }, (_, index) => {
      const item = defaults[index];
      if (item) return item;
      return {
        name: `Traveller ${index + 1}`,
        short: `Traveller ${index + 1}`,
        icon: "person",
      };
    });
  }

  function buildLegs(context, flight) {
    if (!context.hasContext) return [...DEFAULT_LEGS];
    const fromCode = context.from.code;
    const toCode = flight.key === "mc" ? "IST" : context.to.code;
    if (flight.key === "mc" || context.trip === "multicity") {
      return [
        `Leg 1 · ${fromCode}→DXB`,
        "Leg 2 · DXB→DOH",
        `Leg 3 · DOH→${toCode}`,
      ];
    }
    if (flight.key === "rt" || context.trip === "roundtrip") {
      return [
        `Leg 1 · ${fromCode}→${toCode}`,
        `Leg 2 · ${toCode}→${fromCode}`,
      ];
    }
    return [`Leg 1 · ${fromCode}→${toCode}`];
  }

  function seatCost(row) {
    return EXTRA_LEGROOM_ROWS.has(row) ? 4500 : 2500;
  }

  function cacheDom() {
    dom.legs = document.querySelector("[data-fa-legs]");
    dom.passengerGroups = [
      ...document.querySelectorAll("[data-fa-passengers]"),
    ];
    dom.seatGrids = [...document.querySelectorAll("[data-fa-seat-grid]")];
    dom.tooltips = [...document.querySelectorAll("[data-fa-tooltip]")];
    dom.tooltipMessages = [
      ...document.querySelectorAll("[data-fa-tooltip-message]"),
    ];
    dom.mealContainers = [...document.querySelectorAll("[data-fa-meals]")];
    dom.baggageContainers = [
      ...document.querySelectorAll("[data-fa-baggage]"),
    ];
    dom.seatPriceLabels = [
      ...document.querySelectorAll("[data-fa-seat-price-label]"),
    ];
    dom.extrasTotals = [
      ...document.querySelectorAll("[data-fa-extras-total]"),
    ];
    dom.seatSummaryLabel = document.querySelector(
      "[data-fa-seat-summary-label]",
    );
    dom.gateStatuses = [
      ...document.querySelectorAll("[data-fa-gate-status]"),
    ];
    dom.gateSecondary = document.querySelector("[data-fa-gate-secondary]");
    dom.continueLinks = [
      ...document.querySelectorAll("[data-fa-continue]"),
    ];
    dom.legendP2 = [...document.querySelectorAll("[data-fa-legend-p2]")];
    dom.backLinks = [...document.querySelectorAll("[data-fa-back]")];
    dom.airlineMarks = [
      ...document.querySelectorAll("[data-fa-airline-mark]"),
    ];
    dom.heroCopy = document.querySelector("[data-fa-hero-copy]");
    dom.mobileCopy = document.querySelector("[data-fa-mobile-copy]");
    dom.flightBadge = document.querySelector("[data-fa-flight-badge]");
    dom.mobileCode = document.querySelector("[data-fa-mobile-code]");
    dom.liveStatus = document.querySelector("[data-fa-live-status]");
  }

  function buildManifestUrl() {
    if (!state.context.hasContext) return "flight-booking.html";
    return `flight-booking.html?${state.context.params.toString()}`;
  }

  function renderHero() {
    const flight = state.flight;
    const count = state.passengers.length;
    dom.backLinks.forEach((link) => {
      link.href = buildManifestUrl();
    });
    dom.airlineMarks.forEach((mark) => {
      mark.innerHTML =
        AIRLINE_LOGOS[flight.logoKey] || AIRLINE_LOGOS.emirates;
      mark.setAttribute("aria-label", flight.airlineLabel);
    });
    if (dom.flightBadge) {
      dom.flightBadge.textContent = `${flight.code} · ${flight.aircraft}`;
    }
    if (dom.mobileCode) {
      dom.mobileCode.textContent = flight.mobileCode;
    }
    if (dom.heroCopy) {
      dom.heroCopy.textContent =
        count === 2
          ? "Step 3 of 4 · Both passengers must pick seats. Meals & baggage are optional."
          : `Step 3 of 4 · ${count} passenger${count === 1 ? "" : "s"} must pick seat${count === 1 ? "" : "s"}. Meals & baggage are optional.`;
    }
    if (dom.mobileCopy) {
      dom.mobileCopy.textContent =
        count === 2
          ? "Both passengers must pick seats."
          : count === 1
            ? "One passenger must pick a seat."
            : `${count} passengers must pick seats.`;
    }
  }

  function renderLegs() {
    if (!dom.legs) return;
    dom.legs.innerHTML = state.legs
      .map(
        (leg, index) =>
          `<button class="fa-leg-btn${index === state.activeLeg ? " is-active" : ""}" type="button" data-fa-leg-index="${index}" aria-pressed="${index === state.activeLeg ? "true" : "false"}">${escapeHtml(leg)}</button>`,
      )
      .join("");
  }

  function renderPassengers() {
    const count = state.passengers.length;
    dom.legendP2.forEach((item) => {
      item.hidden = count < 2;
    });

    dom.passengerGroups.forEach((group) => {
      const mode = group.dataset.faPassengers;
      group.innerHTML = state.passengers
        .map((passenger, index) => {
          const active = index === state.activePassenger;
          const tone = index === 0 ? "navy" : index === 1 ? "gold" : "cobalt";
          const seat = state.seats[index] || "None";
          const icon =
            mode === "desktop"
              ? `<span class="material-symbols-outlined" aria-hidden="true">${passenger.icon}</span>`
              : "";
          const label = mode === "desktop" ? passenger.name : passenger.short;
          return `<button
            class="fa-pax-btn fa-pax-btn--${tone}${active ? " is-active" : ""}"
            type="button"
            data-fa-passenger="${index}"
            aria-pressed="${active ? "true" : "false"}"
          >${icon}<span>${escapeHtml(label)}: <strong>${escapeHtml(seat)}</strong></span></button>`;
        })
        .join("");
    });
  }

  function renderSeatMaps() {
    dom.seatGrids.forEach((grid) => {
      const mode = grid.dataset.faSeatGrid;
      const maxRows = mode === "desktop" ? 16 : 14;
      const taken =
        mode === "desktop" ? state.takenDesktop : state.takenMobile;
      const cells = [];
      const columns = ["A", "B", "C", "", "D", "E", "F"];

      for (let row = 1; row <= maxRows; row += 1) {
        columns.forEach((column) => {
          if (!column) {
            cells.push(`<span class="fa-row-num">${row}</span>`);
            return;
          }
          const code = `${row}${column}`;
          const owner = state.seats.indexOf(code);
          let stateClass = "is-available";
          let title = `Available · ${formatPKR(seatCost(row))}`;

          if (owner >= 0) {
            stateClass =
              owner === 0
                ? "is-selected-p1"
                : owner === 1
                  ? "is-selected-p2"
                  : "is-selected-extra";
            title = `Picked by ${state.passengers[owner].name}`;
          } else if (taken.has(code)) {
            stateClass = "is-taken";
            title = "Already taken";
          } else if (EXTRA_LEGROOM_ROWS.has(row)) {
            stateClass = "is-legroom";
            title = `Extra Legroom · ${formatPKR(seatCost(row))}`;
          }

          cells.push(`<button
            class="fa-seat ${stateClass}"
            type="button"
            data-fa-seat="${code}"
            data-fa-row="${row}"
            data-fa-mode="${mode}"
            title="${escapeHtml(title)}"
            aria-label="Seat ${code}, ${escapeHtml(title)}"
            aria-pressed="${owner >= 0 ? "true" : "false"}"
          >${code}</button>`);
        });
      }
      grid.innerHTML = cells.join("");
    });
  }

  function renderAddons() {
    dom.mealContainers.forEach((container) => {
      const mode = container.dataset.faMeals;
      container.innerHTML = MEALS.filter(
        (item) => mode === "desktop" || !item.desktopOnly,
      )
        .map((item) => {
          const selected = state.addons.has(item.id);
          const name =
            mode === "mobile" ? item.mobileName || item.name : item.name;
          return `<button
            class="fa-meal-card${selected ? " is-selected" : ""}"
            type="button"
            data-fa-addon="${item.id}"
            aria-pressed="${selected ? "true" : "false"}"
          >
            <img class="fa-meal-card__img" src="${item.img}" alt="${escapeHtml(name)}" />
            <div class="fa-meal-card__body">
              <strong class="fa-meal-card__name">${escapeHtml(name)}</strong>
              <span class="fa-meal-card__desc">${escapeHtml(item.desc)}</span>
              <strong class="fa-meal-card__price">${formatPKR(item.price)}</strong>
            </div>
          </button>`;
        })
        .join("");
    });

    dom.baggageContainers.forEach((container) => {
      const mode = container.dataset.faBaggage;
      container.innerHTML = BAGGAGE.filter(
        (item) => mode === "desktop" || !item.desktopOnly,
      )
        .map((item) => {
          const selected = state.addons.has(item.id);
          return `<button
            class="fa-baggage-card${selected ? " is-selected" : ""}"
            type="button"
            data-fa-addon="${item.id}"
            aria-pressed="${selected ? "true" : "false"}"
          >
            <span class="fa-baggage-card__label">
              <span class="material-symbols-outlined" aria-hidden="true">${item.icon}</span>
              <span>${escapeHtml(item.name)}</span>
            </span>
            <span class="fa-baggage-card__price">${formatPKR(item.price)}</span>
          </button>`;
        })
        .join("");
    });
  }

  function showTooltip(message) {
    dom.tooltipMessages.forEach((element) => {
      element.textContent = message;
    });
    dom.tooltips.forEach((tooltip) => {
      tooltip.hidden = false;
    });
    if (dom.liveStatus) dom.liveStatus.textContent = message;
  }

  function hideTooltip() {
    dom.tooltips.forEach((tooltip) => {
      tooltip.hidden = true;
    });
  }

  function isSeatSelectionReady() {
    return (
      state.passengers.length > 0 &&
      state.seats.length === state.passengers.length &&
      state.seats.every(Boolean)
    );
  }

  function buildPaymentUrl(extrasTotal) {
    const params = new URLSearchParams();
    if (state.context.hasContext) {
      for (const [key, value] of state.context.params) {
        params.set(key, value);
      }
    } else {
      params.set("flight", state.flight.code);
      params.set("flightId", state.context.flightKey);
      params.set("trip", state.context.trip);
      params.set(
        "from",
        `${state.context.from.city} (${state.context.from.code})`,
      );
      params.set(
        "to",
        `${state.context.to.city} (${state.context.to.code})`,
      );
      params.set("depart", state.context.departISO);
      params.set("travelers", String(state.passengers.length));
      params.set("passengers", String(state.passengers.length));
      params.set("price", String(state.context.farePrice));
    }
    params.set("seats", state.seats.join(","));
    params.set("addons", [...state.addons].join(","));
    params.set("extras", String(extrasTotal));
    params.set("fare", String(state.context.farePrice));
    params.set("total", String(state.context.farePrice + extrasTotal));
    params.set("step", "payment");
    return `payment.html?${params.toString()}`;
  }

  function updateSummary() {
    const seatTotal = state.seats.reduce((sum, code) => {
      if (!code) return sum;
      return sum + seatCost(parseInt(code, 10));
    }, 0);
    const addonTotal = [...state.addons].reduce(
      (sum, id) => sum + (ADDON_MAP.get(id)?.price || 0),
      0,
    );
    const extrasTotal = seatTotal + addonTotal;
    const count = state.passengers.length;
    const ready = isSeatSelectionReady();

    dom.seatPriceLabels.forEach((element) => {
      element.textContent = formatPKR(seatTotal);
    });
    dom.extrasTotals.forEach((element) => {
      element.textContent = formatPKR(extrasTotal);
    });

    if (dom.seatSummaryLabel) {
      dom.seatSummaryLabel.textContent =
        count === 1
          ? state.seats[0] || "Pick a seat"
          : state.seats.map((seat) => seat || "—").join(" & ");
    }

    dom.gateStatuses.forEach((status) => {
      const mode = status.dataset.faGateStatus;
      if (ready) {
        status.textContent =
          mode === "desktop"
            ? `Ready · Seat${count === 1 ? "" : "s"} ${state.seats.join(" & ")} confirmed`
            : `Seat${count === 1 ? "" : "s"} ${state.seats.join(" & ")} ready`;
      } else if (mode === "desktop") {
        status.textContent =
          !state.context.hasContext && count === 2
            ? "Pick seats for both Ali & Ayesha"
            : count === 1
              ? `Pick a seat for ${state.passengers[0].name}`
              : `Pick seats for all ${count} passengers`;
      } else {
        status.textContent =
          !state.context.hasContext && count === 2
            ? "Pick both seats"
            : count === 1
              ? "Pick a seat"
              : `Pick ${count} seats`;
      }
    });

    if (dom.gateSecondary) {
      dom.gateSecondary.textContent =
        state.addons.size === 0
          ? "No meal or baggage selected by default"
          : `${state.addons.size} optional add-on${state.addons.size === 1 ? "" : "s"} selected`;
    }

    const paymentUrl = buildPaymentUrl(extrasTotal);
    dom.continueLinks.forEach((link) => {
      const mode = link.dataset.faContinue;
      link.href = paymentUrl;
      link.classList.toggle("is-ready", ready);
      link.setAttribute("aria-disabled", ready ? "false" : "true");
      if (ready) {
        link.textContent =
          mode === "desktop"
            ? "Continue to payment →"
            : "Payment →";
      } else if (mode === "desktop") {
        link.textContent =
          count === 1
            ? "Select seat →"
            : count === 2
              ? "Select both seats →"
              : `Select all ${count} seats →`;
      } else {
        link.textContent =
          count === 1
            ? "Select seat →"
            : count === 2
              ? "Select both →"
              : `Select ${count} seats →`;
      }
    });
  }

  function pickSeat(code, row, mode) {
    const taken =
      mode === "desktop" ? state.takenDesktop : state.takenMobile;
    if (taken.has(code)) {
      showTooltip(`Seat ${code} is already taken by another passenger.`);
      return;
    }
    const otherOwner = state.seats.findIndex(
      (seat, index) =>
        index !== state.activePassenger && seat === code,
    );
    if (otherOwner >= 0) {
      showTooltip(
        `Seat ${code} is already taken by ${state.passengers[otherOwner].name}.`,
      );
      return;
    }

    hideTooltip();
    state.seats[state.activePassenger] = code;
    if (state.passengers.length > 1) {
      const nextUnassigned = state.seats.findIndex((seat) => !seat);
      if (nextUnassigned >= 0) state.activePassenger = nextUnassigned;
    }
    if (dom.liveStatus) {
      dom.liveStatus.textContent = `Seat ${code} selected for ${state.passengers[state.seats.indexOf(code)]?.name || "passenger"}.`;
    }
    renderPassengers();
    renderSeatMaps();
    updateSummary();
  }

  function toggleAddon(id) {
    if (!ADDON_MAP.has(id)) return;
    if (state.addons.has(id)) state.addons.delete(id);
    else state.addons.add(id);
    document.querySelectorAll(`[data-fa-addon="${id}"]`).forEach((button) => {
      const selected = state.addons.has(id);
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", selected ? "true" : "false");
    });
    updateSummary();
    if (dom.liveStatus) {
      const item = ADDON_MAP.get(id);
      dom.liveStatus.textContent = `${item.name} ${state.addons.has(id) ? "added" : "removed"}.`;
    }
  }

  function bindEvents() {
    if (dom.legs) {
      dom.legs.addEventListener("click", (event) => {
        const button = event.target.closest("[data-fa-leg-index]");
        if (!button) return;
        state.activeLeg = Number(button.dataset.faLegIndex);
        renderLegs();
        dom.legs
          .querySelector(`[data-fa-leg-index="${state.activeLeg}"]`)
          ?.focus({ preventScroll: true });
        if (dom.liveStatus) {
          dom.liveStatus.textContent = `Showing seat map for ${state.legs[state.activeLeg]}.`;
        }
      });
    }

    dom.passengerGroups.forEach((group) => {
      group.addEventListener("click", (event) => {
        const button = event.target.closest("[data-fa-passenger]");
        if (!button) return;
        state.activePassenger = Number(button.dataset.faPassenger);
        hideTooltip();
        renderPassengers();
        renderSeatMaps();
      });
    });

    dom.seatGrids.forEach((grid) => {
      grid.addEventListener("click", (event) => {
        const seat = event.target.closest("[data-fa-seat]");
        if (!seat) return;
        pickSeat(
          seat.dataset.faSeat,
          Number(seat.dataset.faRow),
          seat.dataset.faMode,
        );
      });
    });

    [...dom.mealContainers, ...dom.baggageContainers].forEach((container) => {
      container.addEventListener("click", (event) => {
        const button = event.target.closest("[data-fa-addon]");
        if (button) toggleAddon(button.dataset.faAddon);
      });
    });

    dom.continueLinks.forEach((link) => {
      link.addEventListener("click", (event) => {
        if (isSeatSelectionReady()) return;
        event.preventDefault();
        const names = state.passengers.map((p) => p.name);
        const message =
          names.length === 1
            ? `${names[0]} must pick a seat before continuing to payment.`
            : `${names.slice(0, -1).join(", ")} and ${names.at(-1)} must pick seats before continuing to payment.`;
        showTooltip(message);
      });
    });
  }

  function init() {
    state.context = parseContext();
    state.flight =
      FLIGHT_VIEWS[state.context.flightKey] || FLIGHT_VIEWS.ek;
    state.passengers = buildPassengers(state.context);
    state.legs = buildLegs(state.context, state.flight);
    state.seats = Array.from(
      { length: state.passengers.length },
      () => null,
    );
    cacheDom();
    renderHero();
    renderLegs();
    renderPassengers();
    renderSeatMaps();
    renderAddons();
    updateSummary();
    bindEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
