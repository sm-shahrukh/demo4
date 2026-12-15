(() => {
  "use strict";

  const DEFAULT_PACKAGE = "UG-100772";

  const PACKAGES = {
    "UG-100771": {
      code: "UG-100771",
      airline: "XY-Flynas",
      route: "SKT → JED → SKT",
      dates: "20 Dec – 03 Jan",
      days: 15,
      pnr: "48QWMR",
      defaultRoomType: "Sharing",
      defaultAdultPrice: 223000,
      childPrice: 227000,
      infantPrice: 70000,
      makkah: "SAFWA AL MIAD / SIMILAR",
      madinah: "RABWA TUL SAFWA",
      transport: "SHARING",
      outbound: { date: "20 Dec", flight: "XY586", from: "SKT", to: "JED", dep: "12:10", arr: "16:50" },
      inbound: { date: "03 Jan", flight: "XY587", from: "JED", to: "SKT", dep: "04:15", arr: "11:20" },
    },
    "UG-100772": {
      code: "UG-100772",
      airline: "XY-Flynas",
      route: "SKT → JED → SKT",
      dates: "20 Dec – 03 Jan",
      days: 15,
      pnr: "48QWMR",
      defaultRoomType: "Sharing",
      defaultAdultPrice: 247500,
      childPrice: 227000,
      infantPrice: 70000,
      makkah: "DIWAN BAIT / MELLA 2",
      madinah: "KARAM GOLDEN / SIMILAR",
      transport: "SHARING",
      outbound: { date: "20 Dec", flight: "XY586", from: "SKT", to: "JED", dep: "12:10", arr: "16:50" },
      inbound: { date: "03 Jan", flight: "XY587", from: "JED", to: "SKT", dep: "04:15", arr: "11:20" },
    },
    "UG-100773": {
      code: "UG-100773",
      airline: "XY-Flynas",
      route: "SKT → JED → SKT",
      dates: "20 Dec – 03 Jan",
      days: 15,
      pnr: "48QWMR",
      defaultRoomType: "Sharing",
      defaultAdultPrice: 262000,
      childPrice: 227000,
      infantPrice: 70000,
      makkah: "AREEJ AL ZAHBI / SIMILAR",
      madinah: "BURJ MUKHTARA / SIMILAR",
      transport: "SHARING",
      outbound: { date: "20 Dec", flight: "XY586", from: "SKT", to: "JED", dep: "12:10", arr: "16:50" },
      inbound: { date: "03 Jan", flight: "XY587", from: "JED", to: "SKT", dep: "04:15", arr: "11:20" },
    },
    "UG-100774": {
      code: "UG-100774",
      airline: "9P-FlyJinnah",
      route: "LHE → JED → LHE",
      dates: "19 Dec – 08 Jan",
      days: 21,
      pnr: "7LKP2A",
      defaultRoomType: "Triple",
      defaultAdultPrice: 255500,
      childPrice: 210000,
      infantPrice: 70000,
      makkah: "SAFWA AL MIAD / SIMILAR",
      madinah: "RABWA TUL SAFWA",
      transport: "SHARING",
      outbound: { date: "19 Dec", flight: "9P586", from: "LHE", to: "JED", dep: "17:30", arr: "21:45" },
      inbound: { date: "08 Jan", flight: "9P587", from: "JED", to: "LHE", dep: "22:45", arr: "05:35" },
    },
    "UG-100742": {
      code: "UG-100742",
      airline: "PK-PIA",
      route: "ISB → MED → JED → ISB",
      dates: "19 Jul – 02 Aug",
      days: 15,
      pnr: "PK9R4M",
      defaultRoomType: "Sharing",
      defaultAdultPrice: 282000,
      childPrice: 282000,
      infantPrice: 80500,
      makkah: "RUKAN AL ZAWIA / SIMILAR",
      madinah: "DIYAR SAFA / SIMILAR",
      transport: "SHARING",
      outbound: { date: "19 Jul", flight: "PK713", from: "ISB", to: "MED", dep: "02:20", arr: "05:20" },
      inbound: { date: "02 Aug", flight: "PK742", from: "JED", to: "ISB", dep: "02:30", arr: "10:00" },
    },
  };

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, Number(value) || 0));
  }

  function formatMoney(value) {
    return `PKR ${Number(value).toLocaleString("en-US")}`;
  }

  function formatUpperDate(dateText) {
    return String(dateText || "").trim().replace(/\s+/g, "-").toUpperCase();
  }

  function formatFlightCode(flight) {
    return String(flight || "").replace(/\s+/g, "");
  }

  function formatFlightNumber(flight) {
    const compact = formatFlightCode(flight);
    const match = compact.match(/^([A-Z0-9]*?[A-Z])(\d+)$/);
    return match ? `${match[1]} ${match[2]}` : compact;
  }

  function getAirlineShort(airline) {
    return String(airline || "").replace(/^[A-Za-z0-9]+-/, "");
  }

  function getSectorDisplay(route) {
    return String(route || "")
      .replaceAll("→", "-")
      .replace(/\s+/g, "");
  }

  function normalizeDate(value, fallback = "2026-12-14") {
    const match = String(value || "").match(/^(\d{4})-(\d{2})-(\d{2})/);
    if (!match) return fallback;
    return `${match[1]}-${match[2]}-${match[3]}`;
  }

  function toUSDate(isoDate) {
    const [year, month, day] = normalizeDate(isoDate).split("-");
    return `${month}/${day}/${year}`;
  }

  function resolveContext() {
    const params = new URLSearchParams(window.location.search);
    const requestedCode = params.get("package");
    const base = PACKAGES[requestedCode] || PACKAGES[DEFAULT_PACKAGE];
    const days = Math.max(1, Number(params.get("days")) || base.days);
    const nights = Math.max(1, Number(params.get("nights")) || days - 1);
    const adults = clamp(params.get("adults") || 1, 1, 9);
    const children = clamp(params.get("children") || 0, 0, 9);
    const infants = clamp(params.get("infants") || 0, 0, 9);
    const adultPrice =
      Number(params.get("adultPrice")) || Number(params.get("price")) || base.defaultAdultPrice;
    const childPrice = Number(params.get("childPrice")) || base.childPrice;
    const infantPrice = Number(params.get("infantPrice")) || base.infantPrice;
    const computedTotal = adults * adultPrice + children * childPrice + infants * infantPrice;
    const total = Number(params.get("total")) > 0 ? Number(params.get("total")) : computedTotal;
    const createdAt = params.get("createdAt") || "2026-12-14 15:28:55";
    const status = (params.get("status") || "paid").toLowerCase();
    const isConfirmed = status !== "released" && status !== "cancelled";

    return {
      airline: params.get("airline") || base.airline,
      route: params.get("route") || base.route,
      dates: params.get("dates") || base.dates,
      days,
      nights,
      adults,
      children,
      infants,
      seats: adults + children + infants,
      roomType: params.get("roomType") || base.defaultRoomType,
      adultPrice,
      childPrice,
      infantPrice,
      total,
      makkah: params.get("makkah") || base.makkah,
      madinah: params.get("madinah") || base.madinah,
      transport: params.get("transport") || base.transport,
      outbound: base.outbound,
      inbound: base.inbound,
      bookingId: params.get("bookingId") || "140",
      pnr: params.get("pnr") || base.pnr,
      createdAt,
      createdDate: normalizeDate(createdAt),
      status,
      isConfirmed,
    };
  }

  const context = resolveContext();
  const state = {
    context,
    passengers: [],
  };

  const dom = {};

  function cacheDom() {
    dom.desktopPassengers = document.querySelector("[data-tud-passengers-desktop]");
    dom.mobilePassengers = document.querySelector("[data-tud-passengers-mobile]");
  }

  function setText(selector, text) {
    document.querySelectorAll(selector).forEach((element) => {
      element.textContent = text;
    });
  }

  function getPassengerNameSummary() {
    const parts = [`${context.adults} Adult${context.adults === 1 ? "" : "s"}`];
    if (context.children > 0) {
      parts.push(`${context.children} Child${context.children === 1 ? "" : "ren"}`);
    }
    if (context.infants > 0) {
      parts.push(`${context.infants} Infant${context.infants === 1 ? "" : "s"}`);
    }
    return parts.join(" · ");
  }

  function renderSummary() {
    const sector = getSectorDisplay(context.route);
    const money = formatMoney(context.total);
    const passengerSummary = getPassengerNameSummary();

    setText("[data-tud-booking-id]", context.bookingId);
    setText("[data-tud-pnr]", context.pnr);
    setText("[data-tud-status-label]", context.isConfirmed ? "CONFIRMED" : "RELEASED");
    document.querySelectorAll(".tud-status-pill").forEach((pill) => {
      pill.classList.toggle("is-released", !context.isConfirmed);
    });
    setText("[data-tud-created-full]", context.createdAt);
    setText("[data-tud-created-date]", context.createdDate);
    setText(
      "[data-tud-mobile-hero-meta]",
      `${sector} · ${context.nights} Nights · ${money}`,
    );
    setText("[data-tud-route]", `${sector} · ${context.nights} Nights`);
    setText(
      "[data-tud-airline-pnr]",
      `${getAirlineShort(context.airline)} · ${context.pnr}`,
    );
    setText("[data-tud-travelers-seats]", `${passengerSummary} · ${context.seats} Seats`);
    setText("[data-tud-total]", money);
    setText("[data-tud-adults]", String(context.adults));
    setText("[data-tud-children]", String(context.children));
    setText("[data-tud-infants]", String(context.infants));
    setText("[data-tud-seats]", String(context.seats));
    setText("[data-tud-assigned-seats]", `${context.seats} Assigned Seats`);
    setText("[data-tud-adult-price]", formatMoney(context.adultPrice));
    setText("[data-tud-child-price]", formatMoney(context.childPrice));
    setText("[data-tud-infant-price]", formatMoney(context.infantPrice));
    setText("[data-tud-makkah]", context.makkah);
    setText("[data-tud-madinah]", context.madinah);
    setText("[data-tud-transport]", context.transport.toLowerCase());
    setText("[data-tud-room-type]", context.roomType);

    const outbound = context.outbound;
    setText("[data-tud-ob-date-short]", formatUpperDate(outbound.date));
    setText("[data-tud-ob-flight-code]", formatFlightCode(outbound.flight));
    setText("[data-tud-ob-flight-number]", formatFlightNumber(outbound.flight));
    setText("[data-tud-ob-from]", outbound.from);
    setText("[data-tud-ob-to]", outbound.to);
    setText("[data-tud-ob-dep]", outbound.dep);
    setText("[data-tud-ob-arr]", outbound.arr);
    setText("[data-tud-ob-route]", `${outbound.from}-${outbound.to}`);

    const inbound = context.inbound;
    setText("[data-tud-ib-date-short]", formatUpperDate(inbound.date));
    setText("[data-tud-ib-flight-code]", formatFlightCode(inbound.flight));
    setText("[data-tud-ib-flight-number]", formatFlightNumber(inbound.flight));
    setText("[data-tud-ib-from]", inbound.from);
    setText("[data-tud-ib-to]", inbound.to);
    setText("[data-tud-ib-dep]", inbound.dep);
    setText("[data-tud-ib-arr]", inbound.arr);
    setText("[data-tud-ib-route]", `${inbound.from}-${inbound.to}`);
  }

  function getPassengerTypes() {
    return [
      ...Array(context.adults).fill("Adult"),
      ...Array(context.children).fill("Child"),
      ...Array(context.infants).fill("Infant"),
    ];
  }

  function initializePassengers() {
    const holdDate = toUSDate(context.createdDate);
    state.passengers = getPassengerTypes().map((type, index) => ({
      index,
      id: String(37306 + index),
      type,
      holdDate,
      dob: holdDate,
      doe: holdDate,
    }));
  }

  function desktopPassengerMarkup(passenger) {
    const { index, id, type, holdDate, dob, doe } = passenger;
    return `
      <tr class="tud-passenger-row tud-enter" data-passenger-index="${index}" style="animation-delay:${index * 50}ms">
        <td class="tud-passenger-id">${id}</td>
        <td>
          <input
            class="tud-table-input tud-table-input--date"
            type="text"
            value="${holdDate}"
            data-passenger-field="holdDate"
            aria-label="Hold date for passenger ${id}"
          />
        </td>
        <td>
          <input
            class="tud-table-input tud-table-input--name"
            type="text"
            placeholder="Name"
            data-passenger-field="name"
            aria-label="Name for passenger ${id}"
          />
        </td>
        <td>
          <input
            class="tud-table-input tud-table-input--name"
            type="text"
            placeholder="Surname"
            data-passenger-field="surname"
            aria-label="Surname for passenger ${id}"
          />
        </td>
        <td>
          <input
            class="tud-table-input tud-table-input--age"
            type="text"
            placeholder="${type} age"
            data-passenger-field="age"
            aria-label="${type} age for passenger ${id}"
          />
        </td>
        <td>
          <input
            class="tud-table-input tud-table-input--date"
            type="text"
            value="${dob}"
            data-passenger-field="dob"
            aria-label="Date of birth for passenger ${id}"
          />
        </td>
        <td>
          <input
            class="tud-table-input tud-table-input--passport"
            type="text"
            placeholder="Passport"
            data-passenger-field="passport"
            aria-label="Passport number for passenger ${id}"
          />
        </td>
        <td>
          <input
            class="tud-table-input tud-table-input--date"
            type="text"
            value="${doe}"
            data-passenger-field="doe"
            aria-label="Passport expiry date for passenger ${id}"
          />
        </td>
        <td>
          <label class="tud-file-label">
            <input
              type="file"
              data-passenger-file="${index}"
              aria-label="Passport attachment for passenger ${id}"
            />
            <span data-passenger-file-label="${index}">Choose File</span>
          </label>
        </td>
        <td class="tud-align-right">
          <button
            class="tud-save-btn"
            type="button"
            data-passenger-save="${index}"
          >
            Save
          </button>
        </td>
      </tr>
    `;
  }

  function mobilePassengerMarkup(passenger) {
    const { index, id, type } = passenger;
    return `
      <article
        class="tud-card tud-card--tight tud-passenger-card tud-enter"
        data-passenger-index="${index}"
        style="animation-delay:${index * 50}ms"
      >
        <div class="tud-passenger-card__head">
          <h2>Passenger #${id} · Passport</h2>
          <i class="tud-beacon-dot" aria-hidden="true"></i>
        </div>
        <div class="tud-passenger-grid">
          <input
            class="tud-input"
            type="text"
            placeholder="Name"
            data-passenger-field="name"
            aria-label="Name for passenger ${id}"
          />
          <input
            class="tud-input"
            type="text"
            placeholder="Surname"
            data-passenger-field="surname"
            aria-label="Surname for passenger ${id}"
          />
          <input
            class="tud-input tud-input--mono"
            type="text"
            placeholder="Passport No"
            data-passenger-field="passport"
            aria-label="Passport number for passenger ${id}"
          />
          <input
            class="tud-input"
            type="text"
            placeholder="${type} age"
            data-passenger-field="age"
            aria-label="${type} age for passenger ${id}"
          />
        </div>
        <button
          class="tud-save-btn tud-save-btn--full"
          type="button"
          data-passenger-save="${index}"
        >
          Save Passenger Details
        </button>
      </article>
    `;
  }

  function renderPassengers() {
    initializePassengers();
    dom.desktopPassengers.innerHTML = state.passengers
      .map(desktopPassengerMarkup)
      .join("");
    dom.mobilePassengers.innerHTML = state.passengers
      .map(mobilePassengerMarkup)
      .join("");
  }

  function bindEvents() {
    document.addEventListener("input", (event) => {
      const input = event.target.closest("[data-passenger-field]");
      if (!input) return;
      const passenger = input.closest("[data-passenger-index]");
      if (!passenger) return;
      const index = passenger.dataset.passengerIndex;
      const field = input.dataset.passengerField;
      document
        .querySelectorAll(
          `[data-passenger-index="${index}"] [data-passenger-field="${field}"]`,
        )
        .forEach((otherInput) => {
          if (otherInput !== input && otherInput.value !== input.value) {
            otherInput.value = input.value;
          }
        });
    });

    document.addEventListener("change", (event) => {
      const fileInput = event.target.closest("[data-passenger-file]");
      if (!fileInput) return;
      const index = fileInput.dataset.passengerFile;
      const label = document.querySelector(`[data-passenger-file-label="${index}"]`);
      const file = fileInput.files?.[0];
      if (!label || !file) return;
      const shortName = file.name.length > 16 ? `${file.name.slice(0, 13)}…` : file.name;
      label.textContent = shortName;
    });

    document.addEventListener("click", (event) => {
      const button = event.target.closest("[data-passenger-save]");
      if (!button) return;
      const index = button.dataset.passengerSave;
      document.querySelectorAll(`[data-passenger-save="${index}"]`).forEach((saveButton) => {
        saveButton.classList.add("is-saved");
        saveButton.textContent = saveButton.classList.contains("tud-save-btn--full")
          ? "Passport Saved ✓"
          : "Saved ✓";
      });
    });
  }

  function init() {
    cacheDom();
    renderSummary();
    renderPassengers();
    bindEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
