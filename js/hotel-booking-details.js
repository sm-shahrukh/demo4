(() => {
  "use strict";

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
      addressShort: "Box 3918 Club Road 0 Karachi",
      startingPrice: 59296,
    },
    avari: {
      slug: "avari",
      name: "Avari Towers Karachi",
      addressShort: "242 Fatima Jinnah Road 0 Karachi",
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

  function fromISO(value) {
    const parts = String(value || "").split("-").map(Number);
    if (parts.length !== 3 || parts.some((part) => !Number.isFinite(part))) return null;
    const date = new Date(parts[0], parts[1] - 1, parts[2]);
    if (date.getFullYear() !== parts[0] || date.getMonth() !== parts[1] - 1 || date.getDate() !== parts[2]) {
      return null;
    }
    return startOfDay(date);
  }

  function formatMoneyDetailed(value) {
    return `PKR ${Number(value).toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;
  }

  function formatDateSlash(date) {
    return `${String(date.getDate()).padStart(2, "0")}/${String(date.getMonth() + 1).padStart(2, "0")}/${date.getFullYear()}`;
  }

  function formatNights(count) {
    return `${count} Night${count === 1 ? "" : "s"}`;
  }

  function formatChildCount(count) {
    return `${count} Child${count === 1 ? "" : "s"}`;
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
        // Keep totals when roomConfig is malformed.
      }
    }

    const phone = (params.get("phone") || "92412341234").replace(/\D/g, "") || "92412341234";
    const paymentMethod = params.get("paymentMethod") === "branch" ? "branch" : "debit";
    const status = params.get("status") || params.get("paid") || "";

    return {
      hotelSlug,
      destination: (params.get("destination") || "Karachi, Pakistan").trim() || "Karachi, Pakistan",
      checkin,
      checkout,
      nights,
      rooms,
      adults,
      children,
      roomSlug: params.get("room") || "deluxe-king-room-only",
      board: params.get("board") || "",
      price: Number(params.get("price")) || 0,
      total: Number(params.get("total")) || 0,
      paymentMethod,
      paid: status === "1" || status.toLowerCase() === "paid",
      bookingId: (params.get("bookingId") || "74804E").trim() || "74804E",
      bookingTime: params.get("bookingTime") || "Friday, 30 October 2026 19:58:07",
      guestTitle: (params.get("guestTitle") || "MR").toUpperCase(),
      guestFirst: (params.get("guestFirst") || "Muneeb").trim() || "Muneeb",
      guestLast: (params.get("guestLast") || "Qureshi").trim() || "Qureshi",
      email: params.get("email") || "muneebqureshi.work@gmail.com",
      phone,
    };
  }

  const state = {
    context: parseContext(),
    hotel: null,
    room: null,
    total: 0,
    paymentMethod: "debit",
    paid: false,
    toastTimer: 0,
  };

  const dom = {};

  function cacheDom() {
    dom.toast = document.querySelector("[data-booking-toast]");
    dom.methodInputs = [...document.querySelectorAll("[data-confirm-method]")];
    dom.methodCards = [...document.querySelectorAll("[data-confirm-method-card]")];
    dom.payButtons = [...document.querySelectorAll("[data-confirm-pay]")];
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
    state.paymentMethod = state.context.paymentMethod;
    state.paid = state.context.paid;
  }

  function setText(selector, text) {
    document.querySelectorAll(selector).forEach((element) => {
      element.textContent = text;
    });
  }

  function getLeadGuest() {
    return `${state.context.guestTitle} ${state.context.guestFirst} ${state.context.guestLast}`;
  }

  function getOccupancy() {
    const context = state.context;
    return `${context.adults} Adult${context.adults === 1 ? "" : "s"} · ${formatChildCount(context.children)}`;
  }

  function getRoomDisplayName() {
    return `${state.room.name} Non Refundable`;
  }

  function renderStatus() {
    const statusPill = state.paid ? "Paid" : "Unpaid";
    const statusLabel = state.paid ? "Booked" : "Not Booked";
    const statusNote = state.paid ? "(Payment Received)" : "(Pending Payment)";

    setText("[data-booking-status-pill]", statusPill);
    setText("[data-booking-status-label]", statusLabel);
    setText("[data-booking-status-note]", statusNote);

    document.querySelectorAll("[data-booking-status-pill]").forEach((pill) => {
      pill.classList.toggle("is-paid", state.paid);
    });
    document.querySelectorAll("[data-booking-status-label]").forEach((label) => {
      label.classList.toggle("is-booked", state.paid);
    });
    dom.payButtons.forEach((button) => {
      button.disabled = state.paid;
      button.textContent = state.paid ? "Paid" : "Pay Now";
    });
  }

  function renderSummary() {
    const hotel = state.hotel;
    const context = state.context;
    const roomDisplayName = getRoomDisplayName();
    const checkin = formatDateSlash(context.checkin);
    const checkout = formatDateSlash(context.checkout);
    const nightsLabel = formatNights(context.nights);
    const leadGuest = getLeadGuest();
    const occupancy = getOccupancy();

    document.title = `Hotel Confirmation – ${hotel.name} – TravelDeals`;
    setText("[data-booking-id]", context.bookingId);
    setText("[data-booking-hotel-name]", hotel.name);
    setText("[data-booking-hotel-address]", hotel.addressShort);
    setText("[data-booking-checkin]", checkin);
    setText("[data-booking-checkout]", checkout);
    setText("[data-booking-nights-count]", String(context.nights));
    setText("[data-booking-total]", formatMoneyDetailed(state.total));
    setText(
      "[data-booking-hero-meta]",
      `${hotel.name} · ${checkin} – ${checkout} · ${nightsLabel}`,
    );
    setText("[data-booking-room-name]", roomDisplayName);
    setText("[data-booking-price-meta]", `${nightsLabel} · ${roomDisplayName}`);
    setText(
      "[data-booking-room-summary]",
      `${roomDisplayName} · ${state.room.board}`,
    );
    setText("[data-booking-board]", state.room.board);
    setText("[data-booking-guest-name]", `${leadGuest} (Lead)`);
    setText("[data-booking-occupancy]", occupancy);
    setText("[data-booking-guest-summary]", `${leadGuest} (Lead) · ${occupancy}`);
    setText("[data-booking-email]", context.email);
    setText("[data-booking-phone]", context.phone);
    setText("[data-booking-contact-summary]", `${context.email} · ${context.phone}`);
    setText("[data-booking-time]", context.bookingTime);
    renderStatus();
  }

  function setPaymentMethod(method) {
    state.paymentMethod = method === "branch" ? "branch" : "debit";
    dom.methodInputs.forEach((input) => {
      input.checked = input.value === state.paymentMethod;
    });
    dom.methodCards.forEach((card) => {
      card.classList.toggle("is-active", card.dataset.confirmMethodCard === state.paymentMethod);
    });
  }

  function showToast(message) {
    window.clearTimeout(state.toastTimer);
    dom.toast.textContent = message;
    dom.toast.hidden = false;
    state.toastTimer = window.setTimeout(() => {
      dom.toast.hidden = true;
    }, 4500);
  }

  function markPaid() {
    if (state.paid) return;
    state.paid = true;
    renderStatus();
    showToast(`Payment received for Booking ID ${state.context.bookingId}.`);
  }

  function bindEvents() {
    dom.methodInputs.forEach((input) => {
      input.addEventListener("change", () => setPaymentMethod(input.value));
    });

    dom.payButtons.forEach((button) => {
      button.addEventListener("click", markPaid);
    });

    document.querySelectorAll("[data-booking-pdf]").forEach((button) => {
      button.addEventListener("click", () => {
        showToast(`Voucher PDF prepared for Booking ID ${state.context.bookingId}.`);
      });
    });
  }

  function init() {
    cacheDom();
    resolveHotelAndRoom();
    renderSummary();
    bindEvents();
    setPaymentMethod(state.paymentMethod);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
