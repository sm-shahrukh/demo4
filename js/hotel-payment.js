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
    },
    avari: {
      slug: "avari",
      name: "Avari Towers Karachi",
      address: "242 Fatima Jinnah Road 0 Karachi, Pakistan",
      startingPrice: 75893,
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

  function formatWeekdayDate(date) {
    return `${WEEKDAYS_SHORT[date.getDay()]}, ${date.getDate()} ${MONTHS_SHORT[date.getMonth()]} ${date.getFullYear()}`;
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

    if (roomConfigRaw) {
      try {
        const parsed = JSON.parse(roomConfigRaw);
        if (Array.isArray(parsed) && parsed.length) {
          rooms = parsed.length;
          adults = parsed.reduce((sum, room) => sum + Math.max(1, Number(room.adults) || 1), 0);
          children = parsed.reduce((sum, room) => sum + Math.max(0, Number(room.children) || 0), 0);
        }
      } catch {
        // Keep the basic totals when roomConfig is malformed.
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
      roomConfigRaw,
      stayType: params.get("stayType") || "all",
      freeCancellation: params.get("freeCancellation") !== "0",
      nationality: params.get("nationality") || "Pakistan",
      roomSlug: params.get("room") || "deluxe-king-room-only",
      board: params.get("board") || "",
      price: Number(params.get("price")) || 0,
      total: Number(params.get("total")) || 0,
      guestTitle: (params.get("guestTitle") || "MR").toUpperCase(),
      guestFirst: (params.get("guestFirst") || "Muneeb").trim() || "Muneeb",
      guestLast: (params.get("guestLast") || "Qureshi").trim() || "Qureshi",
    };
  }

  const state = {
    context: parseContext(),
    hotel: null,
    room: null,
    total: 0,
    paymentMethod: "card",
    secondsRemaining: 421,
    timerId: 0,
  };

  const dom = {};

  function cacheDom() {
    dom.form = document.getElementById("paymentForm");
    dom.cardFields = document.getElementById("payCardFields");
    dom.branchInfo = document.getElementById("payBranchInfo");
    dom.methodCards = [...document.querySelectorAll(".td-pay-method")];
    dom.methodInputs = [...document.querySelectorAll("[data-pay-method]")];
    dom.terms = document.querySelector("[data-pay-terms]");
    dom.submit = document.querySelector("[data-pay-submit]");
    dom.error = document.querySelector("[data-pay-error]");
    dom.cardNumber = document.querySelector("[data-pay-card-number]");
    dom.expiry = document.querySelector("[data-pay-expiry]");
    dom.cvv = document.querySelector("[data-pay-cvv]");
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
    state.total =
      Number.isFinite(state.context.total) && state.context.total > 0
        ? state.context.total
        : nightlyPrice * state.context.nights * state.context.rooms;
  }

  function getRoomLabel() {
    const room = state.room;
    const quantity = state.context.rooms;
    if (room.board && room.board !== "Room Only") {
      return `${room.name} · ${room.board} × ${quantity}`;
    }
    return `${room.name} × ${quantity}`;
  }

  function setText(selector, text) {
    document.querySelectorAll(selector).forEach((element) => {
      element.textContent = text;
    });
  }

  function renderSummary() {
    const hotel = state.hotel;
    const context = state.context;
    const roomLabel = getRoomLabel();
    const leadGuest = `${context.guestTitle} ${context.guestFirst} ${context.guestLast}`;

    document.title = `Hotel Payment – ${hotel.name} – TravelDeals`;
    setText("[data-pay-hotel-name]", hotel.name);
    setText("[data-pay-address]", hotel.address);
    setText("[data-pay-total]", formatMoney(state.total));
    setText("[data-pay-checkin]", formatWeekdayDate(context.checkin));
    setText("[data-pay-checkout]", formatWeekdayDate(context.checkout));
    setText("[data-pay-adults]", String(context.adults));
    setText("[data-pay-room-label]", roomLabel);
    setText("[data-pay-lead-guest]", `Lead Guest: ${leadGuest}`);
  }

  function renderBackLinks() {
    const bookingUrl = buildPageUrl("hotel-book.html", {
      room: state.room.slug,
      board: state.room.board,
      price: state.room.price,
      total: state.total,
    });
    document.querySelectorAll("[data-pay-back]").forEach((link) => {
      link.href = bookingUrl;
    });
  }

  function renderTimer() {
    const minutes = String(Math.floor(state.secondsRemaining / 60)).padStart(2, "0");
    const seconds = String(state.secondsRemaining % 60).padStart(2, "0");
    setText("[data-pay-timer]", `${minutes}:${seconds}`);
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

  function clearValidationState() {
    dom.form.querySelectorAll(".is-invalid").forEach((input) => {
      input.classList.remove("is-invalid");
    });
    dom.error.hidden = true;
    dom.error.textContent = "";
  }

  function clearFieldError(input) {
    input.classList.remove("is-invalid");
    if (!dom.form.querySelector(".is-invalid")) {
      dom.error.hidden = true;
      dom.error.textContent = "";
    }
  }

  function setPaymentMethod(method) {
    state.paymentMethod = method === "branch" ? "branch" : "card";
    dom.methodInputs.forEach((input) => {
      input.checked = input.value === state.paymentMethod;
    });
    dom.methodCards.forEach((card) => {
      const input = card.querySelector("[data-pay-method]");
      card.classList.toggle("is-active", input.value === state.paymentMethod);
    });
    dom.cardFields.hidden = state.paymentMethod !== "card";
    dom.branchInfo.hidden = state.paymentMethod !== "branch";
    clearValidationState();
  }

  function formatCardNumber(value) {
    const digits = value.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, "$1 ");
  }

  function formatExpiry(value) {
    const digits = value.replace(/\D/g, "").slice(0, 4);
    if (digits.length <= 2) return digits;
    return `${digits.slice(0, 2)} / ${digits.slice(2)}`;
  }

  function formatCvv(value) {
    return value.replace(/\D/g, "").slice(0, 4);
  }

  function isExpiryValid(value) {
    const match = value.match(/^(\d{2})\s*\/\s*(\d{2})$/);
    if (!match) return false;
    const month = Number(match[1]);
    const year = 2000 + Number(match[2]);
    if (month < 1 || month > 12) return false;
    const today = new Date();
    const expiryBoundary = new Date(year, month, 1);
    return expiryBoundary > today;
  }

  function validatePayment() {
    clearValidationState();
    const invalidFields = [];
    let firstMessage = "";

    if (!dom.terms.checked) {
      dom.error.textContent = "Accept the terms and conditions to continue.";
      dom.error.hidden = false;
      dom.terms.focus();
      return false;
    }

    if (state.paymentMethod === "card") {
      const cardDigits = dom.cardNumber.value.replace(/\D/g, "");
      if (cardDigits.length < 16) {
        invalidFields.push(dom.cardNumber);
        if (!firstMessage) firstMessage = "Enter a valid 16-digit card number.";
      }
      if (!isExpiryValid(dom.expiry.value)) {
        invalidFields.push(dom.expiry);
        if (!firstMessage) firstMessage = "Enter a valid future card expiry date.";
      }
      if (!/^\d{3,4}$/.test(dom.cvv.value)) {
        invalidFields.push(dom.cvv);
        if (!firstMessage) firstMessage = "Enter a valid CVV.";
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

  function buildPaymentLoadingUrl() {
    const extra = {
      room: state.room.slug,
      board: state.room.board,
      price: state.room.price,
      total: state.total,
      paymentMethod: state.paymentMethod,
      guestTitle: state.context.guestTitle,
      guestFirst: state.context.guestFirst,
      guestLast: state.context.guestLast,
    };
    if (state.paymentMethod === "card") {
      extra.cardLast4 = dom.cardNumber.value.replace(/\D/g, "").slice(-4);
    }
    return buildPageUrl("hotel-payment-loading.html", extra);
  }

  function bindEvents() {
    dom.methodInputs.forEach((input) => {
      input.addEventListener("change", () => setPaymentMethod(input.value));
    });

    dom.terms.addEventListener("change", () => {
      dom.submit.disabled = !dom.terms.checked;
      if (dom.terms.checked) clearValidationState();
    });

    dom.cardNumber.addEventListener("input", () => {
      dom.cardNumber.value = formatCardNumber(dom.cardNumber.value);
      clearFieldError(dom.cardNumber);
    });
    dom.expiry.addEventListener("input", () => {
      dom.expiry.value = formatExpiry(dom.expiry.value);
      clearFieldError(dom.expiry);
    });
    dom.cvv.addEventListener("input", () => {
      dom.cvv.value = formatCvv(dom.cvv.value);
      clearFieldError(dom.cvv);
    });

    dom.form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!validatePayment()) return;
      window.location.assign(buildPaymentLoadingUrl());
    });
  }

  function init() {
    cacheDom();
    resolveHotelAndRoom();
    renderSummary();
    renderBackLinks();
    bindEvents();
    setPaymentMethod("card");
    dom.submit.disabled = !dom.terms.checked;
    startTimer();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
