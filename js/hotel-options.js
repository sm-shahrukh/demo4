(() => {
  "use strict";

  const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  const ROOM_ICONS = {
    "Room Only": "bed",
    Breakfast: "bakery_dining",
    "Half Board": "restaurant",
  };

  const BASE_ROOMS = [
    {
      slug: "deluxe-king-room-only",
      name: "Deluxe King",
      board: "Room Only",
      persons: "1 Adult",
      price: 59296,
      mobileHidden: false,
    },
    {
      slug: "deluxe-king-half-board",
      name: "Deluxe King",
      board: "Half Board",
      persons: "1 Adult",
      price: 59296,
      mobileHidden: false,
    },
    {
      slug: "deluxe-twin-room-only",
      name: "Deluxe Twin",
      board: "Room Only",
      persons: "1 Adult",
      price: 59296,
      mobileHidden: true,
    },
    {
      slug: "deluxe-twin-breakfast",
      name: "Deluxe Twin",
      board: "Breakfast",
      persons: "1 Adult",
      price: 62588,
      mobileHidden: false,
    },
    {
      slug: "deluxe-room-king-half-board",
      name: "Deluxe Room, 1 King Bed",
      board: "Half Board",
      persons: "2 Adults",
      price: 69575,
      mobileHidden: true,
    },
    {
      slug: "executive-king-room-only",
      name: "Executive King",
      board: "Room Only",
      persons: "2 Adults",
      price: 70825,
      mobileHidden: false,
    },
    {
      slug: "executive-twin-breakfast",
      name: "Executive Twin",
      board: "Breakfast",
      persons: "2 Adults",
      price: 74120,
      mobileHidden: true,
    },
    {
      slug: "premier-king-room-only",
      name: "Premier King",
      board: "Room Only",
      persons: "2 Adults",
      price: 84002,
      mobileHidden: false,
    },
    {
      slug: "premier-room-sofa-half-board",
      name: "Premier Room, 1 King Bed with Sofa bed",
      board: "Half Board",
      persons: "3 Adults",
      price: 98564,
      mobileHidden: true,
    },
    {
      slug: "family-connecting-half-board",
      name: "Family Room, Connecting Rooms",
      board: "Half Board",
      persons: "4 Adults",
      price: 98564,
      mobileHidden: false,
    },
  ];

  const HOTELS = {
    movenpick: {
      slug: "movenpick",
      name: "Mövenpick Hotel Karachi",
      stars: 5,
      address: "Box 3918 Club Road 0 Karachi, Pakistan",
      addressMobile: "Box 3918 Club Road 0 Karachi",
      description:
        "Pamper yourself with a visit to the spa, outdoor pool, spa tub, tennis court, complimentary wifi, concierge services, and dining at The Pakistani across 407 air-conditioned rooms.",
      startingPrice: 59296,
      images: [
        "images/about-hotels.jpg",
        "images/dubai.jpg",
        "images/istanbul.jpg",
        "images/mosque.jpg",
      ],
    },
    avari: {
      slug: "avari",
      name: "Avari Towers Karachi",
      stars: 5,
      address: "242 Fatima Jinnah Road 0 Karachi, Pakistan",
      addressMobile: "242 Fatima Jinnah Road 0 Karachi",
      description:
        "Stay in the heart of Karachi with city views, multiple dining options, a rooftop pool, fitness centre, complimentary wifi and 24-hour concierge service across 192 rooms.",
      startingPrice: 75893,
      images: [
        "images/city.jpg",
        "images/about-hotels.jpg",
        "images/dubai.jpg",
        "images/istanbul.jpg",
      ],
    },
  };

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

  function formatUpperRange(start, end) {
    if (start.getFullYear() === end.getFullYear()) {
      return `${String(start.getDate()).padStart(2, "0")} ${MONTHS_SHORT[start.getMonth()].toUpperCase()} – ${String(
        end.getDate(),
      ).padStart(2, "0")} ${MONTHS_SHORT[end.getMonth()].toUpperCase()} ${end.getFullYear()}`;
    }
    return `${String(start.getDate()).padStart(2, "0")} ${MONTHS_SHORT[start.getMonth()].toUpperCase()} ${start.getFullYear()} – ${String(
      end.getDate(),
    ).padStart(2, "0")} ${MONTHS_SHORT[end.getMonth()].toUpperCase()} ${end.getFullYear()}`;
  }

  function formatMoney(value) {
    return `PKR ${Number(value).toLocaleString("en-US")}`;
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function parseContext() {
    const params = new URLSearchParams(window.location.search);
    const requestedHotel = params.get("hotel");
    const hotelSlug = requestedHotel && HOTELS[requestedHotel] ? requestedHotel : "movenpick";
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
    const roomConfigRaw = params.get("roomConfig") || "";

    if (roomConfigRaw) {
      try {
        const parsed = JSON.parse(roomConfigRaw);
        if (Array.isArray(parsed) && parsed.length) {
          rooms = parsed.length;
          adults = parsed.reduce((sum, room) => sum + (Number(room.adults) || 1), 0);
          children = parsed.reduce((sum, room) => sum + (Number(room.children) || 0), 0);
        }
      } catch {
        // Keep the basic room and guest totals when roomConfig is malformed.
      }
    }

    return {
      hotelSlug,
      destination: (params.get("destination") || "Karachi, Pakistan").trim() || "Karachi, Pakistan",
      checkin,
      checkout,
      nights,
      rooms,
      adults,
      children,
      stayType: params.get("stayType") || "all",
      freeCancellation: params.get("freeCancellation") !== "0",
      nationality: params.get("nationality") || "Pakistan",
      roomConfigRaw,
    };
  }

  const state = {
    board: "ALL",
    context: parseContext(),
    hotel: null,
    rooms: [],
    heroGalleryStep: 0,
    lastModalTrigger: null,
  };

  const dom = {};

  function cacheDom() {
    dom.grid = document.getElementById("optionsRoomGrid");
    dom.heroImage = document.querySelector("[data-options-hero-image]");
    dom.heroName = document.querySelector("[data-options-hotel-name]");
    dom.heroStars = document.querySelector("[data-options-hotel-stars]");
    dom.heroAddress = document.querySelector("[data-options-hotel-address]");
    dom.heroAddressMobile = document.querySelector("[data-options-hotel-address-mobile]");
    dom.heroDescription = document.querySelector("[data-options-hotel-description]");
    dom.heroPrice = document.querySelector("[data-options-price]");
    dom.heroMobilePrice = document.querySelector("[data-options-mobile-price]");
    dom.detailsLink = document.querySelector("[data-options-details-link]");
    dom.dateSummary = document.querySelector("[data-options-date-summary]");
    dom.optionsCount = document.querySelector("[data-options-count]");
    dom.modal = document.getElementById("cancellationModal");
    dom.modalRoom = dom.modal.querySelector("[data-cxl-room]");
    dom.modalCloseIcon = dom.modal.querySelector(".td-opt-modal__icon-close");
  }

  function buildContextParams() {
    const context = state.context;
    const params = new URLSearchParams();
    params.set("destination", context.destination);
    params.set("checkin", toISO(context.checkin));
    params.set("checkout", toISO(context.checkout));
    params.set("nights", String(context.nights));
    params.set("rooms", String(context.rooms));
    params.set("adults", String(context.adults));
    params.set("children", String(context.children));
    params.set("stayType", context.stayType);
    params.set("freeCancellation", context.freeCancellation ? "1" : "0");
    params.set("nationality", context.nationality);
    if (context.roomConfigRaw) params.set("roomConfig", context.roomConfigRaw);
    return params;
  }

  function buildPageUrl(page, extra = {}) {
    const params = new URLSearchParams();
    if (page !== "hotel-listing.html") params.set("hotel", state.context.hotelSlug);
    Object.entries(extra).forEach(([key, value]) => params.set(key, String(value)));
    buildContextParams().forEach((value, key) => params.set(key, value));
    return `${page}?${params.toString()}`;
  }

  function getRoomsForHotel(hotelSlug) {
    const hotel = HOTELS[hotelSlug] || HOTELS.movenpick;
    const priceDelta = hotel.startingPrice - HOTELS.movenpick.startingPrice;
    return BASE_ROOMS.map((room) => ({
      ...room,
      price: room.price + priceDelta,
    }));
  }

  function renderContext() {
    const context = state.context;
    const nightsLabel = `${context.nights} NIGHT${context.nights === 1 ? "" : "S"}`;
    if (dom.dateSummary) {
      dom.dateSummary.textContent = `${formatUpperRange(context.checkin, context.checkout)} · ${nightsLabel}`;
    }
  }

  function renderHotel() {
    const hotel = state.hotel;
    const listingUrl = buildPageUrl("hotel-listing.html");
    const detailsUrl = buildPageUrl("hotel-details.html");

    document.querySelectorAll("[data-options-back]").forEach((link) => {
      link.href = listingUrl;
    });
    dom.heroName.textContent = hotel.name;
    dom.heroStars.textContent = `${hotel.stars}-STAR LUXURY`;
    dom.heroAddress.textContent = hotel.address;
    dom.heroAddressMobile.textContent = hotel.addressMobile;
    dom.heroDescription.textContent = hotel.description;
    dom.heroPrice.textContent = formatMoney(hotel.startingPrice);
    dom.heroMobilePrice.textContent = formatMoney(hotel.startingPrice);
    dom.detailsLink.href = detailsUrl;
    dom.heroImage.src = hotel.images[0];
    dom.heroImage.alt = hotel.name;
  }

  function syncBoardButtons() {
    document.querySelectorAll("[data-board-filter]").forEach((button) => {
      const active = button.dataset.boardFilter === state.board;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function getVisibleRooms() {
    return state.rooms.filter((room) => state.board === "ALL" || room.board === state.board);
  }

  function roomCardMarkup(room, index) {
    const bookUrl = buildPageUrl("hotel-book.html", {
      room: room.slug,
      board: room.board,
      price: room.price,
    });
    const cxlLabel = `${room.name} (${room.board})`;

    return `
      <article
        class="td-opt-room-card td-opt-anim-stage${room.mobileHidden ? " is-mobile-hidden" : ""}"
        data-room-slug="${escapeHtml(room.slug)}"
        data-room-board="${escapeHtml(room.board)}"
        style="animation-delay:${index * 55}ms"
      >
        <div class="td-opt-room-card__top">
          <div class="td-opt-room-card__info">
            <div class="td-opt-room-card__badges">
              <span class="td-opt-board-badge">
                <span class="material-symbols-outlined" aria-hidden="true">${
                  ROOM_ICONS[room.board] || "bed"
                }</span>
                <span>${escapeHtml(room.board)}</span>
              </span>
              <span class="td-opt-available"><i aria-hidden="true"></i><span>Available</span></span>
            </div>
            <h3>${escapeHtml(room.name)}</h3>
            <p class="td-opt-room-card__persons td-opt-desktop">
              <span class="material-symbols-outlined" aria-hidden="true">person</span>
              <span>${escapeHtml(room.persons)}</span>
              <span>·</span>
              <span class="is-non-refundable">Non-Refundable</span>
            </p>
          </div>
          <div class="td-opt-room-card__price">
            <span>1 Night Total</span>
            <strong>${escapeHtml(formatMoney(room.price))}</strong>
          </div>
        </div>
        <div class="td-opt-room-card__footer">
          <button type="button" class="td-opt-cxl td-opt-desktop" data-cxl-open="${escapeHtml(cxlLabel)}">
            <span class="material-symbols-outlined" aria-hidden="true">info</span>
            <span>View CXL Policy</span>
          </button>
          <button type="button" class="td-opt-cxl-mobile td-opt-mobile" data-cxl-open="${escapeHtml(cxlLabel)}">
            Non-Refundable · CXL Policy
          </button>
          <a class="td-opt-book-btn" href="${bookUrl}">
            <span>Book Now</span>
            <span class="material-symbols-outlined" aria-hidden="true">arrow_forward</span>
          </a>
        </div>
      </article>
    `;
  }

  function renderRooms() {
    const rooms = getVisibleRooms();
    dom.optionsCount.textContent = `${rooms.length} ROOM OPTION${rooms.length === 1 ? "" : "S"} AVAILABLE`;
    dom.grid.innerHTML = rooms.length
      ? rooms.map(roomCardMarkup).join("")
      : `
        <div class="td-opt-empty">
          No room options are available for this board type. Choose another board filter to continue.
        </div>
      `;
  }

  function applyBoardFilter(board) {
    state.board = board;
    syncBoardButtons();
    renderRooms();
  }

  function openCancellationModal(roomLabel, trigger) {
    state.lastModalTrigger = trigger;
    dom.modalRoom.textContent = roomLabel;
    dom.modal.hidden = false;
    document.body.classList.add("td-opt-modal-open");
    dom.modalCloseIcon.focus();
  }

  function closeCancellationModal() {
    if (dom.modal.hidden) return;
    dom.modal.hidden = true;
    document.body.classList.remove("td-opt-modal-open");
    state.lastModalTrigger?.focus();
    state.lastModalTrigger = null;
  }

  function bindEvents() {
    document.querySelectorAll("[data-board-filter]").forEach((button) => {
      button.addEventListener("click", () => applyBoardFilter(button.dataset.boardFilter));
    });

    dom.grid.addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-cxl-open]");
      if (trigger) openCancellationModal(trigger.dataset.cxlOpen, trigger);
    });

    dom.modal.addEventListener("click", (event) => {
      if (event.target.closest("[data-cxl-close]")) closeCancellationModal();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !dom.modal.hidden) closeCancellationModal();
    });
  }

  function startHeroGallery() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const images = state.hotel.images;

    window.setInterval(() => {
      state.heroGalleryStep = (state.heroGalleryStep + 1) % images.length;
      dom.heroImage.style.opacity = "0.35";
      window.setTimeout(() => {
        dom.heroImage.src = images[state.heroGalleryStep];
        dom.heroImage.style.opacity = "1";
      }, 260);
    }, 3500);
  }

  function init() {
    cacheDom();
    state.hotel = HOTELS[state.context.hotelSlug] || HOTELS.movenpick;
    state.rooms = getRoomsForHotel(state.context.hotelSlug);
    renderContext();
    renderHotel();
    syncBoardButtons();
    renderRooms();
    bindEvents();
    startHeroGallery();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
