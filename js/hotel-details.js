(() => {
  "use strict";

  const HOTELS = {
    movenpick: {
      slug: "movenpick",
      name: "Mövenpick Hotel Karachi",
      stars: 5,
      address: "Box 3918 Club Road 0 Karachi, Pakistan",
      locationDesktop: "CLUB ROAD · KARACHI",
      locationMobile: "CLUB ROAD",
      mapName: "Mövenpick Hotel Karachi",
      mapNameMobile: "Mövenpick Karachi",
      descriptionDesktop:
        "Pamper yourself with a visit to the spa, which offers massages. Enjoy an outdoor pool, a spa tub, an outdoor tennis court, complimentary wireless internet access, concierge services, and dining at The Pakistani. A roundtrip airport shuttle is complimentary (available 24 hours). Make yourself at home in one of the 407 air-conditioned rooms featuring minibars and LCD televisions.",
      descriptionMobile:
        "Pamper yourself with a visit to the spa, outdoor pool, spa tub, tennis court, complimentary wifi, concierge, and 407 air-conditioned rooms.",
      startingPrice: 59296,
      boards: ["Room Only", "Breakfast", "Half Board"],
      images: [
        { src: "images/about-hotels.jpg", label: "Mövenpick Hotel Karachi" },
        { src: "images/dubai.jpg", label: "Deluxe Room" },
        { src: "images/istanbul.jpg", label: "Pool Courtyard" },
      ],
    },
    avari: {
      slug: "avari",
      name: "Avari Towers Karachi",
      stars: 5,
      address: "242 Fatima Jinnah Road 0 Karachi, Pakistan",
      locationDesktop: "FATIMA JINNAH ROAD · KARACHI",
      locationMobile: "FATIMA JINNAH ROAD",
      mapName: "Avari Towers Karachi",
      mapNameMobile: "Avari Towers",
      descriptionDesktop:
        "Stay in the heart of Karachi with city views, multiple dining options, a rooftop pool, fitness centre, complimentary wireless internet access and 24-hour concierge service. Relax in one of 192 air-conditioned rooms featuring flat-screen televisions, minibars, tea and coffee facilities and room service.",
      descriptionMobile:
        "Stay in the heart of Karachi with city views, dining, a rooftop pool, fitness centre, complimentary wifi and 24-hour concierge across 192 rooms.",
      startingPrice: 75893,
      boards: ["Room Only", "Breakfast", "Half Board", "Bed and Breakfast"],
      images: [
        { src: "images/city.jpg", label: "Avari Towers Karachi" },
        { src: "images/about-hotels.jpg", label: "Deluxe Room" },
        { src: "images/dubai.jpg", label: "Pool Courtyard" },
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
          adults = parsed.reduce((sum, room) => sum + (Number(room.adults) || 1), 0);
          children = parsed.reduce((sum, room) => sum + (Number(room.children) || 0), 0);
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
      stayType: params.get("stayType") || "all",
      freeCancellation: params.get("freeCancellation") !== "0",
      nationality: params.get("nationality") || "Pakistan",
      roomConfigRaw,
    };
  }

  const state = {
    context: parseContext(),
    hotel: null,
    galleryIndex: 0,
    autoplayTimer: 0,
    imageTimer: 0,
  };

  function buildPageUrl(page, extra = {}) {
    const context = state.context;
    const params = new URLSearchParams();

    if (page !== "hotel-listing.html") params.set("hotel", context.hotelSlug);
    Object.entries(extra).forEach(([key, value]) => params.set(key, String(value)));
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

    return `${page}?${params.toString()}`;
  }

  function renderLinks(hotel) {
    const listingUrl = buildPageUrl("hotel-listing.html");
    const optionsUrl = buildPageUrl("hotel-options.html");

    document.querySelectorAll("[data-details-back]").forEach((link) => {
      link.href = listingUrl;
    });
    document.querySelectorAll("[data-details-options-link]").forEach((link) => {
      link.href = optionsUrl;
      link.setAttribute("aria-label", `View room options at ${hotel.name}`);
    });
  }

  function renderHotel(hotel) {
    const stars = "★".repeat(hotel.stars);
    const boardsMarkup = hotel.boards
      .map((board) => `<span class="td-details-board">${escapeHtml(board)}</span>`)
      .join("");

    document.title = `${hotel.name} Details – TravelDeals`;
    document.querySelectorAll("[data-details-hotel-name]").forEach((element) => {
      element.textContent = hotel.name;
    });
    document.querySelectorAll("[data-details-address]").forEach((element) => {
      element.textContent = hotel.address;
    });
    document.querySelectorAll("[data-details-description-desktop]").forEach((element) => {
      element.textContent = hotel.descriptionDesktop;
    });
    document.querySelectorAll("[data-details-description-mobile]").forEach((element) => {
      element.textContent = hotel.descriptionMobile;
    });
    document.querySelectorAll("[data-details-stars]").forEach((element) => {
      element.textContent = stars;
      element.setAttribute("aria-label", `${hotel.stars} out of 5 stars`);
    });
    document.querySelectorAll("[data-details-stars-pill]").forEach((element) => {
      element.textContent = `${hotel.stars}-STAR PROPERTY PROFILE`;
    });
    document.querySelectorAll("[data-details-price]").forEach((element) => {
      element.textContent = formatMoney(hotel.startingPrice);
    });
    document.querySelectorAll("[data-details-location-tag]").forEach((element) => {
      element.textContent = hotel.locationDesktop;
    });
    document
      .querySelectorAll("[data-details-location-tag-mobile]")
      .forEach((element) => {
        element.textContent = hotel.locationMobile;
      });
    document.querySelectorAll("[data-details-map-name]").forEach((element) => {
      element.textContent = hotel.mapName;
    });
    document.querySelectorAll("[data-details-map-name-mobile]").forEach((element) => {
      element.textContent = hotel.mapNameMobile;
    });
    document.querySelectorAll("[data-details-boards]").forEach((element) => {
      element.innerHTML = boardsMarkup;
    });

    hotel.images.slice(1).forEach((image, index) => {
      const number = index + 1;
      const thumbnail = document.querySelector(`[data-details-thumb-image="${number}"]`);
      const button = document.querySelector(`[data-details-thumb="${number}"]`);
      if (thumbnail) {
        thumbnail.src = image.src;
        thumbnail.alt = image.label;
      }
      if (button) {
        button.setAttribute("aria-label", `Show ${image.label} photo`);
      }
    });

    renderLinks(hotel);
  }

  function prefersReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function setGallery(nextIndex, animate = true) {
    const images = state.hotel.images;
    const total = images.length;
    state.galleryIndex = ((nextIndex % total) + total) % total;
    const active = images[state.galleryIndex];
    const imageElements = document.querySelectorAll(
      "[data-details-main-image], [data-details-mobile-image]",
    );

    const applyImage = () => {
      imageElements.forEach((image) => {
        image.src = active.src;
        image.alt = active.label;
        image.style.opacity = "1";
      });
    };

    window.clearTimeout(state.imageTimer);
    if (animate && !prefersReducedMotion()) {
      imageElements.forEach((image) => {
        image.style.opacity = "0.35";
      });
      state.imageTimer = window.setTimeout(applyImage, 180);
    } else {
      applyImage();
    }

    document.querySelectorAll("[data-details-gallery-counter]").forEach((counter) => {
      counter.textContent = `${state.galleryIndex + 1} / ${total}`;
    });
    document.querySelectorAll("[data-details-thumb]").forEach((button) => {
      const activeThumb = Number(button.dataset.detailsThumb) === state.galleryIndex;
      button.classList.toggle("is-active", activeThumb);
      button.setAttribute("aria-pressed", activeThumb ? "true" : "false");
    });
  }

  function restartAutoplay() {
    window.clearInterval(state.autoplayTimer);
    if (prefersReducedMotion()) return;
    state.autoplayTimer = window.setInterval(() => {
      setGallery(state.galleryIndex + 1);
    }, 3500);
  }

  function stepGallery(direction) {
    setGallery(state.galleryIndex + direction);
    restartAutoplay();
  }

  function bindEvents() {
    document.addEventListener("click", (event) => {
      const previous = event.target.closest("[data-details-gallery-prev]");
      if (previous) {
        stepGallery(-1);
        return;
      }

      const next = event.target.closest("[data-details-gallery-next]");
      if (next) {
        stepGallery(1);
        return;
      }

      const thumbnail = event.target.closest("[data-details-thumb]");
      if (thumbnail) {
        setGallery(Number(thumbnail.dataset.detailsThumb));
        restartAutoplay();
      }
    });

    document
      .querySelectorAll("[data-details-gallery], [data-details-gallery-mobile]")
      .forEach((gallery) => {
        gallery.addEventListener("keydown", (event) => {
          if (event.key === "ArrowLeft") stepGallery(-1);
          if (event.key === "ArrowRight") stepGallery(1);
        });
      });

    const mobileGallery = document.querySelector("[data-details-gallery-mobile]");
    if (mobileGallery) {
      let touchStartX = null;
      mobileGallery.addEventListener(
        "touchstart",
        (event) => {
          touchStartX = event.changedTouches[0]?.clientX ?? null;
        },
        { passive: true },
      );
      mobileGallery.addEventListener(
        "touchend",
        (event) => {
          if (touchStartX === null) return;
          const touchEndX = event.changedTouches[0]?.clientX ?? touchStartX;
          const delta = touchEndX - touchStartX;
          touchStartX = null;
          if (Math.abs(delta) < 40) return;
          stepGallery(delta < 0 ? 1 : -1);
        },
        { passive: true },
      );
    }
  }

  function init() {
    state.hotel = HOTELS[state.context.hotelSlug] || HOTELS.movenpick;
    renderHotel(state.hotel);
    setGallery(0, false);
    bindEvents();
    restartAutoplay();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
