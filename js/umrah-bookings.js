(() => {
  "use strict";

  const BOOKINGS = [
    {
      id: "#140",
      bookingNumber: "140",
      airline: "FlyJinnah",
      pnr: "48QWMR",
      status: "CONFIRMED",
      created: "2026-12-14 15:28:55",
      sector: "LHE-JED-LHE",
      route: "LHE → JED → LHE",
      dates: "19 Dec – 08 Jan",
      daysLabel: "21 Days",
      days: 21,
      nights: 20,
      room: "triple",
      roomType: "Triple",
      meal: "Meal Not Included",
      baggage: "OB 20 / IB 30 IN 02 PCS + 10 KG HAND CARRY",
      outbound: ["LHE → JED", "9P586", "19-Dec · 17:30 – 21:45"],
      inbound: ["JED → LHE", "9P587", "08-Jan · 22:45 – 05:35"],
      makkah: "SAFWA AL MIAD / SIMILAR",
      madinah: "RABWA TUL SAFWA",
      pax: ["3 Adults", "0 Child", "0 Infant", "3 Seats"],
      adults: 3,
      children: 0,
      infants: 0,
      prices: [
        ["Adult Price", "PKR 255,500"],
        ["Child Price", "PKR 210,000"],
        ["Infant Price", "PKR 70,000"],
      ],
      adultPrice: 255500,
      childPrice: 210000,
      infantPrice: 70000,
      total: "PKR 751,500",
      totalValue: 751500,
      cta: "Add Passengers Detail",
      packageCode: "UG-100774",
    },
    {
      id: "#17",
      bookingNumber: "17",
      airline: "PIA",
      pnr: "BF73ND",
      status: "RELEASED",
      created: "2026-07-07 11:14:24",
      sector: "ISB-MED-ISB",
      route: "ISB → MED → ISB",
      dates: "19 Jul – 02 Aug",
      daysLabel: "15 Days",
      days: 15,
      nights: 14,
      room: "sharing",
      roomType: "Sharing",
      meal: "Meal Included",
      baggage: "OB 30 / IB 30 + 07 KG HAND CARRY",
      outbound: ["ISB → MED", "PK713", "19-Jul · 02:20 – 05:20"],
      inbound: ["JED → ISB", "PK742", "02-Aug · 02:30 – 10:00"],
      makkah: "RUKAN AL ZAWIA / SIMILAR",
      madinah: "DIYAR SAFA / SIMILAR",
      pax: ["1 Adult", "0 Child", "0 Infant", "0 Seats"],
      adults: 1,
      children: 0,
      infants: 0,
      prices: [
        ["Adult Price", "PKR 282,000"],
        ["Child Price", "PKR 282,000"],
        ["Infant Price", "PKR 80,500"],
      ],
      adultPrice: 282000,
      childPrice: 282000,
      infantPrice: 80500,
      total: "PKR 272,000",
      totalValue: 272000,
      cta: "View Details",
      packageCode: "UG-100742",
    },
  ];

  const requestedFilter = (new URLSearchParams(window.location.search).get("filter") || "ALL")
    .trim()
    .toUpperCase();
  const initialFilter = ["ALL", "CONFIRMED", "RELEASED"].includes(requestedFilter)
    ? requestedFilter
    : "ALL";

  const state = {
    filter: initialFilter,
  };

  const dom = {};

  function cacheDom() {
    dom.tabs = [...document.querySelectorAll("[data-bud-filter]")];
    dom.desktopList = document.querySelector("[data-bud-desktop-list]");
    dom.mobileList = document.querySelector("[data-bud-mobile-list]");
    dom.status = document.querySelector("[data-bud-status]");
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function buildDetailsUrl(booking) {
    const params = new URLSearchParams({
      package: booking.packageCode,
      bookingId: booking.bookingNumber,
      pnr: booking.pnr,
      airline: booking.airline,
      route: booking.route,
      dates: booking.dates,
      days: String(booking.days),
      nights: String(booking.nights),
      makkah: booking.makkah,
      madinah: booking.madinah,
      transport: "SHARING",
      roomType: booking.roomType,
      adultPrice: String(booking.adultPrice),
      price: String(booking.adultPrice),
      childPrice: String(booking.childPrice),
      infantPrice: String(booking.infantPrice),
      adults: String(booking.adults),
      children: String(booking.children),
      infants: String(booking.infants),
      total: String(booking.totalValue),
      status: booking.status === "CONFIRMED" ? "paid" : "released",
      createdAt: booking.created,
    });
    return `umrah-booking-details.html?${params.toString()}`;
  }

  function getFilteredBookings() {
    return BOOKINGS.filter(
      (booking) => state.filter === "ALL" || booking.status === state.filter,
    );
  }

  function getMobilePax(booking) {
    const parts = [booking.pax[0]];
    if (booking.children > 0) parts.push(booking.pax[1]);
    if (booking.infants > 0) parts.push(booking.pax[2]);
    parts.push(booking.pax[3]);
    return parts.join(" · ");
  }

  function desktopFlightSvg(id, stroke, movingDot, duration) {
    return `
      <svg class="bud-flight-mini" viewBox="0 0 64 14" fill="none" aria-hidden="true">
        <path
          id="${id}"
          d="M3 7 L61 7"
          stroke="${stroke}"
          stroke-width="1.2"
          stroke-dasharray="3 3"
          class="bud-anim-arc"
        ></path>
        <g>
          <path d="M6 0 L2 -1 L-1 -4.5 L-2.2 -4.5 L-.7 -.8 L-3.5 -.6 L-5 -2 L-6 -2 L-5 0 L-6 2 L-5 2 L-3.5 .6 L-.7 .8 L-2.2 4.5 L-1 4.5 L2 1 Z" fill="${movingDot}"></path>
          <animateMotion dur="${duration}" repeatCount="indefinite" rotate="auto">
            <mpath href="#${id}"></mpath>
          </animateMotion>
        </g>
      </svg>
    `;
  }

  function mobileFlightSvg(id) {
    return `
      <svg class="bud-mobile-flight" viewBox="0 0 56 14" fill="none" aria-hidden="true">
        <path
          id="${id}"
          d="M3 7 L53 7"
          stroke="#1D4ED8"
          stroke-width="1.2"
          stroke-dasharray="3 3"
        ></path>
        <g>
          <path d="M6 0 L2 -1 L-1 -4.5 L-2.2 -4.5 L-.7 -.8 L-3.5 -.6 L-5 -2 L-6 -2 L-5 0 L-6 2 L-5 2 L-3.5 .6 L-.7 .8 L-2.2 4.5 L-1 4.5 L2 1 Z" fill="#F5B700"></path>
          <animateMotion dur="3.5s" repeatCount="indefinite" rotate="auto">
            <mpath href="#${id}"></mpath>
          </animateMotion>
        </g>
      </svg>
    `;
  }

  function desktopBookingMarkup(booking, index) {
    const statusClass = booking.status === "CONFIRMED" ? "is-confirmed" : "is-released";
    const detailsUrl = buildDetailsUrl(booking);
    const slug = booking.bookingNumber;
    const pax = booking.pax
      .map(
        (item, paxIndex) =>
          `<span class="bud-pax-pill${paxIndex === 3 ? " is-seats" : ""}">${escapeHtml(item)}</span>`,
      )
      .join("");
    const prices = booking.prices
      .map(
        ([label, value]) =>
          `<div class="bud-price-row"><span>${escapeHtml(label)}</span><strong>${escapeHtml(value)}</strong></div>`,
      )
      .join("");

    return `
      <article class="bud-card bud-enter" style="animation-delay:${index * 70}ms">
        <div class="bud-card__head">
          <div class="bud-card__meta">
            <span class="bud-booking-pill">Booking ${escapeHtml(booking.id)}</span>
            <span class="bud-airline-pill">${escapeHtml(booking.airline)}</span>
            <span class="bud-pnr-pill">PNR : ${escapeHtml(booking.pnr)}</span>
            <span class="bud-status-pill ${statusClass}">
              <i class="bud-dot" aria-hidden="true"></i>
              ${escapeHtml(booking.status)}
            </span>
            <span class="bud-created">Created ${escapeHtml(booking.created)}</span>
          </div>
          <a class="bud-card__cta ${statusClass}" href="${detailsUrl}">
            <span>${escapeHtml(booking.cta)}</span>
            <span class="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
          </a>
        </div>

        <div class="bud-card__body">
          <div class="bud-card__left">
            <div class="bud-tag-row">
              <span class="bud-sector">${escapeHtml(booking.sector)}</span>
              <span class="bud-pill bud-pill--days">${escapeHtml(booking.daysLabel)}</span>
              <span class="bud-pill bud-pill--room">${escapeHtml(booking.room)}</span>
              <span class="bud-pill bud-pill--meal">${escapeHtml(booking.meal)}</span>
            </div>
            <p class="bud-baggage">${escapeHtml(booking.baggage)}</p>
            <div class="bud-flight-box">
              <div class="bud-flight-row">
                <span class="bud-flight-route">${escapeHtml(booking.outbound[0])}</span>
                ${desktopFlightSvg(`bud-d-ob-${slug}`, "#1D4ED8", "#1D4ED8", "3.5s")}
                <span class="bud-flight-no">${escapeHtml(booking.outbound[1])}</span>
                <span class="bud-flight-time">${escapeHtml(booking.outbound[2])}</span>
              </div>
              <div class="bud-flight-row bud-flight-row--inbound">
                <span class="bud-flight-route">${escapeHtml(booking.inbound[0])}</span>
                ${desktopFlightSvg(`bud-d-ib-${slug}`, "#0A2147", "#0A2147", "4s")}
                <span class="bud-flight-no">${escapeHtml(booking.inbound[1])}</span>
                <span class="bud-flight-time">${escapeHtml(booking.inbound[2])}</span>
              </div>
            </div>
          </div>

          <div class="bud-card__middle">
            <div class="bud-hotel-row">
              <span class="material-symbols-outlined" aria-hidden="true">mosque</span>
              <span class="bud-hotel-row__label">Makkah:</span>
              <span class="bud-hotel-row__value">${escapeHtml(booking.makkah)}</span>
            </div>
            <div class="bud-hotel-row">
              <span class="material-symbols-outlined" aria-hidden="true">nights_stay</span>
              <span class="bud-hotel-row__label">Madinah:</span>
              <span class="bud-hotel-row__value">${escapeHtml(booking.madinah)}</span>
            </div>
            <div class="bud-pax-pills">${pax}</div>
          </div>

          <div class="bud-price-box">
            ${prices}
            <div class="bud-price-total">
              <span>Total</span>
              <strong>${escapeHtml(booking.total)}</strong>
            </div>
          </div>
        </div>
      </article>
    `;
  }

  function mobileBookingMarkup(booking, index) {
    const statusClass = booking.status === "CONFIRMED" ? "is-confirmed" : "is-released";
    const detailsUrl = buildDetailsUrl(booking);
    const meta = `${booking.daysLabel} · ${booking.room} · ${getMobilePax(booking)}`;

    return `
      <article class="bud-mobile-card bud-enter" style="animation-delay:${index * 60}ms">
        <div class="bud-mobile-card__head">
          <span class="bud-mobile-booking">
            Booking ${escapeHtml(booking.id)} · ${escapeHtml(booking.pnr)}
          </span>
          <span class="bud-status-pill ${statusClass}">
            <i class="bud-dot" aria-hidden="true"></i>
            ${escapeHtml(booking.status)}
          </span>
        </div>
        <div class="bud-mobile-card__body">
          <div class="bud-mobile-card__top">
            <div>
              <h2>${escapeHtml(booking.airline)} · ${escapeHtml(booking.sector)}</h2>
              <p>${escapeHtml(meta)}</p>
            </div>
            ${mobileFlightSvg(`bud-m-${booking.bookingNumber}`)}
          </div>
          <div class="bud-mobile-hotels">
            <p><strong>Makkah:</strong> ${escapeHtml(booking.makkah)}</p>
            <p><strong>Madinah:</strong> ${escapeHtml(booking.madinah)}</p>
          </div>
          <div class="bud-mobile-footer">
            <span class="bud-mobile-total">${escapeHtml(booking.total)}</span>
            <a class="bud-mobile-cta" href="${detailsUrl}">
              <span>${escapeHtml(booking.cta)}</span>
              <span class="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
            </a>
          </div>
        </div>
      </article>
    `;
  }

  function emptyMarkup() {
    return `
      <div class="bud-empty">
        <span class="material-symbols-outlined" aria-hidden="true">search_off</span>
        <h2>No Umrah bookings found</h2>
        <p>There are no reservations with this status.</p>
      </div>
    `;
  }

  function updateCounts() {
    const counts = {
      all: BOOKINGS.length,
      confirmed: BOOKINGS.filter((booking) => booking.status === "CONFIRMED").length,
      released: BOOKINGS.filter((booking) => booking.status === "RELEASED").length,
    };
    Object.entries(counts).forEach(([key, count]) => {
      document.querySelectorAll(`[data-bud-count="${key}"]`).forEach((element) => {
        element.textContent = String(count);
      });
    });
  }

  function syncTabs() {
    dom.tabs.forEach((tab) => {
      const active = tab.dataset.budFilter === state.filter;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function renderBookings() {
    const bookings = getFilteredBookings();
    const desktopMarkup = bookings.length
      ? bookings.map(desktopBookingMarkup).join("")
      : emptyMarkup();
    const mobileMarkup = bookings.length
      ? bookings.map(mobileBookingMarkup).join("")
      : emptyMarkup();

    dom.desktopList.innerHTML = desktopMarkup;
    dom.mobileList.innerHTML = mobileMarkup;
    dom.status.textContent = `${bookings.length} Umrah booking${bookings.length === 1 ? "" : "s"} shown.`;
  }

  function applyFilter(filter) {
    state.filter = ["ALL", "CONFIRMED", "RELEASED"].includes(filter) ? filter : "ALL";
    syncTabs();
    renderBookings();
  }

  function bindEvents() {
    dom.tabs.forEach((tab) => {
      tab.addEventListener("click", () => applyFilter(tab.dataset.budFilter));
    });
  }

  function init() {
    cacheDom();
    updateCounts();
    bindEvents();
    applyFilter(state.filter);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
