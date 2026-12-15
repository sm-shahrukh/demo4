(() => {
  "use strict";

  const DEFAULT_PACKAGE = "UG-100772";

  const PACKAGES = {
    "UG-100771": {
      code: "UG-100771",
      airline: "XY-Flynas",
      route: "SKT → JED → SKT",
      sector: "SKT-JED",
      dates: "20 Dec – 03 Jan",
      days: 15,
      month: "Dec",
      outbound: { date: "20 Dec", time: "12:10 – 16:50" },
      inbound: { date: "03 Jan", time: "04:15 – 11:20" },
      makkah: "SAFWA AL MIAD / SIMILAR",
      madinah: "RABWA TUL SAFWA",
      transport: "SHARING",
      childPrice: 227000,
      infantPrice: 70000,
      roomTypes: [
        { name: "Sharing", price: 223000 },
        { name: "Quad", price: 227500 },
        { name: "Triple", price: 235500 },
        { name: "Double", price: 251500 },
      ],
    },
    "UG-100772": {
      code: "UG-100772",
      airline: "XY-Flynas",
      route: "SKT → JED → SKT",
      sector: "SKT-JED",
      dates: "20 Dec – 03 Jan",
      days: 15,
      month: "Dec",
      outbound: { date: "20 Dec", time: "12:10 – 16:50" },
      inbound: { date: "03 Jan", time: "04:15 – 11:20" },
      makkah: "DIWAN BAIT / MELLA 2",
      madinah: "KARAM GOLDEN / SIMILAR",
      transport: "SHARING",
      childPrice: 227000,
      infantPrice: 70000,
      roomTypes: [
        { name: "Sharing", price: 247500 },
        { name: "Quad", price: 253500 },
        { name: "Triple", price: 265500 },
        { name: "Double", price: 296000 },
      ],
    },
    "UG-100773": {
      code: "UG-100773",
      airline: "XY-Flynas",
      route: "SKT → JED → SKT",
      sector: "SKT-JED",
      dates: "20 Dec – 03 Jan",
      days: 15,
      month: "Dec",
      outbound: { date: "20 Dec", time: "12:10 – 16:50" },
      inbound: { date: "03 Jan", time: "04:15 – 11:20" },
      makkah: "AREEJ AL ZAHBI / SIMILAR",
      madinah: "BURJ MUKHTARA / SIMILAR",
      transport: "SHARING",
      childPrice: 227000,
      infantPrice: 70000,
      roomTypes: [
        { name: "Sharing", price: 262000 },
        { name: "Quad", price: 269500 },
        { name: "Triple", price: 283500 },
        { name: "Double", price: 322500 },
      ],
    },
    "UG-100774": {
      code: "UG-100774",
      airline: "9P-FlyJinnah",
      route: "LHE → JED → LHE",
      sector: "LHE-JED",
      dates: "19 Dec – 08 Jan",
      days: 21,
      month: "Dec",
      outbound: { date: "19 Dec", time: "17:30 – 21:45" },
      inbound: { date: "08 Jan", time: "22:45 – 05:35" },
      makkah: "SAFWA AL MIAD / SIMILAR",
      madinah: "RABWA TUL SAFWA",
      transport: "SHARING",
      childPrice: 210000,
      infantPrice: 70000,
      roomTypes: [{ name: "Triple", price: 255500 }],
    },
    "UG-100742": {
      code: "UG-100742",
      airline: "PK-PIA",
      route: "ISB → MED → JED → ISB",
      sector: "ISB-MED",
      dates: "19 Jul – 02 Aug",
      days: 15,
      month: "Jul",
      outbound: { date: "19 Jul", time: "02:20 – 05:20" },
      inbound: { date: "02 Aug", time: "02:30 – 10:00" },
      makkah: "RUKAN AL ZAWIA / SIMILAR",
      madinah: "DIYAR SAFA / SIMILAR",
      transport: "SHARING",
      childPrice: 282000,
      infantPrice: 80500,
      roomTypes: [{ name: "Sharing", price: 282000 }],
    },
  };

  const LIMITS = {
    adults: { min: 1, max: 9 },
    children: { min: 0, max: 9 },
    infants: { min: 0, max: 9 },
  };

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, Number(value) || 0));
  }

  function resolvePackage() {
    const params = new URLSearchParams(window.location.search);
    const requestedCode = params.get("package");
    const base = PACKAGES[requestedCode] || PACKAGES[DEFAULT_PACKAGE];

    return {
      params,
      data: {
        ...base,
        airline: params.get("airline") || base.airline,
        route: params.get("route") || base.route,
        dates: params.get("dates") || base.dates,
        days: Math.max(1, Number(params.get("days")) || base.days),
        makkah: params.get("makkah") || base.makkah,
        madinah: params.get("madinah") || base.madinah,
        transport: params.get("transport") || base.transport,
        sector: params.get("sector") || base.sector,
        month: params.get("month") || base.month,
      },
    };
  }

  const resolved = resolvePackage();
  const packageData = resolved.data;

  const state = {
    package: packageData,
    nights: Math.max(1, packageData.days - 1),
    roomTypes: packageData.roomTypes,
    roomType: resolved.params.get("roomType") || packageData.roomTypes[0].name,
    counts: {
      adults: clamp(resolved.params.get("adults") || 1, LIMITS.adults.min, LIMITS.adults.max),
      children: clamp(
        resolved.params.get("children") || 0,
        LIMITS.children.min,
        LIMITS.children.max,
      ),
      infants: clamp(
        resolved.params.get("infants") || 0,
        LIMITS.infants.min,
        LIMITS.infants.max,
      ),
    },
    paymentMethod: resolved.params.get("paymentMethod") === "branch" ? "branch" : "card",
    remarks: resolved.params.get("remarks") || "",
    termsAccepted: true,
  };

  if (!state.roomTypes.some((type) => type.name === state.roomType)) {
    state.roomType = state.roomTypes[0].name;
  }

  const dom = {};

  function cacheDom() {
    dom.packageSelects = [...document.querySelectorAll("[data-ub-package-type]")];
    dom.countDisplays = [...document.querySelectorAll("[data-ub-count]")];
    dom.adjButtons = [...document.querySelectorAll("[data-ub-adj]")];
    dom.remarksFields = [...document.querySelectorAll("[data-ub-remarks]")];
    dom.paymentInputs = [...document.querySelectorAll("[data-ub-payment]")];
    dom.paymentCards = [...document.querySelectorAll("[data-ub-payment-card]")];
    dom.terms = document.querySelector("[data-ub-terms]");
    dom.payButtons = [...document.querySelectorAll("[data-ub-pay]")];
  }

  function formatMoney(value) {
    return `PKR ${Number(value).toLocaleString("en-US")}`;
  }

  function setText(selector, text) {
    document.querySelectorAll(selector).forEach((element) => {
      element.textContent = text;
    });
  }

  function getSectorDisplay() {
    return state.package.route.replaceAll("→", "-").replace(/\s+/g, "");
  }

  function getAirlineShort() {
    return state.package.airline.replace(/^[A-Za-z0-9]+-/, "");
  }

  function getShortDates() {
    return state.package.dates.replace(/ ([A-Za-z]{3})/g, "-$1");
  }

  function getDepartureText() {
    return `${state.package.outbound.date.replace(" ", "-")} · ${state.package.outbound.time}`;
  }

  function getReturnText() {
    return `${state.package.inbound.date.replace(" ", "-")} · ${state.package.inbound.time}`;
  }

  function getSelectedRoomType() {
    return state.roomTypes.find((type) => type.name === state.roomType) || state.roomTypes[0];
  }

  function getTotal() {
    const room = getSelectedRoomType();
    return (
      state.counts.adults * room.price +
      state.counts.children * state.package.childPrice +
      state.counts.infants * state.package.infantPrice
    );
  }

  function getTravelerSummary() {
    const { adults, children, infants } = state.counts;
    return `${adults} Adult${adults === 1 ? "" : "s"} · ${children} Children · ${infants} Infants`;
  }

  function getMobileTravelerSummary() {
    const { adults, children, infants } = state.counts;
    const parts = [`${adults} Adult${adults === 1 ? "" : "s"}`];
    if (children > 0) parts.push(`${children} Child${children === 1 ? "" : "ren"}`);
    if (infants > 0) parts.push(`${infants} Infant${infants === 1 ? "" : "s"}`);
    return `${getShortDates()} · ${parts.join(" · ")}`;
  }

  function populatePackageTypes() {
    const options = state.roomTypes
      .map(
        (type) =>
          `<option value="${type.name}">${type.name} (Adult ${formatMoney(type.price)})</option>`,
      )
      .join("");
    dom.packageSelects.forEach((select) => {
      select.innerHTML = options;
      select.value = state.roomType;
    });
  }

  function renderCounters() {
    dom.countDisplays.forEach((display) => {
      const key = display.dataset.ubCount;
      display.textContent = String(state.counts[key]);
    });
    dom.adjButtons.forEach((button) => {
      const [key, deltaRaw] = button.dataset.ubAdj.split("|");
      const delta = Number(deltaRaw);
      const limits = LIMITS[key];
      button.disabled =
        (delta < 0 && state.counts[key] <= limits.min) ||
        (delta > 0 && state.counts[key] >= limits.max);
    });
  }

  function renderPricing() {
    const room = getSelectedRoomType();
    const total = formatMoney(getTotal());

    setText("[data-ub-adult-price]", formatMoney(room.price));
    setText("[data-ub-child-price]", formatMoney(state.package.childPrice));
    setText("[data-ub-infant-price]", formatMoney(state.package.infantPrice));
    setText("[data-ub-total]", total);
    setText("[data-ub-summary-type]", room.name);
    setText("[data-ub-summary-pax]", getTravelerSummary());
    setText("[data-ub-type-pill]", room.name.toUpperCase());
    setText("[data-ub-mobile-travelers]", getMobileTravelerSummary());

    const payLabel = document.querySelector("[data-ub-pay-label]");
    if (payLabel) payLabel.textContent = `Pay ${total} & Continue`;
  }

  function renderPackageSummary() {
    const sector = getSectorDisplay();
    const airlineShort = getAirlineShort();

    setText("[data-ub-mobile-hero-meta]", `${sector} · ${state.nights} Nights · ${airlineShort}`);
    setText("[data-ub-step-meta]", `${sector} · ${state.nights} Nights`);
    setText(
      "[data-ub-mobile-hotels]",
      `Makkah: ${state.package.makkah} · Madinah: ${state.package.madinah}`,
    );
    setText("[data-ub-summary-head-meta]", `${state.nights} Nights · ${airlineShort}`);
    setText("[data-ub-sector]", sector);
    setText("[data-ub-departure]", getDepartureText());
    setText("[data-ub-return]", getReturnText());
    setText("[data-ub-makkah]", state.package.makkah);
    setText("[data-ub-madinah]", state.package.madinah);
    setText("[data-ub-transport]", state.package.transport);
  }

  function setPaymentMethod(method) {
    state.paymentMethod = method === "branch" ? "branch" : "card";
    dom.paymentInputs.forEach((input) => {
      input.checked = input.value === state.paymentMethod;
    });
    dom.paymentCards.forEach((card) => {
      card.classList.toggle("is-active", card.dataset.ubPaymentCard === state.paymentMethod);
    });
  }

  function syncPayButtons() {
    dom.payButtons.forEach((button) => {
      button.disabled = !state.termsAccepted;
    });
  }

  function buildPaymentUrl() {
    const room = getSelectedRoomType();
    const params = new URLSearchParams({
      package: state.package.code,
      airline: state.package.airline,
      route: state.package.route,
      dates: state.package.dates,
      days: String(state.package.days),
      nights: String(state.nights),
      sector: state.package.sector,
      month: state.package.month,
      makkah: state.package.makkah,
      madinah: state.package.madinah,
      transport: state.package.transport,
      roomType: room.name,
      price: String(room.price),
      adultPrice: String(room.price),
      childPrice: String(state.package.childPrice),
      infantPrice: String(state.package.infantPrice),
      adults: String(state.counts.adults),
      children: String(state.counts.children),
      infants: String(state.counts.infants),
      total: String(getTotal()),
      paymentMethod: state.paymentMethod,
    });
    if (state.remarks.trim()) params.set("remarks", state.remarks.trim());
    return `umrah-payment-loading.html?${params.toString()}`;
  }

  function renderAll() {
    renderCounters();
    renderPricing();
    syncPayButtons();
  }

  function bindEvents() {
    dom.packageSelects.forEach((select) => {
      select.addEventListener("change", () => {
        state.roomType = select.value;
        dom.packageSelects.forEach((otherSelect) => {
          if (otherSelect !== select) otherSelect.value = state.roomType;
        });
        renderAll();
      });
    });

    dom.adjButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const [key, deltaRaw] = button.dataset.ubAdj.split("|");
        const delta = Number(deltaRaw);
        const limits = LIMITS[key];
        state.counts[key] = clamp(state.counts[key] + delta, limits.min, limits.max);
        renderAll();
      });
    });

    dom.remarksFields.forEach((field) => {
      field.value = state.remarks;
      field.addEventListener("input", () => {
        state.remarks = field.value;
        dom.remarksFields.forEach((otherField) => {
          if (otherField !== field) otherField.value = state.remarks;
        });
      });
    });

    dom.paymentInputs.forEach((input) => {
      input.addEventListener("change", () => setPaymentMethod(input.value));
    });

    if (dom.terms) {
      dom.terms.checked = state.termsAccepted;
      dom.terms.addEventListener("change", () => {
        state.termsAccepted = dom.terms.checked;
        syncPayButtons();
      });
    }

    dom.payButtons.forEach((button) => {
      button.addEventListener("click", () => {
        if (!state.termsAccepted) return;
        window.location.assign(buildPaymentUrl());
      });
    });
  }

  function init() {
    cacheDom();
    populatePackageTypes();
    renderPackageSummary();
    setPaymentMethod(state.paymentMethod);
    bindEvents();
    renderAll();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
