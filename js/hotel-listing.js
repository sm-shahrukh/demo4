(() => {
  "use strict";

  const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const MONTH_MAP = {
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

  const AMENITY_ICONS = {
    Parking: "local_parking",
    "Swimming Pool": "pool",
    Wifi: "wifi",
    Restaurant: "restaurant",
    Gym: "fitness_center",
  };

  const HOTELS = [
    {
      slug: "movenpick",
      shortName: "Mövenpick",
      name: "Mövenpick Hotel Karachi",
      stars: 5,
      address: "Box 3918 Club Road 0 Karachi, Pakistan",
      addressMobile: "Box 3918 Club Road 0 Karachi",
      amenities: ["Parking", "Swimming Pool", "Wifi", "Restaurant", "Gym"],
      boards: ["Room Only", "Breakfast", "Half Board"],
      score: "5.0",
      scoreLabel: "Excellent",
      reviews: 126,
      price: 59296,
      images: ["images/about-hotels.jpg", "images/dubai.jpg", "images/istanbul.jpg"],
    },
    {
      slug: "avari",
      shortName: "Avari Towers",
      name: "Avari Towers Karachi",
      stars: 5,
      address: "242 Fatima Jinnah Road 0 Karachi, Pakistan",
      addressMobile: "242 Fatima Jinnah Road 0 Karachi",
      amenities: ["Parking", "Swimming Pool", "Wifi", "Restaurant", "Gym"],
      boards: ["Room Only", "Breakfast", "Half Board", "Bed and Breakfast"],
      score: "5.0",
      scoreLabel: "Excellent",
      reviews: 126,
      price: 75893,
      images: ["images/city.jpg", "images/about-hotels.jpg", "images/mosque.jpg"],
    },
  ];

  function startOfDay(date) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
  }

  function addDays(date, days) {
    const next = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    next.setDate(next.getDate() + days);
    return next;
  }

  function diffDays(start, end) {
    return Math.max(1, Math.round((startOfDay(end) - startOfDay(start)) / 86400000));
  }

  function toISO(date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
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

  function parseDisplayDate(value) {
    const match = String(value || "")
      .trim()
      .match(/^(\d{1,2})\s+([A-Za-z]{3,9})\s+(\d{4})$/);
    if (!match) return null;
    const month = MONTH_MAP[match[2].slice(0, 3).toLowerCase()];
    if (month === undefined) return null;
    const day = Number(match[1]);
    const year = Number(match[3]);
    const date = new Date(year, month, day);
    if (date.getFullYear() !== year || date.getMonth() !== month || date.getDate() !== day) return null;
    return startOfDay(date);
  }

  function formatDisplay(date) {
    return `${String(date.getDate()).padStart(2, "0")} ${MONTHS_SHORT[date.getMonth()]} ${date.getFullYear()}`;
  }

  function formatUpperRange(start, end) {
    if (start.getFullYear() === end.getFullYear()) {
      return `${String(start.getDate()).padStart(2, "0")} ${MONTHS_SHORT[start.getMonth()].toUpperCase()} – ${String(
        end.getDate(),
      ).padStart(2, "0")} ${MONTHS_SHORT[end.getMonth()].toUpperCase()} ${end.getFullYear()}`;
    }
    return `${formatDisplay(start).toUpperCase()} – ${formatDisplay(end).toUpperCase()}`;
  }

  function formatMobileEyebrow(start, end, nights) {
    let datePart;
    if (start.getFullYear() === end.getFullYear() && start.getMonth() === end.getMonth()) {
      datePart = `${start.getDate()}–${end.getDate()} ${MONTHS_SHORT[end.getMonth()].toUpperCase()} ${end.getFullYear()}`;
    } else if (start.getFullYear() === end.getFullYear()) {
      datePart = `${start.getDate()} ${MONTHS_SHORT[start.getMonth()].toUpperCase()} – ${end.getDate()} ${MONTHS_SHORT[
        end.getMonth()
      ].toUpperCase()} ${end.getFullYear()}`;
    } else {
      datePart = `${formatDisplay(start).toUpperCase()} – ${formatDisplay(end).toUpperCase()}`;
    }
    return `${datePart} · ${nights} NIGHT${nights === 1 ? "" : "S"}`;
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function parseStayContext() {
    const params = new URLSearchParams(window.location.search);
    const defaultCheckin = startOfDay(new Date(2026, 11, 15));
    const defaultCheckout = addDays(defaultCheckin, 1);
    const checkin = fromISO(params.get("checkin")) || defaultCheckin;
    let checkout = fromISO(params.get("checkout")) || defaultCheckout;
    let nights = Number(params.get("nights"));
    if (checkout <= checkin) checkout = addDays(checkin, Number.isFinite(nights) && nights > 0 ? nights : 1);
    if (!Number.isFinite(nights) || nights < 1) nights = diffDays(checkin, checkout);

    let rooms = Math.max(1, Number(params.get("rooms")) || 1);
    let adults = Math.max(1, Number(params.get("adults")) || rooms);
    let children = Math.max(0, Number(params.get("children")) || 0);
    let roomConfig = params.get("roomConfig") || "";

    if (roomConfig) {
      try {
        const parsed = JSON.parse(roomConfig);
        if (Array.isArray(parsed) && parsed.length) {
          rooms = parsed.length;
          adults = parsed.reduce((sum, room) => sum + (Number(room.adults) || 1), 0);
          children = parsed.reduce((sum, room) => sum + (Number(room.children) || 0), 0);
        }
      } catch {
        roomConfig = "";
      }
    }

    const destination = (params.get("destination") || "Karachi, Pakistan").trim() || "Karachi, Pakistan";
    return {
      destination,
      checkin,
      checkout,
      nights,
      rooms,
      adults,
      children,
      stayType: params.get("stayType") || "all",
      freeCancellation: params.get("freeCancellation") !== "0",
      roomConfig,
      searchCheckinText: formatDisplay(checkin),
      searchCheckoutText: formatDisplay(checkout),
    };
  }

  const state = {
    filters: {
      name: "",
      maxPrice: 80000,
      star: "all",
      board: "all",
      sort: "price-asc",
    },
    context: parseStayContext(),
    galleryStep: 0,
  };

  const dom = {};

  function cacheDom() {
    dom.grid = document.getElementById("hotelResultsGrid");
    dom.mapPanel = document.getElementById("listingMapPanel");
    dom.mobileFilters = document.getElementById("mobileListingFilters");
    dom.searchBar = document.getElementById("listingSearchBar");
    dom.heroEyebrow = document.querySelector("[data-listing-hero-eyebrow]");
    dom.mobileEyebrow = document.querySelector("[data-listing-mobile-eyebrow]");
    dom.mobileTitle = document.querySelector("[data-listing-mobile-title]");
    dom.dateRange = document.querySelector("[data-listing-date-range]");
    dom.staySummary = document.querySelector("[data-listing-stay-summary]");
    dom.backLabel = document.querySelector("[data-listing-back-label]");
    dom.mapTitle = document.querySelector("[data-listing-map-title]");
    dom.resultsCount = document.querySelector("[data-listing-results-count]");
    dom.pagination = document.querySelector("[data-listing-pagination]");
    dom.mapSummary = document.querySelector("[data-listing-map-summary]");
  }

  function getGuestCount() {
    return state.context.adults + state.context.children;
  }

  function getOccupancySummary() {
    const rooms = state.context.rooms;
    const guests = getGuestCount();
    return `${rooms} Room${rooms === 1 ? "" : "s"}, ${guests} Guest${guests === 1 ? "" : "s"}`;
  }

  function parseOccupancy(value) {
    const text = String(value || "");
    const roomMatch = text.match(/(\d+)\s*Rooms?/i);
    const guestMatch = text.match(/(\d+)\s*Guests?/i);
    if (!roomMatch && !guestMatch) return null;
    const rooms = roomMatch ? Math.max(1, Number(roomMatch[1])) : state.context.rooms;
    const guests = guestMatch ? Math.max(1, Number(guestMatch[1])) : getGuestCount();
    const children = Math.min(state.context.children, Math.max(0, guests - rooms));
    const adults = Math.max(rooms, guests - children);
    return { rooms, adults, children };
  }

  function renderContext() {
    const context = state.context;
    const city = context.destination.split(",")[0].trim() || context.destination;
    const occupancy = getOccupancySummary();
    const nightsLabel = `${context.nights} Night${context.nights === 1 ? "" : "s"}`;

    if (dom.heroEyebrow) dom.heroEyebrow.textContent = `CURATED STAYS · ${context.destination.toUpperCase()}`;
    if (dom.mobileEyebrow) {
      dom.mobileEyebrow.textContent = formatMobileEyebrow(context.checkin, context.checkout, context.nights);
    }
    if (dom.dateRange) dom.dateRange.textContent = formatUpperRange(context.checkin, context.checkout);
    if (dom.staySummary) dom.staySummary.textContent = `${nightsLabel} · ${occupancy}`;
    if (dom.backLabel) dom.backLabel.textContent = `${city} Stays`;
    if (dom.mapTitle) dom.mapTitle.textContent = `${city.toUpperCase()} LIVE STAY MAP`;

    if (dom.searchBar) {
      const fields = {
        destination: context.destination,
        checkin: context.searchCheckinText,
        checkout: context.searchCheckoutText,
        occupancy,
      };
      Object.entries(fields).forEach(([key, value]) => {
        const input = dom.searchBar.querySelector(`[data-listing-search="${key}"]`);
        if (input) input.value = value;
      });
    }
  }

  function syncFilterControls() {
    document.querySelectorAll('[data-listing-filter="name"]').forEach((input) => {
      if (input.value !== state.filters.name) input.value = state.filters.name;
    });
    document.querySelectorAll('[data-listing-filter="price"]').forEach((input) => {
      input.value = String(state.filters.maxPrice);
    });
    document.querySelectorAll('[data-listing-filter="star"]').forEach((select) => {
      select.value = state.filters.star;
    });
    document.querySelectorAll('[data-listing-filter="board"]').forEach((select) => {
      select.value = state.filters.board;
    });
    document.querySelectorAll("[data-listing-sort]").forEach((select) => {
      select.value = state.filters.sort;
    });
    document.querySelectorAll("[data-listing-price-value]").forEach((label) => {
      label.textContent = `PKR ${state.filters.maxPrice.toLocaleString("en-US")}`;
    });
  }

  function getFilteredHotels() {
    const query = state.filters.name.trim().toLowerCase();
    const maxPrice = state.filters.maxPrice;
    const star = state.filters.star;
    const board = state.filters.board;

    return HOTELS.filter((hotel) => {
      if (query && !hotel.name.toLowerCase().includes(query)) return false;
      if (hotel.price > maxPrice) return false;
      if (star !== "all" && hotel.stars < Number(star)) return false;
      if (board !== "all" && !hotel.boards.includes(board)) return false;
      return true;
    }).sort((a, b) => (state.filters.sort === "price-desc" ? b.price - a.price : a.price - b.price));
  }

  function buildForwardUrl(page, hotel) {
    const context = state.context;
    const params = new URLSearchParams();
    params.set("hotel", hotel.slug);
    params.set("destination", context.destination);
    params.set("checkin", toISO(context.checkin));
    params.set("checkout", toISO(context.checkout));
    params.set("nights", String(context.nights));
    params.set("rooms", String(context.rooms));
    params.set("adults", String(context.adults));
    params.set("children", String(context.children));
    params.set("stayType", context.stayType);
    params.set("freeCancellation", context.freeCancellation ? "1" : "0");
    if (context.roomConfig) params.set("roomConfig", context.roomConfig);
    return `${page}?${params.toString()}`;
  }

  function amenityMarkup(amenities) {
    return amenities
      .map(
        (amenity) =>
          `<span class="td-list-amenity"><span class="material-symbols-outlined" aria-hidden="true">${
            AMENITY_ICONS[amenity] || "check_circle"
          }</span>${escapeHtml(amenity)}</span>`,
      )
      .join("");
  }

  function hotelCardMarkup(hotel, index) {
    const detailsUrl = buildForwardUrl("hotel-details.html", hotel);
    const optionsUrl = buildForwardUrl("hotel-options.html", hotel);
    return `
      <div class="col-12 col-xl-6">
        <article class="td-list-hotel-card td-list-anim-stage" data-hotel-id="${escapeHtml(hotel.slug)}" style="animation-delay:${index * 80}ms">
          <div>
            <div class="td-list-hotel-card__media">
              <img
                class="td-list-hotel-card__img"
                data-gallery-id="${escapeHtml(hotel.slug)}"
                src="${escapeHtml(hotel.images[0])}"
                alt="${escapeHtml(hotel.name)}"
              />
              <span class="td-list-hotel-card__sheen" aria-hidden="true"></span>
              <span class="td-list-hotel-card__overlay" aria-hidden="true"></span>
              <div class="td-list-hotel-card__badges">
                <span class="td-list-hotel-card__stars">
                  <span class="material-symbols-outlined" aria-hidden="true">star</span>
                  <span class="td-list-desktop">${hotel.stars}-STAR LUXURY</span>
                  <span class="td-list-mobile">${hotel.stars}-STAR</span>
                </span>
                <span class="td-list-hotel-card__score">
                  <span class="td-list-desktop">★ ${hotel.score} · ${hotel.scoreLabel} (${hotel.reviews})</span>
                  <span class="td-list-mobile">${hotel.score} ${hotel.scoreLabel}</span>
                </span>
              </div>
              <div class="td-list-hotel-card__heading">
                <h2>${escapeHtml(hotel.name)}</h2>
                <p class="td-list-hotel-card__address">
                  <span class="material-symbols-outlined" aria-hidden="true">location_on</span>
                  <span class="td-list-desktop">${escapeHtml(hotel.address)}</span>
                  <span class="td-list-mobile">${escapeHtml(hotel.addressMobile)}</span>
                </p>
              </div>
            </div>
            <div class="td-list-hotel-card__amenities td-list-desktop">
              ${amenityMarkup(hotel.amenities)}
            </div>
          </div>

          <div class="td-list-hotel-card__footer">
            <div class="td-list-hotel-card__price">
              <span>
                <span class="td-list-desktop">Starting from · Non-Refundable</span>
                <span class="td-list-mobile">Starting from</span>
              </span>
              <strong>PKR ${hotel.price.toLocaleString("en-US")}</strong>
            </div>
            <div class="td-list-hotel-card__actions">
              <a class="td-list-card-details" href="${detailsUrl}">
                <span class="material-symbols-outlined" aria-hidden="true">visibility</span>
                <span>Details</span>
              </a>
              <a class="td-list-card-options" href="${optionsUrl}">
                <span class="td-list-desktop">View Options</span>
                <span class="td-list-mobile">Options</span>
                <span class="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
              </a>
            </div>
          </div>
        </article>
      </div>
    `;
  }

  function renderHotels() {
    const hotels = getFilteredHotels();
    const count = hotels.length;

    if (dom.resultsCount) {
      dom.resultsCount.textContent = `${count} Hotel${count === 1 ? "" : "s"}`;
    }
    if (dom.mobileTitle) {
      dom.mobileTitle.textContent = `${count} Available Hotel${count === 1 ? "" : "s"}`;
    }
    if (dom.pagination) {
      dom.pagination.textContent = count ? `1 - ${count} of ${count} items` : "0 items";
    }
    if (dom.mapSummary) {
      dom.mapSummary.textContent = count
        ? hotels.map((hotel) => `${hotel.shortName} (PKR ${hotel.price.toLocaleString("en-US")})`).join(" · ")
        : "No hotels match your current filters";
    }

    dom.grid.innerHTML = count
      ? hotels.map(hotelCardMarkup).join("")
      : `
        <div class="col-12">
          <div class="td-list-empty">
            <span class="material-symbols-outlined" aria-hidden="true">search_off</span>
            <h3>No hotels match your filters</h3>
            <p>Try increasing your maximum price or clearing the name and board filters.</p>
          </div>
        </div>
      `;
  }

  function applyFilters() {
    syncFilterControls();
    renderHotels();
  }

  function toggleMap() {
    const willOpen = dom.mapPanel.hidden;
    dom.mapPanel.hidden = !willOpen;
    document.querySelectorAll("[data-listing-map-toggle]").forEach((button) => {
      button.setAttribute("aria-expanded", willOpen ? "true" : "false");
    });
    document.querySelectorAll("[data-map-label-desktop]").forEach((label) => {
      label.textContent = willOpen ? "Hide Map" : "View Map";
    });
    document.querySelectorAll("[data-map-label-mobile]").forEach((label) => {
      label.textContent = willOpen ? "Hide Map" : "Map";
    });
  }

  function toggleMobileFilters() {
    const willOpen = dom.mobileFilters.hidden;
    dom.mobileFilters.hidden = !willOpen;
    document.querySelectorAll("[data-mobile-filters-toggle]").forEach((button) => {
      button.setAttribute("aria-expanded", willOpen ? "true" : "false");
    });
  }

  function updateContextFromSearchBar(event) {
    event.preventDefault();
    const getValue = (key) => dom.searchBar.querySelector(`[data-listing-search="${key}"]`)?.value.trim() || "";
    const destination = getValue("destination") || state.context.destination;
    const checkinText = getValue("checkin");
    const checkoutText = getValue("checkout");
    const occupancyText = getValue("occupancy");
    const parsedCheckin = parseDisplayDate(checkinText);
    const parsedCheckout = parseDisplayDate(checkoutText);

    state.context.destination = destination;
    if (parsedCheckin && parsedCheckout && parsedCheckout > parsedCheckin) {
      state.context.checkin = parsedCheckin;
      state.context.checkout = parsedCheckout;
      state.context.nights = diffDays(parsedCheckin, parsedCheckout);
      state.context.searchCheckinText = formatDisplay(parsedCheckin);
      state.context.searchCheckoutText = formatDisplay(parsedCheckout);
    } else {
      if (checkinText) state.context.searchCheckinText = checkinText;
      if (checkoutText) state.context.searchCheckoutText = checkoutText;
    }

    const occupancy = parseOccupancy(occupancyText);
    if (occupancy) {
      state.context.rooms = occupancy.rooms;
      state.context.adults = occupancy.adults;
      state.context.children = occupancy.children;
    }

    renderContext();
    renderHotels();
  }

  function bindEvents() {
    dom.searchBar?.addEventListener("submit", updateContextFromSearchBar);

    document.querySelectorAll('[data-listing-filter="name"]').forEach((input) => {
      input.addEventListener("input", () => {
        state.filters.name = input.value;
        applyFilters();
      });
    });

    document.querySelectorAll('[data-listing-filter="price"]').forEach((input) => {
      input.addEventListener("input", () => {
        state.filters.maxPrice = Number(input.value) || 80000;
        applyFilters();
      });
    });

    document.querySelectorAll('[data-listing-filter="star"]').forEach((select) => {
      select.addEventListener("change", () => {
        state.filters.star = select.value;
        applyFilters();
      });
    });

    document.querySelectorAll('[data-listing-filter="board"]').forEach((select) => {
      select.addEventListener("change", () => {
        state.filters.board = select.value;
        applyFilters();
      });
    });

    document.querySelectorAll("[data-listing-sort]").forEach((select) => {
      select.addEventListener("change", () => {
        state.filters.sort = select.value;
        applyFilters();
      });
    });

    document.querySelectorAll("[data-listing-map-toggle]").forEach((button) => {
      button.addEventListener("click", toggleMap);
    });

    document.querySelectorAll("[data-mobile-filters-toggle]").forEach((button) => {
      button.addEventListener("click", toggleMobileFilters);
    });
  }

  function startGalleryCycle() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    window.setInterval(() => {
      state.galleryStep += 1;
      const step = state.galleryStep;

      document.querySelectorAll(".td-list-hotel-card__img").forEach((image) => {
        const hotel = HOTELS.find((item) => item.slug === image.dataset.galleryId);
        if (!hotel) return;
        const nextSource = hotel.images[step % hotel.images.length];
        image.style.opacity = "0.35";
        window.setTimeout(() => {
          image.src = nextSource;
          image.style.opacity = "1";
        }, 180);
      });
    }, 3500);
  }

  function init() {
    cacheDom();
    renderContext();
    syncFilterControls();
    renderHotels();
    bindEvents();
    startGalleryCycle();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
