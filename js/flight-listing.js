(() => {
  "use strict";

  const MONTHS_UPPER = [
    "JAN",
    "FEB",
    "MAR",
    "APR",
    "MAY",
    "JUN",
    "JUL",
    "AUG",
    "SEP",
    "OCT",
    "NOV",
    "DEC",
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

  const PACKAGES = [
    {
      name: "Economy Saver",
      detail: "20 kg bag · Standard seat",
      extra: 0,
    },
    {
      name: "Economy Smart",
      detail: "25 kg bag · One change incl.",
      extra: 6500,
    },
    {
      name: "Economy Flex",
      detail: "30 kg bag · Flexible changes",
      extra: 12000,
    },
  ];

  const FLIGHTS = {
    ek: {
      id: "ek",
      title: "EK 613 · One Way",
      bookingCode: "EK 613",
      trip: "oneway",
      price: 84500,
      base: 69200,
      tax: 15300,
      itinerary: [
        {
          label: "Outbound · 24 Nov",
          aircraft: "Boeing 777-300ER",
          from: "08:30 ISB",
          fromTerminal: "Terminal 1",
          duration: "3h 40m →",
          to: "11:10 DXB",
          toTerminal: "Terminal 3",
        },
      ],
    },
    rt: {
      id: "rt",
      title: "FZ 338 + QR 632 · Round Trip",
      bookingCode: "FZ 338 + QR 632",
      trip: "roundtrip",
      price: 147800,
      base: 122100,
      tax: 25700,
      itinerary: [
        {
          label: "Leg 1 · Tue, 24 Nov 2026",
          aircraft: "Boeing 737 MAX 8",
          from: "12:00 ISB",
          fromTerminal: "Terminal 1",
          duration: "3h 40m →",
          to: "14:40 DXB",
          toTerminal: "Terminal 2",
        },
        {
          label: "Leg 2 · Tue, 01 Dec 2026",
          aircraft: "Airbus A350-900",
          from: "09:00 DXB",
          fromTerminal: "Terminal 1",
          duration: "2h 40m →",
          to: "12:40 ISB",
          toTerminal: "Terminal 1",
        },
      ],
    },
    mc: {
      id: "mc",
      title: "Multi-city · 3 Segments",
      bookingCode: "ISB → DXB → DOH → IST",
      trip: "multicity",
      price: 218400,
      base: 182000,
      tax: 36400,
      segments: [
        {
          label: "Seg 1 · 24 Nov (EK 613)",
          time: "08:30 ISB → 11:10 DXB",
        },
        {
          label: "Seg 2 · 27 Nov (QR 1009)",
          time: "15:20 DXB → 15:35 DOH",
        },
        {
          label: "Seg 3 · 30 Nov (TK 781)",
          time: "19:10 DOH → 23:45 IST",
        },
      ],
    },
    sv: {
      id: "sv",
      title: "SV 723 · Direct Jeddah",
      bookingCode: "SV 723",
      trip: "oneway",
      price: 112400,
      base: 91800,
      tax: 20600,
      itinerary: [
        {
          label: "Outbound · 24 Nov",
          aircraft: "Boeing 787-9",
          from: "14:15 ISB",
          fromTerminal: "Terminal 1",
          duration: "4h 55m →",
          to: "18:10 JED",
          toTerminal: "Terminal 1",
        },
      ],
    },
  };

  const state = {
    context: null,
    filters: {
      trip: "all",
      sort: "recommended",
      stops: new Set(["nonstop", "one-stop", "multi-leg"]),
      airlines: new Set(["emirates", "flydubai", "qatar", "saudia"]),
      time: null,
      timeTouched: false,
      minBaggage: 0,
      maxPrice: 250000,
      mobileDirect: true,
      mobileBaggage: true,
    },
    selectedFlight: "rt",
    selectedPackage: 0,
    fareDate: "2026-11-24",
  };

  const dom = {};

  function pad2(value) {
    return String(value).padStart(2, "0");
  }

  function toISO(date) {
    return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
  }

  function parseDate(value, fallbackISO) {
    const raw = String(value || "").trim();
    const iso = raw.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (iso) {
      const date = new Date(Number(iso[1]), Number(iso[2]) - 1, Number(iso[3]));
      if (!Number.isNaN(date.getTime())) return date;
    }
    const display = raw.match(
      /\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+(\d{1,2})(?:,?\s*(\d{4}))?/i,
    );
    if (display) {
      const month = MONTHS_INDEX[display[1].slice(0, 3).toLowerCase()];
      const date = new Date(
        Number(display[3]) || 2026,
        month,
        Number(display[2]),
      );
      if (!Number.isNaN(date.getTime())) return date;
    }
    return parseDate(fallbackISO, "2026-11-24");
  }

  function formatShortDate(date, includeYear = false) {
    const base = `${pad2(date.getDate())} ${MONTHS_UPPER[date.getMonth()]}`;
    return includeYear ? `${base} '${String(date.getFullYear()).slice(-2)}` : base;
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

  function normalizeTrip(value) {
    const key = String(value || "")
      .trim()
      .toLowerCase()
      .replace(/[\s_-]/g, "");
    if (key === "oneway") return "oneway";
    if (key === "roundtrip") return "roundtrip";
    if (key === "multicity") return "multicity";
    return "all";
  }

  function parseContext() {
    const params = new URLSearchParams(window.location.search);
    const from = parseAirport(
      params.get("from") || "Islamabad (ISB)",
      "ISB",
      "Islamabad",
    );
    const to = parseAirport(
      params.get("to") || "Dubai (DXB)",
      "DXB",
      "Dubai",
    );
    const depart = parseDate(
      params.get("depart") || params.get("date"),
      "2026-11-24",
    );
    let returnDate = parseDate(params.get("return"), "2026-12-01");
    if (returnDate <= depart) {
      returnDate = new Date(
        depart.getFullYear(),
        depart.getMonth(),
        depart.getDate() + 7,
      );
    }
    const travelerDigits = String(params.get("travelers") || "").match(/\d+/);
    const travelers = Math.max(
      1,
      travelerDigits ? Number(travelerDigits[0]) : 1,
    );
    return {
      from,
      to,
      depart,
      departISO: toISO(depart),
      returnDate,
      returnISO: toISO(returnDate),
      travelers,
      cabin: (params.get("cabin") || "Economy").trim() || "Economy",
      trip: normalizeTrip(params.get("trip")),
    };
  }

  function formatPKR(value) {
    return `PKR ${Math.round(Number(value) || 0).toLocaleString("en-US")}`;
  }

  function getPackageUnitPrice(flight, packageIndex) {
    return flight.price + PACKAGES[packageIndex].extra;
  }

  function getPackageTotal(flight, packageIndex = state.selectedPackage) {
    return getPackageUnitPrice(flight, packageIndex) * state.context.travelers;
  }

  function cacheDom() {
    dom.tripButtons = [...document.querySelectorAll("[data-trip-filter]")];
    dom.sortButtons = [...document.querySelectorAll("[data-sort]")];
    dom.stopInputs = [...document.querySelectorAll("[data-stop-filter]")];
    dom.airlineInputs = [...document.querySelectorAll("[data-airline-filter]")];
    dom.timeButtons = [...document.querySelectorAll("[data-time-filter]")];
    dom.baggageButton = document.querySelector("[data-baggage-filter]");
    dom.mobileDirect = document.querySelector("[data-mobile-direct]");
    dom.mobileBaggage = document.querySelector("[data-mobile-baggage]");
    dom.priceMenu = document.querySelector("[data-price-menu]");
    dom.priceLabel = document.querySelector("[data-price-label]");
    dom.priceOptions = [...document.querySelectorAll("[data-max-price]")];
    dom.fareDays = [...document.querySelectorAll("[data-fare-date]")];
    dom.desktopList = document.querySelector("[data-desktop-flight-list]");
    dom.mobileList = document.querySelector("[data-mobile-flight-list]");
    dom.desktopCards = dom.desktopList
      ? [...dom.desktopList.querySelectorAll("[data-flight-card]")]
      : [];
    dom.mobileCards = dom.mobileList
      ? [...dom.mobileList.querySelectorAll("[data-flight-card]")]
      : [];
    dom.emptyDesktop = document.querySelector("[data-empty-desktop]");
    dom.emptyMobile = document.querySelector("[data-empty-mobile]");
    dom.countLabels = [...document.querySelectorAll("[data-flight-count]")];
    dom.liveStatus = document.querySelector("[data-flight-live-status]");
    dom.routeDesktop = document.querySelector("[data-flight-route-desktop]");
    dom.routeMobile = document.querySelector("[data-flight-route-mobile]");
    dom.jdTitle = document.querySelector("[data-jd-title]");
    dom.jdPrice = document.querySelector("[data-jd-price]");
    dom.jdBaseLabel = document.querySelector("[data-jd-base-label]");
    dom.jdBase = document.querySelector("[data-jd-base]");
    dom.jdTax = document.querySelector("[data-jd-tax]");
    dom.jdTotal = document.querySelector("[data-jd-total]");
    dom.jdItinerary = document.querySelector(
      '[data-desktop-jd-panel="itinerary"]',
    );
    dom.jdPackages = document.querySelector("[data-jd-packages]");
    dom.jdCta = document.querySelector("[data-jd-cta]");
    dom.desktopJdTabs = [
      ...document.querySelectorAll("[data-desktop-jd-tab]"),
    ];
    dom.desktopJdPanels = [
      ...document.querySelectorAll("[data-desktop-jd-panel]"),
    ];
    dom.mobileJdTabs = [
      ...document.querySelectorAll("[data-mobile-jd-tab]"),
    ];
    dom.mobileJdPanels = [
      ...document.querySelectorAll("[data-mobile-jd-panel]"),
    ];
    dom.mobileBase = document.querySelector("[data-mobile-jd-base]");
    dom.mobileTax = document.querySelector("[data-mobile-jd-tax]");
    dom.mobileTotal = document.querySelector("[data-mobile-jd-total]");
    dom.mobilePackages = document.querySelector("[data-mobile-jd-packages]");
    dom.mobileCta = document.querySelector("[data-mobile-jd-cta]");
  }

  function renderRoute() {
    const { from, to, depart, returnDate } = state.context;
    if (dom.routeDesktop) {
      dom.routeDesktop.textContent = `${from.city.toUpperCase()} (${from.code}) → ${to.city.toUpperCase()} (${to.code}) · ${formatShortDate(depart)} – ${formatShortDate(returnDate, true)}`;
    }
    if (dom.routeMobile) {
      dom.routeMobile.textContent = `${from.code} → ${to.code} · ${formatShortDate(depart)} – ${formatShortDate(returnDate)}`;
    }
  }

  function syncTripButtons() {
    dom.tripButtons.forEach((button) => {
      const active = button.dataset.tripFilter === state.filters.trip;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function syncSortButtons() {
    dom.sortButtons.forEach((button) => {
      const active = button.dataset.sort === state.filters.sort;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function syncTimeButtons() {
    dom.timeButtons.forEach((button) => {
      const value = button.dataset.timeFilter;
      const active = state.filters.timeTouched
        ? state.filters.time === value
        : value === "morning";
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function syncBaggageButton() {
    if (!dom.baggageButton) return;
    const active = state.filters.minBaggage >= 30;
    dom.baggageButton.classList.toggle("is-active", active);
    dom.baggageButton.setAttribute("aria-pressed", active ? "true" : "false");
  }

  function syncPriceMenu() {
    const max = state.filters.maxPrice;
    if (dom.priceLabel) {
      dom.priceLabel.textContent = max ? `Max PKR ${max / 1000}k` : "No cap";
    }
    dom.priceOptions.forEach((option) => {
      const optionValue = Number(option.dataset.maxPrice);
      const active = optionValue === max;
      option.classList.toggle("is-active", active);
      option.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function matchesDesktopFilters(card) {
    const data = card.dataset;
    if (
      state.filters.trip !== "all" &&
      data.trip !== state.filters.trip
    ) {
      return false;
    }
    if (!state.filters.stops.has(data.stops)) return false;

    const airlines = (data.airlines || "").split(/\s+/).filter(Boolean);
    if (!airlines.some((airline) => state.filters.airlines.has(airline))) {
      return false;
    }
    if (
      state.filters.time &&
      data.depart !== state.filters.time
    ) {
      return false;
    }
    if (
      state.filters.minBaggage > 0 &&
      Number(data.baggage) < state.filters.minBaggage
    ) {
      return false;
    }
    if (
      state.filters.maxPrice > 0 &&
      Number(data.price) > state.filters.maxPrice
    ) {
      return false;
    }
    return true;
  }

  function matchesMobileFilters(card) {
    const data = card.dataset;
    if (
      state.filters.trip !== "all" &&
      data.trip !== state.filters.trip
    ) {
      return false;
    }
    const isDirect = data.stops === "nonstop";
    const hasLargeBaggage = Number(data.baggage) >= 30;
    const activeConditions = [];
    if (state.filters.mobileDirect) activeConditions.push(isDirect);
    if (state.filters.mobileBaggage) activeConditions.push(hasLargeBaggage);
    if (activeConditions.length && !activeConditions.some(Boolean)) {
      return false;
    }
    return true;
  }

  function syncDesktopCards() {
    let visible = 0;
    dom.desktopCards.forEach((card) => {
      const show = matchesDesktopFilters(card);
      card.hidden = !show;
      if (show) visible += 1;
    });
    if (dom.emptyDesktop) dom.emptyDesktop.hidden = visible !== 0;
    return visible;
  }

  function syncMobileCards() {
    let visible = 0;
    dom.mobileCards.forEach((card) => {
      const show = matchesMobileFilters(card);
      card.hidden = !show;
      if (show) visible += 1;
    });
    if (dom.emptyMobile) dom.emptyMobile.hidden = visible !== 0;
    dom.countLabels.forEach((label) => {
      label.textContent = `${visible} Fare${visible === 1 ? "" : "s"}`;
    });
    return visible;
  }

  function getVisibleDesktopCard() {
    return dom.desktopCards.find((card) => !card.hidden) || null;
  }

  function createElement(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function renderDesktopItinerary(flight) {
    if (!dom.jdItinerary) return;
    dom.jdItinerary.replaceChildren();

    if (flight.segments) {
      flight.segments.forEach((segment) => {
        const row = createElement("div", "fl-itin-segment");
        row.append(
          createElement("strong", "", segment.label),
          createElement("span", "", segment.time),
        );
        dom.jdItinerary.append(row);
      });
      return;
    }

    flight.itinerary.forEach((leg) => {
      const wrapper = createElement("div", "fl-itin-leg");
      const head = createElement("div", "fl-itin-leg__head");
      head.append(
        createElement("strong", "", leg.label),
        createElement("span", "", leg.aircraft),
      );

      const times = createElement("div", "fl-itin-times");
      const from = createElement("div", "fl-itin-time");
      from.append(
        createElement("strong", "", leg.from),
        createElement("span", "", leg.fromTerminal),
      );
      const duration = createElement(
        "span",
        "fl-itin-duration",
        leg.duration,
      );
      const to = createElement(
        "div",
        "fl-itin-time fl-itin-time--right",
      );
      to.append(
        createElement("strong", "", leg.to),
        createElement("span", "", leg.toTerminal),
      );
      times.append(from, duration, to);
      wrapper.append(head, times);
      dom.jdItinerary.append(wrapper);
    });
  }

  function renderDesktopPackages(flight) {
    if (!dom.jdPackages) return;
    dom.jdPackages.replaceChildren();
    PACKAGES.forEach((pkg, index) => {
      const button = createElement("button", "fl-package");
      button.type = "button";
      button.dataset.packageIndex = String(index);
      button.setAttribute(
        "aria-pressed",
        index === state.selectedPackage ? "true" : "false",
      );
      if (index === state.selectedPackage) {
        button.classList.add("is-selected");
      }

      const copy = createElement("span");
      copy.append(
        createElement("strong", "", pkg.name),
        createElement("small", "", pkg.detail),
      );
      button.append(
        copy,
        createElement(
          "strong",
          "",
          formatPKR(getPackageTotal(flight, index)),
        ),
      );
      dom.jdPackages.append(button);
    });
  }

  function buildBookingUrl(flight) {
    const packageInfo = PACKAGES[state.selectedPackage];
    const unitPrice = getPackageUnitPrice(flight, state.selectedPackage);
    const total = unitPrice * state.context.travelers;
    const params = new URLSearchParams();
    params.set("flight", flight.bookingCode);
    params.set("flightId", flight.id);
    params.set("trip", flight.trip);
    params.set(
      "from",
      `${state.context.from.city} (${state.context.from.code})`,
    );
    params.set("to", `${state.context.to.city} (${state.context.to.code})`);
    params.set("depart", state.context.departISO);
    if (flight.trip === "roundtrip") {
      params.set("return", state.context.returnISO);
    }
    params.set("travelers", String(state.context.travelers));
    params.set("cabin", state.context.cabin);
    params.set("package", packageInfo.name);
    params.set("unitPrice", String(unitPrice));
    params.set("price", String(total));
    params.set("base", String(flight.base * state.context.travelers));
    params.set("tax", String(flight.tax * state.context.travelers));
    return `flight-booking.html?${params.toString()}`;
  }

  function setCtaState(link, flight) {
    if (!link) return;
    if (!flight) {
      link.href = "#";
      link.classList.add("is-disabled");
      link.setAttribute("aria-disabled", "true");
      link.tabIndex = -1;
      return;
    }
    link.href = buildBookingUrl(flight);
    link.classList.remove("is-disabled");
    link.removeAttribute("aria-disabled");
    link.removeAttribute("tabindex");
  }

  function renderMobileJourneyDesk() {
    const flight = FLIGHTS.rt;
    const travelers = state.context.travelers;
    const total = getPackageTotal(flight);

    if (dom.mobileBase) {
      dom.mobileBase.textContent = formatPKR(flight.base * travelers);
    }
    if (dom.mobileTax) {
      dom.mobileTax.textContent = formatPKR(flight.tax * travelers);
    }
    if (dom.mobileTotal) {
      dom.mobileTotal.textContent = formatPKR(total);
    }

    if (dom.mobilePackages) {
      dom.mobilePackages.className = "fl-mobile-package-list";
      dom.mobilePackages.replaceChildren();
      PACKAGES.forEach((pkg, index) => {
        const button = createElement("button", "fl-mobile-package");
        button.type = "button";
        button.dataset.mobilePackageIndex = String(index);
        button.setAttribute(
          "aria-pressed",
          index === state.selectedPackage ? "true" : "false",
        );
        if (index === state.selectedPackage) {
          button.classList.add("is-selected");
        }
        button.append(
          createElement("strong", "", pkg.name),
          createElement("span", "", formatPKR(getPackageTotal(flight, index))),
        );
        dom.mobilePackages.append(button);
      });
    }

    setCtaState(dom.mobileCta, flight);
  }

  function renderJourneyDesk() {
    const flight = state.selectedFlight
      ? FLIGHTS[state.selectedFlight]
      : null;

    if (!flight) {
      if (dom.jdTitle) dom.jdTitle.textContent = "No flights match";
      if (dom.jdPrice) dom.jdPrice.textContent = "—";
      if (dom.jdBaseLabel) dom.jdBaseLabel.textContent = "Base fare";
      if (dom.jdBase) dom.jdBase.textContent = "—";
      if (dom.jdTax) dom.jdTax.textContent = "—";
      if (dom.jdTotal) dom.jdTotal.textContent = "—";
      if (dom.jdItinerary) {
        dom.jdItinerary.replaceChildren(
          createElement(
            "div",
            "fl-itin-segment",
            "Adjust the filters to view another itinerary.",
          ),
        );
      }
      if (dom.jdPackages) dom.jdPackages.replaceChildren();
      setCtaState(dom.jdCta, null);
      return;
    }

    const travelers = state.context.travelers;
    const total = getPackageTotal(flight);
    if (dom.jdTitle) dom.jdTitle.textContent = flight.title;
    if (dom.jdPrice) dom.jdPrice.textContent = formatPKR(total);
    if (dom.jdBaseLabel) {
      dom.jdBaseLabel.textContent = `Base fare (${travelers} adult${travelers === 1 ? "" : "s"})`;
    }
    if (dom.jdBase) {
      dom.jdBase.textContent = formatPKR(flight.base * travelers);
    }
    if (dom.jdTax) {
      dom.jdTax.textContent = formatPKR(flight.tax * travelers);
    }
    if (dom.jdTotal) dom.jdTotal.textContent = formatPKR(total);
    renderDesktopItinerary(flight);
    renderDesktopPackages(flight);
    setCtaState(dom.jdCta, flight);
  }

  function setSelectedFlight(id, options = {}) {
    const nextId = id && FLIGHTS[id] ? id : null;
    if (
      options.resetPackage !== false &&
      nextId !== state.selectedFlight
    ) {
      state.selectedPackage = 0;
    }
    state.selectedFlight = nextId;

    dom.desktopCards.forEach((card) => {
      const selected = card.dataset.flight === state.selectedFlight;
      card.classList.toggle("is-selected", selected);
      const button = card.querySelector("[data-inspect-flight]");
      if (button) {
        button.setAttribute("aria-pressed", selected ? "true" : "false");
      }
    });

    renderJourneyDesk();
    renderMobileJourneyDesk();
  }

  function setSelectedPackage(index) {
    const nextIndex = Number(index);
    if (!PACKAGES[nextIndex]) return;
    state.selectedPackage = nextIndex;
    renderJourneyDesk();
    renderMobileJourneyDesk();
  }

  function syncAllFilters(options = {}) {
    const visibleDesktop = syncDesktopCards();
    const visibleMobile = syncMobileCards();

    if (options.autoSelect !== false) {
      const selectedCard = dom.desktopCards.find(
        (card) => card.dataset.flight === state.selectedFlight,
      );
      if (!selectedCard || selectedCard.hidden) {
        const firstVisible = getVisibleDesktopCard();
        setSelectedFlight(
          firstVisible ? firstVisible.dataset.flight : null,
          { resetPackage: true },
        );
      }
    }

    if (dom.liveStatus) {
      const count = window.innerWidth >= 1200 ? visibleDesktop : visibleMobile;
      dom.liveStatus.textContent = `${count} flight${count === 1 ? "" : "s"} match the current filters.`;
    }
  }

  function sortDesktopCards(sort) {
    const comparators = {
      recommended: (a, b) =>
        Number(a.dataset.order) - Number(b.dataset.order),
      cheapest: (a, b) =>
        Number(a.dataset.price) - Number(b.dataset.price) ||
        Number(a.dataset.order) - Number(b.dataset.order),
      fastest: (a, b) =>
        Number(a.dataset.duration) - Number(b.dataset.duration) ||
        Number(a.dataset.order) - Number(b.dataset.order),
    };
    const comparator = comparators[sort] || comparators.recommended;
    const sorted = [...dom.desktopCards].sort(comparator);
    sorted.forEach((card) => dom.desktopList.append(card));
    dom.desktopCards = sorted;
    state.filters.sort = sort;
    syncSortButtons();
  }

  function activateTab(buttons, panels, value) {
    buttons.forEach((button) => {
      const active = button.dataset.desktopJdTab
        ? button.dataset.desktopJdTab === value
        : button.dataset.mobileJdTab === value;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-selected", active ? "true" : "false");
      button.tabIndex = active ? 0 : -1;
    });
    panels.forEach((panel) => {
      const panelValue = panel.dataset.desktopJdPanel
        ? panel.dataset.desktopJdPanel
        : panel.dataset.mobileJdPanel;
      panel.hidden = panelValue !== value;
    });
  }

  function bindTabGroup(buttons, panels) {
    if (!buttons.length) return;
    const activate = (button) => {
      const value = button.dataset.desktopJdTab || button.dataset.mobileJdTab;
      activateTab(buttons, panels, value);
    };
    buttons.forEach((button, index) => {
      button.addEventListener("click", () => activate(button));
      button.addEventListener("keydown", (event) => {
        let nextIndex = null;
        if (event.key === "ArrowRight") nextIndex = (index + 1) % buttons.length;
        if (event.key === "ArrowLeft") {
          nextIndex = (index - 1 + buttons.length) % buttons.length;
        }
        if (event.key === "Home") nextIndex = 0;
        if (event.key === "End") nextIndex = buttons.length - 1;
        if (nextIndex === null) return;
        event.preventDefault();
        buttons[nextIndex].focus();
        activate(buttons[nextIndex]);
      });
    });
  }

  function bindEvents() {
    dom.tripButtons.forEach((button) => {
      button.addEventListener("click", () => {
        state.filters.trip = button.dataset.tripFilter || "all";
        syncTripButtons();
        syncAllFilters({ autoSelect: true });
      });
    });

    dom.sortButtons.forEach((button) => {
      button.addEventListener("click", () => {
        sortDesktopCards(button.dataset.sort || "recommended");
      });
    });

    dom.stopInputs.forEach((input) => {
      input.addEventListener("change", () => {
        const value = input.dataset.stopFilter;
        if (input.checked) state.filters.stops.add(value);
        else state.filters.stops.delete(value);
        syncAllFilters({ autoSelect: true });
      });
    });

    dom.airlineInputs.forEach((input) => {
      input.addEventListener("change", () => {
        const value = input.dataset.airlineFilter;
        if (input.checked) state.filters.airlines.add(value);
        else state.filters.airlines.delete(value);
        syncAllFilters({ autoSelect: true });
      });
    });

    dom.timeButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const value = button.dataset.timeFilter;
        if (!state.filters.timeTouched) {
          state.filters.timeTouched = true;
          state.filters.time = value;
        } else if (state.filters.time === value) {
          state.filters.time = null;
        } else {
          state.filters.time = value;
        }
        syncTimeButtons();
        syncAllFilters({ autoSelect: true });
      });
    });

    if (dom.baggageButton) {
      dom.baggageButton.addEventListener("click", () => {
        state.filters.minBaggage =
          state.filters.minBaggage >= 30 ? 0 : 30;
        syncBaggageButton();
        syncAllFilters({ autoSelect: true });
      });
    }

    dom.priceOptions.forEach((option) => {
      option.addEventListener("click", () => {
        state.filters.maxPrice = Number(option.dataset.maxPrice) || 0;
        syncPriceMenu();
        if (dom.priceMenu) dom.priceMenu.open = false;
        syncAllFilters({ autoSelect: true });
      });
    });

    if (dom.mobileDirect) {
      dom.mobileDirect.addEventListener("change", () => {
        state.filters.mobileDirect = dom.mobileDirect.checked;
        syncAllFilters({ autoSelect: true });
      });
    }

    if (dom.mobileBaggage) {
      dom.mobileBaggage.addEventListener("change", () => {
        state.filters.mobileBaggage = dom.mobileBaggage.checked;
        syncAllFilters({ autoSelect: true });
      });
    }

    dom.fareDays.forEach((button) => {
      button.addEventListener("click", () => {
        state.fareDate = button.dataset.fareDate;
        dom.fareDays.forEach((day) => {
          const active = day === button;
          day.classList.toggle("is-active", active);
          day.setAttribute("aria-pressed", active ? "true" : "false");
        });
        const dateText = button.querySelector("span")?.textContent || "";
        const priceText = button.querySelector("strong")?.textContent || "";
        if (dom.liveStatus) {
          dom.liveStatus.textContent = `Fare date ${dateText}, PKR ${priceText}, selected.`;
        }
      });
    });

    if (dom.desktopList) {
      dom.desktopList.addEventListener("click", (event) => {
        const button = event.target.closest("[data-inspect-flight]");
        if (!button) return;
        setSelectedFlight(button.dataset.inspectFlight);
      });
    }

    if (dom.jdPackages) {
      dom.jdPackages.addEventListener("click", (event) => {
        const button = event.target.closest("[data-package-index]");
        if (button) setSelectedPackage(button.dataset.packageIndex);
      });
    }

    if (dom.mobilePackages) {
      dom.mobilePackages.addEventListener("click", (event) => {
        const button = event.target.closest("[data-mobile-package-index]");
        if (button) setSelectedPackage(button.dataset.mobilePackageIndex);
      });
    }

    bindTabGroup(dom.desktopJdTabs, dom.desktopJdPanels);
    bindTabGroup(dom.mobileJdTabs, dom.mobileJdPanels);

    document.addEventListener("click", (event) => {
      if (
        dom.priceMenu &&
        dom.priceMenu.open &&
        !dom.priceMenu.contains(event.target)
      ) {
        dom.priceMenu.open = false;
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && dom.priceMenu?.open) {
        dom.priceMenu.open = false;
        dom.priceMenu.querySelector("summary")?.focus();
      }
    });
  }

  function init() {
    state.context = parseContext();
    state.filters.trip = state.context.trip;
    cacheDom();
    renderRoute();
    syncTripButtons();
    syncSortButtons();
    syncTimeButtons();
    syncBaggageButton();
    syncPriceMenu();
    bindEvents();
    syncAllFilters({ autoSelect: true });
    setSelectedFlight(state.selectedFlight, { resetPackage: false });
    renderMobileJourneyDesk();
    activateTab(
      dom.desktopJdTabs,
      dom.desktopJdPanels,
      "itinerary",
    );
    activateTab(dom.mobileJdTabs, dom.mobileJdPanels, "itinerary");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
