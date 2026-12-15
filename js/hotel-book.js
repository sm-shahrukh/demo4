(() => {
  "use strict";

  const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const WEEKDAYS_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const BASE_ROOMS = [
    { slug: "deluxe-king-room-only", name: "Deluxe King", board: "Room Only", price: 59296 },
    { slug: "deluxe-king-half-board", name: "Deluxe King", board: "Half Board", price: 59296 },
    { slug: "deluxe-twin-room-only", name: "Deluxe Twin", board: "Room Only", price: 59296 },
    { slug: "deluxe-twin-breakfast", name: "Deluxe Twin", board: "Breakfast", price: 62588 },
    {
      slug: "deluxe-room-king-half-board",
      name: "Deluxe Room, 1 King Bed",
      board: "Half Board",
      price: 69575,
    },
    { slug: "executive-king-room-only", name: "Executive King", board: "Room Only", price: 70825 },
    { slug: "executive-twin-breakfast", name: "Executive Twin", board: "Breakfast", price: 74120 },
    { slug: "premier-king-room-only", name: "Premier King", board: "Room Only", price: 84002 },
    {
      slug: "premier-room-sofa-half-board",
      name: "Premier Room, 1 King Bed with Sofa bed",
      board: "Half Board",
      price: 98564,
    },
    {
      slug: "family-connecting-half-board",
      name: "Family Room, Connecting Rooms",
      board: "Half Board",
      price: 98564,
    },
  ];

  const HOTELS = {
    movenpick: {
      slug: "movenpick",
      name: "Mövenpick Hotel Karachi",
      address: "Box 3918 Club Road 0 Karachi, Pakistan",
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
      address: "242 Fatima Jinnah Road 0 Karachi, Pakistan",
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

  function formatMoney(value) {
    return `PKR ${Number(value).toLocaleString("en-US")}`;
  }

  function formatMobileRange(start, end) {
    if (start.getFullYear() === end.getFullYear()) {
      return `${start.getDate()} ${MONTHS_SHORT[start.getMonth()]} – ${end.getDate()} ${MONTHS_SHORT[
        end.getMonth()
      ]} ${end.getFullYear()}`;
    }
    return `${start.getDate()} ${MONTHS_SHORT[start.getMonth()]} ${start.getFullYear()} – ${end.getDate()} ${MONTHS_SHORT[
      end.getMonth()
    ]} ${end.getFullYear()}`;
  }

  function formatWeekdayDate(date) {
    return `${WEEKDAYS_SHORT[date.getDay()]}, ${date.getDate()} ${MONTHS_SHORT[date.getMonth()]} ${date.getFullYear()}`;
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function distributeRoomConfig(rooms, adults, children) {
    return Array.from({ length: rooms }, (_, index) => {
      if (index === 0) {
        return {
          adults: Math.max(1, adults - (rooms - 1)),
          children: Math.max(0, children),
        };
      }
      return { adults: 1, children: 0 };
    });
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

    if (checkout <= checkin) {
      checkout = addDays(checkin, Number.isFinite(nights) && nights > 0 ? nights : 1);
    }
    if (!Number.isFinite(nights) || nights < 1) nights = diffDays(checkin, checkout);

    let rooms = Math.max(1, Number(params.get("rooms")) || 1);
    let adults = Math.max(1, Number(params.get("adults")) || rooms);
    let children = Math.max(0, Number(params.get("children")) || 0);
    const roomConfigRaw = params.get("roomConfig") || "";
    let roomConfig = null;

    if (roomConfigRaw) {
      try {
        const parsed = JSON.parse(roomConfigRaw);
        if (Array.isArray(parsed) && parsed.length) {
          roomConfig = parsed.map((room) => ({
            adults: Math.max(1, Number(room.adults) || 1),
            children: Math.max(0, Number(room.children) || 0),
          }));
          rooms = roomConfig.length;
          adults = roomConfig.reduce((sum, room) => sum + room.adults, 0);
          children = roomConfig.reduce((sum, room) => sum + room.children, 0);
        }
      } catch {
        // Fall back to room and guest totals when roomConfig is malformed.
      }
    }

    if (!roomConfig) roomConfig = distributeRoomConfig(rooms, adults, children);

    return {
      hotelSlug,
      destination: (params.get("destination") || "Karachi, Pakistan").trim() || "Karachi, Pakistan",
      checkin,
      checkout,
      nights,
      rooms,
      adults,
      children,
      roomConfig,
      roomConfigRaw,
      stayType: params.get("stayType") || "all",
      freeCancellation: params.get("freeCancellation") !== "0",
      nationality: params.get("nationality") || "Pakistan",
      roomSlug: params.get("room") || "deluxe-king-room-only",
      board: params.get("board") || "",
      price: Number(params.get("price")) || 0,
    };
  }

  const state = {
    context: parseContext(),
    hotel: null,
    room: null,
    total: 0,
    secondsRemaining: 472,
    timerId: 0,
    thumbIndex: 0,
    thumbTimerId: 0,
    imageTimerId: 0,
  };

  const dom = {};

  function cacheDom() {
    dom.guestCards = document.getElementById("bookGuestCards");
    dom.form = document.getElementById("bookForm");
    dom.error = document.querySelector("[data-book-form-error]");
    dom.thumb = document.querySelector("[data-book-thumb]");
  }

  function buildPageUrl(page, extra = {}) {
    const context = state.context;
    const params = new URLSearchParams();

    if (page !== "hotel-listing.html") params.set("hotel", context.hotelSlug);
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
    Object.entries(extra).forEach(([key, value]) => params.set(key, String(value)));

    return `${page}?${params.toString()}`;
  }

  function resolveHotelAndRoom() {
    const hotel = HOTELS[state.context.hotelSlug] || HOTELS.movenpick;
    const baseRoom =
      BASE_ROOMS.find((room) => room.slug === state.context.roomSlug) || BASE_ROOMS[0];
    const priceDelta = hotel.startingPrice - HOTELS.movenpick.startingPrice;
    const fallbackPrice = baseRoom.price + priceDelta;
    const nightlyPrice =
      Number.isFinite(state.context.price) && state.context.price > 0
        ? state.context.price
        : fallbackPrice;

    state.hotel = hotel;
    state.room = {
      ...baseRoom,
      board: state.context.board || baseRoom.board,
      price: nightlyPrice,
    };
    state.total = nightlyPrice * state.context.nights * state.context.rooms;
  }

  function getRoomLabel() {
    const room = state.room;
    const quantity = state.context.rooms;
    if (room.board && room.board !== "Room Only") {
      return `${room.name} · ${room.board} × ${quantity}`;
    }
    return `${room.name} × ${quantity}`;
  }

  function getGuestHeading(room, index) {
    const totalGuests = room.adults + room.children;
    const guestLabel = totalGuests === 1 ? "Guest" : "Guests";
    const parts = [`${room.adults} Adult${room.adults === 1 ? "" : "s"}`];
    if (room.children > 0) {
      parts.push(`${room.children} Child${room.children === 1 ? "" : "ren"}`);
    }
    return `Room ${index + 1} ${guestLabel} ${parts.join(", ")}`;
  }

  function setText(selector, text) {
    document.querySelectorAll(selector).forEach((element) => {
      element.textContent = text;
    });
  }

  function renderGuestCards() {
    dom.guestCards.innerHTML = state.context.roomConfig
      .map((room, index) => {
        const roomNumber = index + 1;
        const isFirstRoom = index === 0;
        const heading = getGuestHeading(room, index);
        return `
          <section
            class="td-book-card td-book-anim-stage"
            style="animation-delay:${index * 80}ms"
            aria-labelledby="bookGuestTitle${roomNumber}"
          >
            <div class="td-book-card__header">
              <h2 id="bookGuestTitle${roomNumber}" class="td-book-card__title">
                <span class="material-symbols-outlined" aria-hidden="true">person_add</span>
                <span>${escapeHtml(heading)}</span>
              </h2>
              ${
                isFirstRoom
                  ? '<span class="td-book-badge td-book-desktop">Lead Guest</span>'
                  : ""
              }
            </div>
            <div class="td-book-guest-grid">
              <label class="td-book-field">
                <span>Title</span>
                <select class="td-book-input" data-book-title>
                  <option selected>MR</option>
                  <option>MRS</option>
                  <option>MS</option>
                </select>
              </label>
              <label class="td-book-field">
                <span>First Name</span>
                <input
                  class="td-book-input"
                  data-book-first
                  type="text"
                  autocomplete="${isFirstRoom ? "given-name" : "off"}"
                  placeholder="Enter first name"
                  value="${isFirstRoom ? "Muneeb" : ""}"
                />
              </label>
              <label class="td-book-field">
                <span>Last Name</span>
                <input
                  class="td-book-input"
                  data-book-last
                  type="text"
                  autocomplete="${isFirstRoom ? "family-name" : "off"}"
                  placeholder="Enter last name"
                  value="${isFirstRoom ? "Qureshi" : ""}"
                />
              </label>
            </div>
          </section>
        `;
      })
      .join("");
  }

  function renderSummary() {
    const hotel = state.hotel;
    const context = state.context;
    const roomLabel = getRoomLabel();
    const mobileRange = formatMobileRange(context.checkin, context.checkout);
    const childrenRow = document.querySelector("[data-book-children-row]");

    document.title = `Hotel Booking – ${hotel.name} – TravelDeals`;
    setText("[data-book-hotel-name]", hotel.name);
    setText("[data-book-address]", hotel.address);
    setText("[data-book-total]", formatMoney(state.total));
    setText("[data-book-checkin]", formatWeekdayDate(context.checkin));
    setText("[data-book-checkout]", formatWeekdayDate(context.checkout));
    setText("[data-book-adults]", String(context.adults));
    setText("[data-book-children]", String(context.children));
    setText("[data-book-room-label]", roomLabel);
    setText(
      "[data-book-mobile-meta]",
      `${mobileRange} · ${roomLabel} · Non-Refundable`,
    );

    if (childrenRow) childrenRow.hidden = context.children === 0;
    if (dom.thumb) {
      dom.thumb.src = hotel.images[0];
      dom.thumb.alt = hotel.name;
    }
  }

  function renderBackLinks() {
    const optionsUrl = buildPageUrl("hotel-options.html");
    document.querySelectorAll("[data-book-back]").forEach((link) => {
      link.href = optionsUrl;
    });
  }

  function renderTimer() {
    const minutes = String(Math.floor(state.secondsRemaining / 60)).padStart(2, "0");
    const seconds = String(state.secondsRemaining % 60).padStart(2, "0");
    setText("[data-book-timer]", `${minutes}:${seconds}`);
  }

  function startTimer() {
    renderTimer();
    window.clearInterval(state.timerId);
    state.timerId = window.setInterval(() => {
      if (state.secondsRemaining <= 0) {
        window.clearInterval(state.timerId);
        return;
      }
      state.secondsRemaining -= 1;
      renderTimer();
    }, 1000);
  }

  function prefersReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function startThumbnailRotation() {
    if (!dom.thumb || prefersReducedMotion()) return;
    window.clearInterval(state.thumbTimerId);
    state.thumbTimerId = window.setInterval(() => {
      state.thumbIndex = (state.thumbIndex + 1) % state.hotel.images.length;
      const nextSource = state.hotel.images[state.thumbIndex];
      dom.thumb.style.opacity = "0.35";
      window.clearTimeout(state.imageTimerId);
      state.imageTimerId = window.setTimeout(() => {
        dom.thumb.src = nextSource;
        dom.thumb.style.opacity = "1";
      }, 180);
    }, 3500);
  }

  function clearValidationState() {
    dom.form.querySelectorAll(".is-invalid").forEach((field) => {
      field.classList.remove("is-invalid");
    });
    dom.error.hidden = true;
    dom.error.textContent = "";
  }

  function validateForm() {
    clearValidationState();
    const invalidFields = [];
    let firstMessage = "";

    const requireName = (selector, message) => {
      dom.form.querySelectorAll(selector).forEach((input) => {
        if (input.value.trim()) return;
        invalidFields.push(input);
        if (!firstMessage) firstMessage = message;
      });
    };

    requireName("[data-book-first]", "Enter a first name for every room.");
    requireName("[data-book-last]", "Enter a last name for every room.");

    const email = dom.form.querySelector("[data-book-email]");
    if (!email.value.trim() || !email.checkValidity()) {
      invalidFields.push(email);
      if (!firstMessage) firstMessage = "Enter a valid email address.";
    }

    const isDesktop = window.matchMedia("(min-width: 1200px)").matches;
    if (isDesktop) {
      const prefix = dom.form.querySelector("[data-book-phone-prefix]");
      const suffix = dom.form.querySelector("[data-book-phone-suffix]");
      const digits = `${prefix.value}${suffix.value}`.replace(/\D/g, "");
      if (digits.length < 7) {
        invalidFields.push(suffix);
        if (!firstMessage) firstMessage = "Enter a valid phone number.";
      }
    } else {
      const phone = dom.form.querySelector("[data-book-phone-mobile]");
      const digits = phone.value.replace(/\D/g, "");
      if (digits.length < 7) {
        invalidFields.push(phone);
        if (!firstMessage) firstMessage = "Enter a valid phone number.";
      }
    }

    invalidFields.forEach((field) => field.classList.add("is-invalid"));
    if (firstMessage) {
      dom.error.textContent = firstMessage;
      dom.error.hidden = false;
      invalidFields[0]?.focus();
      return false;
    }
    return true;
  }

  function buildPaymentUrl() {
    return buildPageUrl("hotel-payment.html", {
      room: state.room.slug,
      board: state.room.board,
      price: state.room.price,
      total: state.total,
    });
  }

  function bindEvents() {
    dom.form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!validateForm()) return;
      window.location.assign(buildPaymentUrl());
    });

    dom.form.addEventListener("input", (event) => {
      if (event.target.matches(".is-invalid")) {
        event.target.classList.remove("is-invalid");
      }
      if (!dom.error.hidden && !dom.form.querySelector(".is-invalid")) {
        dom.error.hidden = true;
      }
    });
  }

  function init() {
    cacheDom();
    resolveHotelAndRoom();
    renderGuestCards();
    renderSummary();
    renderBackLinks();
    bindEvents();
    startTimer();
    startThumbnailRotation();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
