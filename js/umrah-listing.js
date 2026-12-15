(() => {
  "use strict";

  const AIRLINE_LOGOS = {
    XY: `
      <svg class="tu-airline-logo" viewBox="0 0 40 40" role="img" aria-label="Flynas">
        <rect width="40" height="40" fill="#00A6CE"></rect>
        <path d="M9 24 C14 14, 24 11, 32 13 C26 16, 20 20, 16 28 Z" fill="#FFFFFF"></path>
        <circle cx="28" cy="24" r="3" fill="#0A2147"></circle>
      </svg>
    `,
    "9P": `
      <svg class="tu-airline-logo" viewBox="0 0 40 40" role="img" aria-label="FlyJinnah">
        <rect width="40" height="40" fill="#C8102E"></rect>
        <path d="M10 26 Q 20 10, 31 15 L 24 27 L 18 22 Z" fill="#FFFFFF"></path>
        <circle cx="27" cy="14" r="2.2" fill="#F5B700"></circle>
      </svg>
    `,
    PK: `
      <svg class="tu-airline-logo" viewBox="0 0 40 40" role="img" aria-label="PIA">
        <rect width="40" height="40" fill="#006633"></rect>
        <path d="M9 22 C15 14, 25 12, 32 15 L23 26 L16 21 Z" fill="#F5B700"></path>
        <path d="M12 28 H29" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"></path>
      </svg>
    `,
  };

  const GROUPS = [
    {
      code: "UG-100771",
      badge: "XY",
      airline: "XY-Flynas",
      airlineNote: "طيران ناس",
      route: "SKT → JED → SKT",
      sector: "SKT-JED",
      dates: "20 Dec – 03 Jan",
      month: "Dec",
      days: 15,
      seats: "1 Seat left",
      urgent: true,
      outbound: { date: "20 Dec", flight: "XY586 · SKT → JED", time: "12:10 – 16:50" },
      inbound: { date: "03 Jan", flight: "XY587 · JED → SKT", time: "04:15 – 11:20" },
      makkah: "SAFWA AL MIAD / SIMILAR",
      madinah: "RABWA TUL SAFWA",
      transport: "SHARING",
      minPrice: 223000,
      prices: [
        ["Sharing", "PKR 223,000"],
        ["Quad", "PKR 227,500"],
        ["Triple", "PKR 235,500"],
        ["Double", "PKR 251,500"],
      ],
    },
    {
      code: "UG-100772",
      badge: "XY",
      airline: "XY-Flynas",
      airlineNote: "طيران ناس",
      route: "SKT → JED → SKT",
      sector: "SKT-JED",
      dates: "20 Dec – 03 Jan",
      month: "Dec",
      days: 15,
      seats: "1 Seat left",
      urgent: true,
      outbound: { date: "20 Dec", flight: "XY586 · SKT → JED", time: "12:10 – 16:50" },
      inbound: { date: "03 Jan", flight: "XY587 · JED → SKT", time: "04:15 – 11:20" },
      makkah: "DIWAN BAIT / MELLA 2",
      madinah: "KARAM GOLDEN / SIMILAR",
      transport: "SHARING",
      minPrice: 247500,
      prices: [
        ["Sharing", "PKR 247,500"],
        ["Quad", "PKR 253,500"],
        ["Triple", "PKR 265,500"],
        ["Double", "PKR 296,000"],
      ],
    },
    {
      code: "UG-100773",
      badge: "XY",
      airline: "XY-Flynas",
      airlineNote: "طيران ناس",
      route: "SKT → JED → SKT",
      sector: "SKT-JED",
      dates: "20 Dec – 03 Jan",
      month: "Dec",
      days: 15,
      seats: "1 Seat left",
      urgent: true,
      outbound: { date: "20 Dec", flight: "XY586 · SKT → JED", time: "12:10 – 16:50" },
      inbound: { date: "03 Jan", flight: "XY587 · JED → SKT", time: "04:15 – 11:20" },
      makkah: "AREEJ AL ZAHBI / SIMILAR",
      madinah: "BURJ MUKHTARA / SIMILAR",
      transport: "SHARING",
      minPrice: 262000,
      prices: [
        ["Sharing", "PKR 262,000"],
        ["Quad", "PKR 269,500"],
        ["Triple", "PKR 283,500"],
        ["Double", "PKR 322,500"],
      ],
    },
    {
      code: "UG-100774",
      badge: "9P",
      airline: "9P-FlyJinnah",
      airlineNote: "Lahore · Jeddah",
      route: "LHE → JED → LHE",
      sector: "LHE-JED",
      dates: "19 Dec – 08 Jan",
      month: "Dec",
      days: 21,
      seats: "14 Seats",
      urgent: false,
      outbound: { date: "19 Dec", flight: "9P586 · LHE → JED", time: "17:30 – 21:45" },
      inbound: { date: "08 Jan", flight: "9P587 · JED → LHE", time: "22:45 – 05:35" },
      makkah: "SAFWA AL MIAD / SIMILAR",
      madinah: "RABWA TUL SAFWA",
      transport: "SHARING",
      minPrice: 255500,
      prices: [
        ["Triple", "PKR 255,500"],
        ["Child", "PKR 210,000"],
        ["Infant", "PKR 70,000"],
      ],
    },
    {
      code: "UG-100742",
      badge: "PK",
      airline: "PK-PIA",
      airlineNote: "Pakistan International",
      route: "ISB → MED → JED → ISB",
      sector: "ISB-MED",
      dates: "19 Jul – 02 Aug",
      month: "Jul",
      days: 15,
      seats: "9 Seats",
      urgent: false,
      outbound: { date: "19 Jul", flight: "PK713 · ISB → MED", time: "02:20 – 05:20" },
      inbound: { date: "02 Aug", flight: "PK742 · JED → ISB", time: "02:30 – 10:00" },
      makkah: "RUKAN AL ZAWIA / SIMILAR",
      madinah: "DIYAR SAFA / SIMILAR",
      transport: "SHARING",
      minPrice: 282000,
      prices: [
        ["Sharing", "PKR 282,000"],
        ["Child", "PKR 282,000"],
        ["Infant", "PKR 80,500"],
      ],
    },
  ];

  const SEARCH_SECTOR_BY_CODE = {
    KHI: "KHI-JED",
    LHE: "LHE-JED",
    ISB: "ISB-MED",
    SKT: "SKT-JED",
    MUX: "MUX-JED",
    PEW: "PEW-JED",
  };

  const MONTH_NAMES = {
    Jan: "January",
    Feb: "February",
    Mar: "March",
    Apr: "April",
    May: "May",
    Jun: "June",
    Jul: "July",
    Aug: "August",
    Sep: "September",
    Oct: "October",
    Nov: "November",
    Dec: "December",
  };

  const state = {
    desktopSector: "ALL",
    desktopCount: GROUPS.length,
    mobileCount: GROUPS.length,
    searchContext: null,
  };

  const dom = {};

  function cacheDom() {
    dom.desktopList = document.querySelector("[data-ul-desktop-list]");
    dom.mobileList = document.querySelector("[data-ul-mobile-list]");
    dom.query = document.querySelector("[data-ul-query]");
    dom.duration = document.querySelector("[data-ul-duration]");
    dom.month = document.querySelector("[data-ul-month]");
    dom.sort = document.querySelector("[data-ul-sort]");
    dom.price = document.querySelector("[data-ul-price]");
    dom.priceLabel = document.querySelector("[data-ul-price-label]");
    dom.makkah = document.querySelector("[data-ul-makkah]");
    dom.madinah = document.querySelector("[data-ul-madinah]");
    dom.airlineInputs = [...document.querySelectorAll("[data-ul-airline]")];
    dom.sectorButtons = [...document.querySelectorAll("[data-ul-sector]")];
    dom.sectorHint = document.querySelector(".tu-sector-hint");
    dom.clearButton = document.querySelector("[data-ul-clear]");
    dom.mobileQuery = document.querySelector("[data-ul-mobile-query]");
    dom.mobileDuration = document.querySelector("[data-ul-mobile-duration]");
    dom.mobileAirline = document.querySelector("[data-ul-mobile-airline]");
    dom.mobileFilterButton = document.querySelector("[data-ul-filter-toggle]");
    dom.mobileFilterDrawer = document.getElementById("mobileUmrahFilters");
    dom.resultStatus = document.querySelector("[data-ul-result-status]");
    dom.desktopCountLabel = document.querySelector("[data-ul-count-label]");
    dom.mobileCountLabel = document.querySelector("[data-ul-mobile-count-label]");
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function formatMoney(value) {
    return `PKR ${Number(value).toLocaleString("en-US")}`;
  }

  function formatCount(count) {
    const noun = `group${count === 1 ? "" : "s"}`;
    if (state.searchContext?.from) return `${count} ${noun} for ${state.searchContext.from}`;
    return `${count} ${noun} available`;
  }

  function airlineLogo(badge) {
    return AIRLINE_LOGOS[badge] || "";
  }

  function buildPackageUrl(group) {
    const params = new URLSearchParams({
      package: group.code,
      airline: group.airline,
      route: group.route,
      dates: group.dates,
      days: String(group.days),
      price: String(group.minPrice),
      makkah: group.makkah,
      madinah: group.madinah,
      transport: group.transport,
      sector: group.sector,
      month: group.month,
    });
    if (state.searchContext) {
      const context = state.searchContext;
      const contextFields = {
        from: context.from,
        fromCode: context.fromCode,
        airport: context.airport,
        departureDate: context.departureDate,
        searchMonth: context.month,
        nights: context.nights ? String(context.nights) : "",
        adults: String(context.adults || 1),
        children: String(context.children || 0),
        infants: String(context.infants || 0),
        travelers: String(context.travelers || 1),
        transfers: context.transfers ? "1" : "0",
      };
      Object.entries(contextFields).forEach(([key, value]) => {
        if (value) params.set(key, value);
      });
    }
    return `umrah-book.html?${params.toString()}`;
  }

  function flightLineSvg(id, stroke, movingDot) {
    return `
      <svg class="tu-flight-line" viewBox="0 0 80 16" fill="none" aria-hidden="true">
        <path id="${id}" d="M4 8 L76 8" stroke="${stroke}" stroke-width="1.2" stroke-dasharray="3 3" class="tu-anim-arc"></path>
        <circle cx="4" cy="8" r="2.5" fill="#0A2147"></circle>
        <circle cx="76" cy="8" r="2.5" fill="#F5B700"></circle>
        <circle r="2.5" fill="${movingDot}">
          <animateMotion dur="3.6s" repeatCount="indefinite">
            <mpath href="#${id}"></mpath>
          </animateMotion>
        </circle>
      </svg>
    `;
  }

  function mobileFlightPath(idx) {
    return `
      <svg class="tu-flight-mini" viewBox="0 0 64 14" fill="none" aria-hidden="true">
        <path id="tu-mobile-path-${idx}" d="M3 7 L61 7" stroke="#1D4ED8" stroke-width="1.2" stroke-dasharray="3 3" class="tu-anim-arc"></path>
        <circle cx="3" cy="7" r="2" fill="#0A2147"></circle>
        <circle cx="61" cy="7" r="2" fill="#F5B700"></circle>
        <circle r="2.2" fill="#1D4ED8">
          <animateMotion dur="3.5s" repeatCount="indefinite">
            <mpath href="#tu-mobile-path-${idx}"></mpath>
          </animateMotion>
        </circle>
      </svg>
    `;
  }

  function emptyMarkup(type) {
    const context = state.searchContext;
    const searchSummary = context
      ? `${context.from || "your departure city"} · ${context.nights || "selected"} nights${context.month ? ` · ${context.month}` : ""}`
      : "";
    const copy = context
      ? `No Umrah packages match ${searchSummary}. Try another departure city, date, or night selection, or clear the filters.`
      : "Try changing your search or filters, or clear all filters to see every available package.";
    return `
      <div class="tu-empty">
        <span class="material-symbols-outlined" aria-hidden="true">search_off</span>
        <h2>No Umrah packages found</h2>
        <p>${escapeHtml(copy)}</p>
        <button type="button" data-ul-empty-clear="${type}">Clear filters</button>
      </div>
    `;
  }

  function seatsMarkup(group) {
    return `
      <span class="tu-seats-pill${group.urgent ? " is-urgent" : ""}">
        <i class="tu-dot tu-dot--beam" aria-hidden="true"></i>
        <span>${escapeHtml(group.seats)}</span>
      </span>
    `;
  }

  function desktopCardMarkup(group, index) {
    const bookUrl = buildPackageUrl(group);
    const prices = group.prices
      .map(
        ([label, value]) => `
          <div class="tu-price-item">
            <span class="tu-price-item__label">${escapeHtml(label)}</span>
            <span class="tu-price-item__value">${escapeHtml(value)}</span>
          </div>
        `,
      )
      .join("");

    return `
      <article class="tu-card tu-enter" style="animation-delay:${index * 60}ms">
        <div class="tu-card__head">
          <div class="tu-airline">
            ${airlineLogo(group.badge)}
            <div class="tu-airline__copy">
              <h2>
                ${escapeHtml(group.airline)}
                <span class="tu-airline-note">${escapeHtml(group.airlineNote)}</span>
                <span class="tu-card-code">${escapeHtml(group.code)}</span>
              </h2>
              <p>${escapeHtml(group.route)} · ${escapeHtml(group.dates)}</p>
            </div>
          </div>
          <div class="tu-card__pills">
            <span class="tu-days-pill">${group.days} Days</span>
            ${seatsMarkup(group)}
          </div>
        </div>

        <div class="tu-card__body">
          <div class="tu-card__details">
            <div class="tu-flights-box">
              <div class="tu-flight-row">
                <span class="tu-flight-row__date">${escapeHtml(group.outbound.date)}</span>
                <span class="tu-flight-row__flight">${escapeHtml(group.outbound.flight)}</span>
                ${flightLineSvg(`tu-ob-${index}`, "#1D4ED8", "#1D4ED8")}
                <span class="tu-flight-row__time">${escapeHtml(group.outbound.time)}</span>
              </div>
              <div class="tu-flight-row">
                <span class="tu-flight-row__date">${escapeHtml(group.inbound.date)}</span>
                <span class="tu-flight-row__flight">${escapeHtml(group.inbound.flight)}</span>
                ${flightLineSvg(`tu-ib-${index}`, "#0A2147", "#0A2147")}
                <span class="tu-flight-row__time">${escapeHtml(group.inbound.time)}</span>
              </div>
            </div>

            <div class="tu-hotels-box">
              <div class="tu-hotel-row">
                <span class="material-symbols-outlined" aria-hidden="true">mosque</span>
                <span class="tu-hotel-row__label">Makkah:</span>
                <span class="tu-hotel-row__value">${escapeHtml(group.makkah)}</span>
              </div>
              <div class="tu-hotel-row">
                <span class="material-symbols-outlined" aria-hidden="true">nights_stay</span>
                <span class="tu-hotel-row__label">Madinah:</span>
                <span class="tu-hotel-row__value">${escapeHtml(group.madinah)}</span>
              </div>
              <div class="tu-hotel-row">
                <span class="material-symbols-outlined" aria-hidden="true">directions_bus</span>
                <span class="tu-hotel-row__label">Transport:</span>
                <span class="tu-hotel-row__value tu-hotel-row__value--mono">
                  ${escapeHtml(group.transport)}
                </span>
              </div>
            </div>
          </div>

          <div class="tu-card__footer">
            <div class="tu-card__prices">${prices}</div>
            <a class="tu-book-btn" href="${bookUrl}">
              <span>Book Now</span>
              <span class="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
            </a>
          </div>
        </div>
      </article>
    `;
  }

  function mobileCardMarkup(group, index) {
    const bookUrl = buildPackageUrl(group);
    const startingPrice = group.prices?.[0]?.[1] || formatMoney(group.minPrice);

    return `
      <article class="tu-mobile-card tu-enter" style="animation-delay:${index * 50}ms">
        <div class="tu-mobile-card__head">
          <div class="tu-airline">
            ${airlineLogo(group.badge)}
            <div class="tu-airline__copy">
              <h2>${escapeHtml(group.airline)} · ${escapeHtml(group.code)}</h2>
              <p>${escapeHtml(group.route)}</p>
            </div>
          </div>
          ${seatsMarkup(group)}
        </div>

        <div class="tu-mobile-card__body">
          <div class="tu-mobile-hotels">
            <p><strong>Makkah:</strong> ${escapeHtml(group.makkah)}</p>
            <p><strong>Madinah:</strong> ${escapeHtml(group.madinah)}</p>
            <div class="tu-mobile-dates-row">
              <span>${escapeHtml(group.dates)} · ${group.days} Days</span>
              ${mobileFlightPath(index)}
            </div>
          </div>

          <div class="tu-mobile-footer">
            <div class="tu-mobile-price">
              <span>Starting from</span>
              <strong>${escapeHtml(startingPrice)}</strong>
            </div>
            <a class="tu-book-btn" href="${bookUrl}">
              <span>Book Now</span>
              <span class="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
            </a>
          </div>
        </div>
      </article>
    `;
  }

  function haystack(group) {
    return `${group.code} ${group.airline} ${group.airlineNote} ${group.makkah} ${group.madinah} ${group.route} ${group.sector}`.toLowerCase();
  }

  function getDesktopResults() {
    const query = dom.query.value.trim().toLowerCase();
    const duration = dom.duration.value;
    const month = dom.month.value;
    const sort = dom.sort.value;
    const maxPrice = Number(dom.price.value);
    const selectedAirlines = new Set(
      dom.airlineInputs.filter((input) => input.checked).map((input) => input.value),
    );
    const makkah = dom.makkah.value;
    const madinah = dom.madinah.value;

    const results = GROUPS.filter((group) => {
      if (query && !haystack(group).includes(query)) return false;
      if (duration !== "ALL" && String(group.days) !== duration) return false;
      if (month !== "ALL" && group.month !== month) return false;
      if (state.desktopSector !== "ALL" && group.sector !== state.desktopSector) return false;
      if (!selectedAirlines.has(group.badge)) return false;
      if (group.minPrice > maxPrice) return false;
      if (makkah !== "ALL" && !group.makkah.includes(makkah)) return false;
      if (madinah !== "ALL" && !group.madinah.includes(madinah)) return false;
      return true;
    });

    if (sort === "price") results.sort((a, b) => a.minPrice - b.minPrice);
    return results;
  }

  function getMobileResults() {
    const query = dom.mobileQuery.value.trim().toLowerCase();
    const duration = dom.mobileDuration.value;
    const airline = dom.mobileAirline.value;
    const month = dom.month.value;

    return GROUPS.filter((group) => {
      if (query && !haystack(group).includes(query)) return false;
      if (duration !== "ALL" && String(group.days) !== duration) return false;
      if (airline !== "ALL" && group.badge !== airline) return false;
      if (state.desktopSector !== "ALL" && group.sector !== state.desktopSector) return false;
      if (month !== "ALL" && group.month !== month) return false;
      return true;
    });
  }

  function updateCounts() {
    const desktopLabel = formatCount(state.desktopCount);
    const mobileLabel = formatCount(state.mobileCount);
    dom.desktopCountLabel.textContent = desktopLabel;
    dom.mobileCountLabel.textContent = mobileLabel;

    const isDesktop = window.matchMedia("(min-width: 1200px)").matches;
    const count = isDesktop ? state.desktopCount : state.mobileCount;
    const context = state.searchContext;
    const searchCopy = context
      ? ` Search: ${context.from || "Any city"}, ${context.nights || "any"} nights${context.month ? `, ${context.month}` : ""}.`
      : "";
    dom.resultStatus.textContent = `${count} Umrah package${count === 1 ? "" : "s"} match the current filters.${searchCopy}`;
  }

  function renderDesktopList() {
    const results = getDesktopResults();
    state.desktopCount = results.length;
    dom.desktopList.innerHTML = results.length
      ? results.map(desktopCardMarkup).join("")
      : emptyMarkup("desktop");
    updateCounts();
  }

  function renderMobileList() {
    const results = getMobileResults();
    state.mobileCount = results.length;
    dom.mobileList.innerHTML = results.length
      ? results.map(mobileCardMarkup).join("")
      : emptyMarkup("mobile");
    updateCounts();
  }

  function setPriceLabel() {
    dom.priceLabel.textContent = formatMoney(dom.price.value);
  }

  function resetDesktopFilters() {
    clearSearchContext();
    dom.query.value = "";
    dom.duration.value = "ALL";
    dom.mobileDuration.value = "ALL";
    dom.month.value = "ALL";
    dom.sort.value = "date";
    dom.price.value = "300000";
    setPriceLabel();
    dom.makkah.value = "ALL";
    dom.madinah.value = "ALL";
    dom.airlineInputs.forEach((input) => {
      input.checked = true;
    });
    state.desktopSector = "ALL";
    syncSectorUi();
    renderDesktopList();
    renderMobileList();
  }

  function resetMobileFilters() {
    const hadSearchContext = clearSearchContext();
    dom.mobileQuery.value = "";
    dom.mobileDuration.value = "ALL";
    dom.mobileAirline.value = "ALL";
    if (hadSearchContext) {
      dom.query.value = "";
      dom.duration.value = "ALL";
      dom.month.value = "ALL";
      state.desktopSector = "ALL";
      syncSectorUi();
      renderDesktopList();
    }
    renderMobileList();
  }

  function toggleMobileFilters() {
    const willOpen = dom.mobileFilterDrawer.hidden;
    dom.mobileFilterDrawer.hidden = !willOpen;
    dom.mobileFilterButton.setAttribute("aria-expanded", willOpen ? "true" : "false");
    dom.mobileFilterButton.classList.toggle("is-open", willOpen);
  }

  function monthFromISO(value) {
    const parts = String(value || "").split("-").map(Number);
    if (parts.length !== 3 || parts.some((part) => !Number.isFinite(part))) return "";
    const date = new Date(parts[0], parts[1] - 1, parts[2]);
    if (date.getFullYear() !== parts[0] || date.getMonth() !== parts[1] - 1 || date.getDate() !== parts[2]) {
      return "";
    }
    return Object.keys(MONTH_NAMES)[date.getMonth()] || "";
  }

  function normalizeMonth(value, isoDate) {
    const raw = String(value || "").trim().toLowerCase();
    const direct = Object.keys(MONTH_NAMES).find(
      (month) => month.toLowerCase() === raw || MONTH_NAMES[month].toLowerCase() === raw,
    );
    return direct || monthFromISO(isoDate) || "ALL";
  }

  function parseSearchContext() {
    const params = new URLSearchParams(window.location.search);
    const searchKeys = [
      "from",
      "fromCode",
      "airport",
      "departureDate",
      "searchMonth",
      "month",
      "nights",
      "adults",
      "children",
      "infants",
      "travelers",
      "transfers",
    ];
    if (!searchKeys.some((key) => params.has(key))) return null;

    const cityToCode = {
      karachi: "KHI",
      lahore: "LHE",
      islamabad: "ISB",
      sialkot: "SKT",
      multan: "MUX",
      peshawar: "PEW",
    };
    const from = params.get("from")?.trim() || "";
    const fromCode = (
      params.get("fromCode") ||
      cityToCode[from.toLowerCase()] ||
      ""
    )
      .trim()
      .toUpperCase()
      .slice(0, 3);
    const departureDate = params.get("departureDate")?.trim() || "";
    const nights = Math.max(0, Number(params.get("nights")) || 0);
    const adults = Math.max(1, Number(params.get("adults")) || 1);
    const children = Math.max(0, Number(params.get("children")) || 0);
    const infants = Math.max(0, Number(params.get("infants")) || 0);
    const travelers = Math.max(
      adults + children + infants,
      Number(params.get("travelers")) || 0,
    );
    const month = normalizeMonth(
      params.get("searchMonth") || params.get("month"),
      departureDate,
    );
    const sector =
      params.get("sector")?.toUpperCase() ||
      SEARCH_SECTOR_BY_CODE[fromCode] ||
      "ALL";

    return {
      from: from || fromCode || "Selected departure",
      fromCode,
      airport: params.get("airport")?.trim() || "",
      departureDate,
      month,
      nights,
      duration: nights > 0 ? String(nights + 1) : "ALL",
      adults,
      children,
      infants,
      travelers,
      transfers: params.get("transfers") !== "0",
      sector,
    };
  }

  function ensureSelectOption(select, value, label) {
    if (!select || !value || value === "ALL") return;
    if (![...select.options].some((option) => option.value === value)) {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = label;
      option.dataset.ulSearchOption = "true";
      select.append(option);
    }
    select.value = value;
  }

  function syncSectorUi() {
    dom.sectorButtons.forEach((button) => {
      const active = button.dataset.ulSector === state.desktopSector;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
    if (dom.sectorHint) {
      dom.sectorHint.textContent =
        state.desktopSector === "ALL"
          ? "Select departure & arrival route"
          : `Search: ${state.desktopSector.replace("-", " → ")}`;
    }
  }

  function applySearchContext() {
    const context = state.searchContext;
    if (!context) return;

    if (context.duration !== "ALL") {
      const durationLabel = `${context.nights} Nights`;
      ensureSelectOption(dom.duration, context.duration, durationLabel);
      ensureSelectOption(dom.mobileDuration, context.duration, durationLabel);
    }
    if (context.month !== "ALL") {
      ensureSelectOption(dom.month, context.month, MONTH_NAMES[context.month] || context.month);
    }
    state.desktopSector = context.sector || "ALL";
    syncSectorUi();
  }

  function clearSearchContext() {
    if (!state.searchContext) return false;
    state.searchContext = null;
    [dom.duration, dom.mobileDuration, dom.month].forEach((select) => {
      select?.querySelectorAll("[data-ul-search-option]").forEach((option) => option.remove());
    });
    if (window.history?.replaceState) {
      window.history.replaceState(null, "", window.location.pathname);
    }
    return true;
  }

  function bindEvents() {
    dom.query.addEventListener("input", renderDesktopList);
    dom.duration.addEventListener("change", renderDesktopList);
    dom.month.addEventListener("change", () => {
      renderDesktopList();
      renderMobileList();
    });
    dom.sort.addEventListener("change", renderDesktopList);
    dom.makkah.addEventListener("change", renderDesktopList);
    dom.madinah.addEventListener("change", renderDesktopList);
    dom.airlineInputs.forEach((input) => {
      input.addEventListener("change", renderDesktopList);
    });
    dom.price.addEventListener("input", () => {
      setPriceLabel();
      renderDesktopList();
    });

    dom.sectorButtons.forEach((button) => {
      button.addEventListener("click", () => {
        state.desktopSector = button.dataset.ulSector;
        syncSectorUi();
        renderDesktopList();
        renderMobileList();
      });
    });

    dom.clearButton.addEventListener("click", resetDesktopFilters);

    dom.mobileQuery.addEventListener("input", renderMobileList);
    dom.mobileDuration.addEventListener("change", renderMobileList);
    dom.mobileAirline.addEventListener("change", renderMobileList);
    dom.mobileFilterButton.addEventListener("click", toggleMobileFilters);

    document.addEventListener("click", (event) => {
      const clearButton = event.target.closest("[data-ul-empty-clear]");
      if (!clearButton) return;
      if (clearButton.dataset.ulEmptyClear === "desktop") resetDesktopFilters();
      else resetMobileFilters();
    });

    window.addEventListener("resize", updateCounts);
  }

  function init() {
    cacheDom();
    state.searchContext = parseSearchContext();
    applySearchContext();
    setPriceLabel();
    bindEvents();
    renderDesktopList();
    renderMobileList();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
