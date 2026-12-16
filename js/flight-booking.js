(() => {
  "use strict";

  const MONTHS_SHORT = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const MONTHS_INDEX = {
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
  const KNOWN_AIRPORTS = {
    ISB: "Islamabad",
    DXB: "Dubai",
    JED: "Jeddah",
    IST: "Istanbul",
    KHI: "Karachi",
    LHE: "Lahore",
    DOH: "Doha",
    MLE: "Maldives",
  };

  const AIRLINE_LOGOS = {
    emirates: `<svg viewBox="0 0 36 36" aria-hidden="true"><rect width="36" height="36" rx="7" fill="#D71921"></rect><path d="M8 22 C11 13, 18 11, 27 12 C22 15, 21 19, 26 22 C20 22, 16 19, 13 22 Z" fill="#FFFFFF"></path><circle cx="26" cy="10" r="2" fill="#F5B700"></circle></svg>`,
    flydubai: `<svg viewBox="0 0 36 36" aria-hidden="true"><rect width="36" height="36" rx="7" fill="#0073CF"></rect><path d="M7 24 L26 11 L21 24 Z" fill="#F58220"></path><circle cx="13" cy="13" r="3" fill="#FFFFFF"></circle></svg>`,
    qatar: `<svg viewBox="0 0 36 36" aria-hidden="true"><rect width="36" height="36" rx="7" fill="#5C0632"></rect><path d="M12 26 C12 18, 17 13, 25 10 C22 15, 22 20, 26 26 Z" fill="#FFFFFF"></path><path d="M18 11 L26 7" stroke="#F5B700" stroke-width="2" stroke-linecap="round"></path></svg>`,
    saudia: `<svg viewBox="0 0 36 36" aria-hidden="true"><rect width="36" height="36" rx="7" fill="#006C35"></rect><path d="M10 24 L26 12 M18 9 L18 25" stroke="#F5B700" stroke-width="2.2" stroke-linecap="round"></path></svg>`,
    turkish: `<svg viewBox="0 0 36 36" aria-hidden="true"><rect width="36" height="36" rx="7" fill="#C8102E"></rect><circle cx="18" cy="18" r="9" fill="none" stroke="#FFFFFF" stroke-width="2"></circle><path d="M12 19 L25 14 L19 22 Z" fill="#FFFFFF"></path></svg>`,
  };

  const FLIGHT_VIEWS = {
    ek: {
      key: "ek",
      title: "Emirates EK 613",
      airlineLabel: "Emirates",
      logoKey: "emirates",
      fromTerminal: "T1",
      toTerminal: "T3",
      outTime: "08:30",
      inTime: "11:10",
      duration: "3h 40m",
      checked: "30 kg Checked",
      cabinBag: "7 kg Cabin",
      meal: "Hot Meal Incl.",
      aircraft: "Boeing 777",
      mobileBaggage: "30 kg + 7 kg",
      defaultFrom: ["ISB", "Islamabad"],
      defaultTo: ["DXB", "Dubai"],
      fallbackPrice: 84500,
    },
    rt: {
      key: "rt",
      title: "flydubai FZ 338 + QR 632",
      airlineLabel: "flydubai and Qatar Airways",
      logoKey: "flydubai",
      fromTerminal: "T1",
      toTerminal: "T2",
      outTime: "12:00",
      inTime: "14:40",
      duration: "3h 40m",
      checked: "20 kg Checked",
      cabinBag: "7 kg Cabin",
      meal: "Meal Incl.",
      aircraft: "Boeing 737 MAX 8",
      mobileBaggage: "20 kg + 7 kg",
      defaultFrom: ["ISB", "Islamabad"],
      defaultTo: ["DXB", "Dubai"],
      fallbackPrice: 147800,
    },
    mc: {
      key: "mc",
      title: "Multi-city · 3 Segments",
      airlineLabel: "Emirates, Qatar Airways and Turkish Airlines",
      logoKey: "emirates",
      fromTerminal: "T1",
      toTerminal: "T1",
      outTime: "08:30",
      inTime: "23:45",
      duration: "3 Segments",
      checked: "30 kg all legs",
      cabinBag: "7 kg Cabin",
      meal: "Hot Meals Incl.",
      aircraft: "3 Airlines",
      mobileBaggage: "30 kg + 7 kg",
      defaultFrom: ["ISB", "Islamabad"],
      defaultTo: ["IST", "Istanbul"],
      fallbackPrice: 218400,
    },
    sv: {
      key: "sv",
      title: "Saudia SV 723",
      airlineLabel: "Saudia",
      logoKey: "saudia",
      fromTerminal: "T1",
      toTerminal: "T1",
      outTime: "14:15",
      inTime: "18:10",
      duration: "4h 55m",
      checked: "40 kg Checked",
      cabinBag: "7 kg Cabin",
      meal: "Zamzam + Meal",
      aircraft: "Boeing 787-9",
      mobileBaggage: "40 kg + 7 kg",
      defaultFrom: ["ISB", "Islamabad"],
      defaultTo: ["JED", "Jeddah"],
      fallbackPrice: 112400,
    },
  };

  const DEMO_ADULT_VALUES = {
    title: "Mr",
    first: "Ali",
    last: "Khan",
    dob: "15/02/1990",
    nationality: "Pakistan",
    passport: "AB1234561",
    expiry: "14/02/2030",
    frequent: "EK-90481203",
    dietary: "Halal (MOML)",
  };

  const DEMO_CHILD_VALUES = {
    title: "Miss",
    first: "Ayesha",
    last: "Khan",
    dob: "14/06/2018",
    passport: "CD9876542",
    expiry: "10/08/2029",
  };

  const BLANK_ADULT_VALUES = {
    title: "Mr",
    first: "",
    last: "",
    dob: "",
    nationality: "Pakistan",
    passport: "",
    expiry: "",
    frequent: "",
    dietary: "Halal (MOML)",
  };

  const state = {
    context: null,
    flight: null,
    fare: null,
    passengers: [],
    secondsRemaining: 1200,
    timerId: 0,
  };

  const dom = {};

  function pad2(value) {
    return String(value).padStart(2, "0");
  }

  function toISO(date) {
    return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
  }

  function parseDate(value, fallbackISO) {
    const raw = String(value || "").trim();
    const iso = raw.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (iso) {
      const date = new Date(Number(iso[1]), Number(iso[2]) - 1, Number(iso[3]));
      if (
        date.getFullYear() === Number(iso[1]) &&
        date.getMonth() === Number(iso[2]) - 1 &&
        date.getDate() === Number(iso[3])
      ) {
        return date;
      }
    }
    const display = raw.match(
      /\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+(\d{1,2})(?:,?\s*(\d{4}))?/i,
    );
    if (display) {
      const month = MONTHS_INDEX[display[1].slice(0, 3).toLowerCase()];
      const date = new Date(
        Number(display[3]) || 2026,
        month,
        Number(display[2]),
      );
      if (!Number.isNaN(date.getTime())) return date;
    }
    const fallbackParts = fallbackISO.split("-").map(Number);
    return new Date(fallbackParts[0], fallbackParts[1] - 1, fallbackParts[2]);
  }

  function formatFlightDate(date) {
    return `${pad2(date.getDate())} ${MONTHS_SHORT[date.getMonth()]} ${date.getFullYear()}`;
  }

  function parseSlashDate(value) {
    const match = String(value || "")
      .trim()
      .match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    if (!match) return null;
    const day = Number(match[1]);
    const month = Number(match[2]) - 1;
    const year = Number(match[3]);
    const date = new Date(year, month, day);
    if (
      date.getFullYear() !== year ||
      date.getMonth() !== month ||
      date.getDate() !== day
    ) {
      return null;
    }
    return date;
  }

  function parseAirport(value, fallbackCode, fallbackCity) {
    const raw = String(value || "").trim();
    const parenthesized = raw.match(/\(([A-Za-z]{3})\)/);
    const trailingUpper = raw.match(/\b([A-Z]{3})\s*$/);
    const rawCode =
      parenthesized?.[1] ||
      trailingUpper?.[1] ||
      (raw.length === 3 ? raw : "") ||
      fallbackCode;
    const code = rawCode.toUpperCase();
    const withoutCode = raw
      .replace(/\([^)]*\)/g, "")
      .replace(/\b[A-Z]{3}\s*$/, "")
      .trim();
    const city =
      withoutCode && withoutCode.toUpperCase() !== code
        ? withoutCode
        : KNOWN_AIRPORTS[code] || fallbackCity;
    return { city, code };
  }

  function normalizeTrip(value) {
    const key = String(value || "")
      .trim()
      .toLowerCase()
      .replace(/[\s_-]/g, "");
    if (key === "roundtrip") return "roundtrip";
    if (key === "multicity") return "multicity";
    return "oneway";
  }

  function resolveFlightKey(params) {
    const id = String(params.get("flightId") || "").toLowerCase();
    if (FLIGHT_VIEWS[id]) return id;
    const label = String(params.get("flight") || "").toUpperCase();
    if (label.includes("FZ") || label.includes("QR")) return "rt";
    if (label.includes("MULTI") || label.includes("DOH")) return "mc";
    if (label.includes("SV") || label.includes("SAUDIA")) return "sv";
    return "ek";
  }

  function parseContext() {
    const params = new URLSearchParams(window.location.search);
    const hasContext = [...params.keys()].length > 0;
    const flightKey = resolveFlightKey(params);
    const travelersRaw =
      params.get("travelers") || params.get("travellers") || "";
    const travelersMatch = travelersRaw.match(/\d+/);
    const travelersCount = hasContext
      ? Math.max(1, Math.min(9, travelersMatch ? Number(travelersMatch[0]) : 1))
      : 2;
    return {
      params,
      hasContext,
      flightKey,
      from: parseAirport(params.get("from"), "ISB", "Islamabad"),
      to: parseAirport(params.get("to"), "DXB", "Dubai"),
      depart: parseDate(
        params.get("depart") || params.get("date"),
        "2026-11-24",
      ),
      returnDate: parseDate(params.get("return"), "2026-12-01"),
      travelersCount,
      cabin: (params.get("cabin") || "Economy").trim() || "Economy",
      trip: normalizeTrip(params.get("trip") || "oneway"),
      packageName: (params.get("package") || "Economy Saver").trim(),
      priceParam: Number(params.get("price")) || 0,
      baseParam: Number(params.get("base")) || 0,
      taxParam: Number(params.get("tax")) || 0,
      unitPriceParam: Number(params.get("unitPrice")) || 0,
    };
  }

  function resolveFlight(context) {
    const view = FLIGHT_VIEWS[context.flightKey] || FLIGHT_VIEWS.ek;
    let from = context.from;
    let to = context.to;

    if (!context.hasContext) {
      from = parseAirport("", view.defaultFrom[0], view.defaultFrom[1]);
      to = parseAirport("", view.defaultTo[0], view.defaultTo[1]);
    } else if (view.key === "mc") {
      from = parseAirport(
        context.params.get("from"),
        view.defaultFrom[0],
        view.defaultFrom[1],
      );
      to = { city: view.defaultTo[1], code: view.defaultTo[0] };
    } else if (view.key === "sv") {
      from = parseAirport(
        context.params.get("from"),
        view.defaultFrom[0],
        view.defaultFrom[1],
      );
      to = { city: view.defaultTo[1], code: view.defaultTo[0] };
    }

    return {
      ...view,
      from,
      to,
      outPlace: `${from.code} (${view.fromTerminal})`,
      inPlace: `${to.code} (${view.toTerminal})`,
      dateLabel: formatFlightDate(context.depart),
      destinationCity: to.city,
    };
  }

  function buildPassengers(context) {
    if (!context.hasContext) {
      return [
        {
          kind: "adult",
          number: 1,
          desktopTitle: "Traveller 1 · Adult (18+ years)",
          mobileTitle: "Traveller 1 · Adult (18+)",
          subtitle: "Primary passenger · Must match passport exactly",
          badgeTone: "navy",
          desktopStatus: "Passport verified",
          desktopStatusIcon: "badge",
          desktopStatusTone: "tint",
          mobileStatus: "Primary",
          mobileStatusIcon: "badge",
          mobileStatusTone: "tint",
          values: DEMO_ADULT_VALUES,
        },
        {
          kind: "child",
          number: 2,
          desktopTitle: "Traveller 2 · Child (8 years)",
          mobileTitle: "Traveller 2 · Child (8 yrs)",
          subtitle: "Accompanied minor · Child fare discount applied",
          badgeTone: "gold",
          desktopStatus: "Saved",
          desktopStatusIcon: "check_circle",
          desktopStatusTone: "navy",
          mobileStatus: "Saved",
          mobileStatusIcon: "check_circle",
          mobileStatusTone: "navy",
          values: DEMO_CHILD_VALUES,
        },
      ];
    }

    return Array.from({ length: context.travelersCount }, (_, index) => {
      const number = index + 1;
      return {
        kind: "adult",
        number,
        desktopTitle: `Traveller ${number} · Adult (18+ years)`,
        mobileTitle: `Traveller ${number} · Adult (18+)`,
        subtitle:
          index === 0
            ? "Primary passenger · Must match passport exactly"
            : `Passenger ${number} · Must match passport exactly`,
        badgeTone: index === 0 ? "navy" : "gold",
        desktopStatus: index === 0 ? "Passport verified" : "Passenger added",
        desktopStatusIcon: index === 0 ? "badge" : "check_circle",
        desktopStatusTone: index === 0 ? "tint" : "navy",
        mobileStatus: index === 0 ? "Primary" : `Traveller ${number}`,
        mobileStatusIcon: index === 0 ? "badge" : "check_circle",
        mobileStatusTone: index === 0 ? "tint" : "navy",
        values: index === 0 ? DEMO_ADULT_VALUES : BLANK_ADULT_VALUES,
      };
    });
  }

  function resolveFare(context, passengers) {
    if (!context.hasContext) {
      return {
        rows: [
          { label: "Adult (1 × 18+ yrs)", value: 74500 },
          { label: "Child (1 × 8 yrs)", value: 56000 },
          { label: "Airport taxes & surcharges", value: 18500 },
        ],
        base: 130500,
        tax: 18500,
        extra: 0,
        total: 149000,
        passengerSummary: "1 Adult + 1 Child",
      };
    }

    const count = passengers.length;
    const fallbackUnit =
      FLIGHT_VIEWS[context.flightKey]?.fallbackPrice || 84500;
    let total =
      context.priceParam ||
      (context.unitPriceParam ? context.unitPriceParam * count : 0);
    let tax = context.taxParam;
    let base = context.baseParam;

    if (!total) {
      total = (context.unitPriceParam || fallbackUnit) * count;
    }
    if (!tax && total) {
      tax = Math.round(total * 0.15);
    }
    if (!base && total) {
      base = Math.max(0, total - tax);
    }
    if (!tax) {
      tax = Math.max(0, total - base);
    }

    const extra = Math.max(0, total - base - tax);
    const rows = [
      {
        label: `Adult (${count} × 18+ yrs)`,
        value: base,
      },
      {
        label: "Airport taxes & surcharges",
        value: tax,
      },
    ];
    if (extra > 0) {
      rows.push({
        label: `${context.packageName} upgrade`,
        value: extra,
      });
    }

    return {
      rows,
      base,
      tax,
      extra,
      total,
      passengerSummary: `${count} Adult${count === 1 ? "" : "s"}`,
    };
  }

  function formatPKR(value) {
    return `PKR ${Math.round(Number(value) || 0).toLocaleString("en-US")}`;
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function cacheDom() {
    dom.desktopForm = document.querySelector('[data-fb-form="desktop"]');
    dom.mobileForm = document.querySelector('[data-fb-form="mobile"]');
    dom.travellerContainers = [
      ...document.querySelectorAll("[data-fb-travellers]"),
    ];
    dom.fareBreakdown = document.querySelector("[data-fb-fare-breakdown]");
    dom.liveStatus = document.querySelector("[data-fb-live-status]");
  }

  function setText(selector, text) {
    document.querySelectorAll(selector).forEach((element) => {
      element.textContent = text;
    });
  }

  function renderFareBreakdown() {
    if (!dom.fareBreakdown) return;
    dom.fareBreakdown.replaceChildren();

    state.fare.rows.forEach((row) => {
      const rowElement = document.createElement("div");
      rowElement.className = "fb-fare-row";
      const label = document.createElement("span");
      label.textContent = row.label;
      const value = document.createElement("span");
      value.textContent = formatPKR(row.value);
      rowElement.append(label, value);
      dom.fareBreakdown.append(rowElement);
    });

    const totalRow = document.createElement("div");
    totalRow.className = "fb-fare-total";
    const totalLabel = document.createElement("span");
    totalLabel.textContent = "Total payable";
    const totalValue = document.createElement("strong");
    totalValue.dataset.fbTotal = "";
    totalValue.textContent = formatPKR(state.fare.total);
    totalRow.append(totalLabel, totalValue);
    dom.fareBreakdown.append(totalRow);
  }

  function buildListingUrl() {
    if (!state.context.hasContext) return "Flight Listing.html";
    const params = new URLSearchParams();
    params.set(
      "from",
      `${state.context.from.city} (${state.context.from.code})`,
    );
    params.set("to", `${state.context.to.city} (${state.context.to.code})`);
    params.set("trip", state.context.trip);
    params.set("depart", toISO(state.context.depart));
    if (state.context.trip === "roundtrip") {
      params.set("return", toISO(state.context.returnDate));
    }
    params.set("travelers", String(state.context.travelersCount));
    params.set("cabin", state.context.cabin);
    return `Flight Listing.html?${params.toString()}`;
  }

  function renderSummary() {
    const flight = state.flight;
    const context = state.context;

    setText("[data-fb-flight-title]", flight.title);
    setText("[data-fb-flight-date]", flight.dateLabel);
    setText("[data-fb-out-time]", flight.outTime);
    setText("[data-fb-out-place]", flight.outPlace);
    setText("[data-fb-duration]", flight.duration);
    setText("[data-fb-in-time]", flight.inTime);
    setText("[data-fb-in-place]", flight.inPlace);
    setText("[data-fb-perk-checked]", flight.checked);
    setText("[data-fb-perk-cabin]", flight.cabinBag);
    setText("[data-fb-perk-meal]", flight.meal);
    setText("[data-fb-perk-aircraft]", flight.aircraft);
    setText("[data-fb-perk-mobile-baggage]", flight.mobileBaggage);
    setText("[data-fb-passenger-summary]", state.fare.passengerSummary);

    document.querySelectorAll("[data-fb-airline-mark]").forEach((mark) => {
      mark.innerHTML = AIRLINE_LOGOS[flight.logoKey] || AIRLINE_LOGOS.emirates;
      mark.setAttribute("aria-label", flight.airlineLabel);
    });

    const heroCopy = document.querySelector("[data-fb-hero-copy]");
    if (heroCopy) {
      heroCopy.textContent = `Step 2 of 4 · Enter passport details, contact info, and travel preferences for ${flight.destinationCity}.`;
    }

    const mobileEyebrow = document.querySelector("[data-fb-mobile-eyebrow]");
    if (mobileEyebrow) {
      mobileEyebrow.textContent = `STEP 2 OF 4 · ${flight.from.code} → ${flight.to.code}`;
    }

    const mobileCopy = document.querySelector("[data-fb-mobile-copy]");
    if (mobileCopy) {
      mobileCopy.textContent = context.hasContext
        ? `Enter passport details for ${context.travelersCount} traveller${context.travelersCount === 1 ? "" : "s"}.`
        : "Enter passport details for both travellers.";
    }

    renderFareBreakdown();
    setText("[data-fb-total]", formatPKR(state.fare.total));

    const listingUrl = buildListingUrl();
    document.querySelectorAll("[data-fb-back]").forEach((link) => {
      link.href = listingUrl;
    });

    if (dom.liveStatus) {
      dom.liveStatus.textContent = `${flight.title} loaded for ${state.passengers.length} traveller${state.passengers.length === 1 ? "" : "s"}.`;
    }
  }

  function selectOptions(options, selected) {
    return options
      .map(
        (option) =>
          `<option${option === selected ? " selected" : ""}>${escapeHtml(option)}</option>`,
      )
      .join("");
  }

  function fieldMarkup({
    id,
    key,
    desktopLabel,
    mobileLabel,
    icon = "",
    className = "",
    desktopOnly = false,
    required = false,
    control,
  }) {
    const iconMarkup = icon
      ? `<span class="material-symbols-outlined fb-label-icon" aria-hidden="true">${icon}</span>`
      : "";
    return `
      <label class="fb-field ${className}${desktopOnly ? " fb-field--desktop-only" : ""}" for="${id}">
        <span class="fb-field__label">
          ${iconMarkup}
          <span class="fb-label-desktop">${escapeHtml(desktopLabel)}</span>
          <span class="fb-label-mobile">${escapeHtml(mobileLabel || desktopLabel)}</span>
        </span>
        ${control}
      </label>
    `;
  }

  function inputControl({
    id,
    key,
    value,
    mono = false,
    required = false,
    type = "text",
    placeholder = "",
    autocomplete = "off",
    inputmode = "",
  }) {
    return `<input class="fb-input${mono ? " fb-mono" : ""}" id="${id}" name="${key}" type="${type}" value="${escapeHtml(value)}"${placeholder ? ` placeholder="${escapeHtml(placeholder)}"` : ""} autocomplete="${autocomplete}"${inputmode ? ` inputmode="${inputmode}"` : ""} data-fb-field="${key}"${required ? " data-fb-required required" : ""} />`;
  }

  function selectControl({ id, key, options, value }) {
    return `<select class="fb-input" id="${id}" name="${key}" data-fb-field="${key}">${selectOptions(options, value)}</select>`;
  }

  function buildTravellerMarkup(passenger, mode) {
    const prefix = `fb-${mode === "desktop" ? "d" : "m"}-t${passenger.number}`;
    const values = passenger.values;
    const isAdult = passenger.kind === "adult";
    const desktop = mode === "desktop";
    const fields = [];

    fields.push(
      fieldMarkup({
        id: `${prefix}-title`,
        key: "title",
        desktopLabel: "Title",
        mobileLabel: "Title",
        icon: isAdult && desktop ? "person" : "",
        className: "fb-field--title",
        desktopOnly: !isAdult,
        control: selectControl({
          id: `${prefix}-title`,
          key: "title",
          options: isAdult ? ["Mr", "Ms", "Mrs"] : ["Miss", "Master"],
          value: values.title,
        }),
      }),
      fieldMarkup({
        id: `${prefix}-first`,
        key: "first",
        desktopLabel: isAdult ? "First & middle name" : "First name",
        mobileLabel: "First name",
        className: "fb-field--first",
        required: true,
        control: inputControl({
          id: `${prefix}-first`,
          key: "first",
          value: values.first,
          required: true,
          placeholder: "Enter first name",
          autocomplete: passenger.number === 1 ? "given-name" : "off",
        }),
      }),
      fieldMarkup({
        id: `${prefix}-last`,
        key: "last",
        desktopLabel: "Last name",
        mobileLabel: "Last name",
        className: "fb-field--last",
        required: true,
        control: inputControl({
          id: `${prefix}-last`,
          key: "last",
          value: values.last,
          required: true,
          placeholder: "Enter last name",
          autocomplete: passenger.number === 1 ? "family-name" : "off",
        }),
      }),
      fieldMarkup({
        id: `${prefix}-dob`,
        key: "dob",
        desktopLabel: "Date of birth",
        mobileLabel: "Date of birth",
        icon: isAdult && desktop ? "cake" : "",
        className: "fb-field--dob",
        desktopOnly: !isAdult,
        required: true,
        control: inputControl({
          id: `${prefix}-dob`,
          key: "dob",
          value: values.dob,
          mono: true,
          required: true,
          placeholder: "DD/MM/YYYY",
          inputmode: "numeric",
        }),
      }),
    );

    if (isAdult) {
      fields.push(
        fieldMarkup({
          id: `${prefix}-nationality`,
          key: "nationality",
          desktopLabel: "Nationality",
          mobileLabel: "Nationality",
          icon: desktop ? "public" : "",
          className: "fb-field--nationality",
          control: selectControl({
            id: `${prefix}-nationality`,
            key: "nationality",
            options: ["Pakistan", "UAE", "United Kingdom"],
            value: values.nationality,
          }),
        }),
        fieldMarkup({
          id: `${prefix}-passport`,
          key: "passport",
          desktopLabel: "Passport number",
          mobileLabel: "Passport no.",
          icon: desktop ? "menu_book" : "",
          className: "fb-field--passport",
          required: true,
          control: inputControl({
            id: `${prefix}-passport`,
            key: "passport",
            value: values.passport,
            mono: true,
            required: true,
            placeholder: "Passport number",
            autocomplete: "off",
          }),
        }),
        fieldMarkup({
          id: `${prefix}-expiry`,
          key: "expiry",
          desktopLabel: "Passport expiry",
          mobileLabel: "Expiry date",
          icon: desktop ? "event" : "",
          className: "fb-field--expiry",
          required: true,
          control: inputControl({
            id: `${prefix}-expiry`,
            key: "expiry",
            value: values.expiry,
            mono: true,
            required: true,
            placeholder: "DD/MM/YYYY",
            inputmode: "numeric",
          }),
        }),
        fieldMarkup({
          id: `${prefix}-frequent`,
          key: "frequent",
          desktopLabel: "Skywards / Frequent flyer",
          mobileLabel: "Skywards / Frequent flyer",
          icon: "loyalty",
          desktopOnly: true,
          control: inputControl({
            id: `${prefix}-frequent`,
            key: "frequent",
            value: values.frequent,
            mono: true,
            placeholder: "Optional",
            autocomplete: "off",
          }),
        }),
        fieldMarkup({
          id: `${prefix}-dietary`,
          key: "dietary",
          desktopLabel: "Dietary preference",
          mobileLabel: "Dietary preference",
          icon: desktop ? "restaurant" : "",
          className: "fb-field--dietary",
          control: selectControl({
            id: `${prefix}-dietary`,
            key: "dietary",
            options: ["Halal (MOML)", "Vegetarian", "Standard"],
            value: values.dietary,
          }),
        }),
      );
    } else {
      fields.push(
        fieldMarkup({
          id: `${prefix}-passport`,
          key: "passport",
          desktopLabel: "Passport number",
          mobileLabel: "Passport no.",
          className: "fb-field--passport",
          required: true,
          control: inputControl({
            id: `${prefix}-passport`,
            key: "passport",
            value: values.passport,
            mono: true,
            required: true,
            placeholder: "Passport number",
            autocomplete: "off",
          }),
        }),
        fieldMarkup({
          id: `${prefix}-expiry`,
          key: "expiry",
          desktopLabel: "Passport expiry",
          mobileLabel: "Expiry date",
          className: "fb-field--expiry",
          required: true,
          control: inputControl({
            id: `${prefix}-expiry`,
            key: "expiry",
            value: values.expiry,
            mono: true,
            required: true,
            placeholder: "DD/MM/YYYY",
            inputmode: "numeric",
          }),
        }),
      );
    }

    const status = desktop
      ? {
          text: passenger.desktopStatus,
          icon: passenger.desktopStatusIcon,
          tone: passenger.desktopStatusTone,
        }
      : {
          text: passenger.mobileStatus,
          icon: passenger.mobileStatusIcon,
          tone: passenger.mobileStatusTone,
        };
    const title = desktop ? passenger.desktopTitle : passenger.mobileTitle;

    return `
      <section class="fb-card fb-traveller-card fb-traveller-card--${passenger.kind} fb-anim-enter" aria-label="${escapeHtml(title)}">
        <div class="fb-card__head">
          <div class="fb-card__title-wrap">
            <span class="fb-badge${passenger.badgeTone === "gold" ? " fb-badge--gold" : ""}">${pad2(passenger.number)}</span>
            <div>
              <h2 class="fb-card__title">${escapeHtml(title)}</h2>
              <span class="fb-card__subtitle">${escapeHtml(passenger.subtitle)}</span>
            </div>
          </div>
          <span class="fb-status${status.tone === "navy" ? " fb-status--navy" : ""}">
            <span class="material-symbols-outlined" aria-hidden="true">${status.icon}</span>
            <span>${escapeHtml(status.text)}</span>
          </span>
        </div>
        <div class="fb-traveller-grid">${fields.join("")}</div>
      </section>
    `;
  }

  function renderTravellers() {
    dom.travellerContainers.forEach((container) => {
      const form = container.closest("[data-fb-form]");
      const mode = form?.dataset.fbForm === "desktop" ? "desktop" : "mobile";
      container.innerHTML = state.passengers
        .map((passenger) => buildTravellerMarkup(passenger, mode))
        .join("");
    });
  }

  function buildSeatsUrl() {
    const context = state.context;
    const flight = state.flight;
    const params = new URLSearchParams();
    params.set("flight", flight.title);
    params.set("flightId", context.flightKey);
    params.set("trip", context.trip);
    params.set("from", `${state.context.from.city} (${context.from.code})`);
    params.set("to", `${flight.to.city} (${flight.to.code})`);
    params.set("depart", toISO(context.depart));
    if (context.trip === "roundtrip" || context.params.get("return")) {
      params.set("return", toISO(context.returnDate));
    }
    params.set("travelers", String(context.travelersCount));
    params.set("passengers", String(state.passengers.length));
    params.set("cabin", context.cabin);
    params.set("package", context.packageName);
    params.set("price", String(state.fare.total));
    params.set("base", String(state.fare.base));
    params.set("tax", String(state.fare.tax));
    params.set("step", "ancillary");
    return `flight-ancillary.html?${params.toString()}`;
  }

  function getActiveForm() {
    return window.matchMedia("(min-width: 1200px)").matches
      ? dom.desktopForm
      : dom.mobileForm;
  }

  function fieldMessage(field) {
    const key = field.dataset.fbField;
    if (key === "first" || key === "last") {
      return "Enter first and last names exactly as shown on the passport.";
    }
    if (key === "dob") return "Enter a valid date of birth for every traveller.";
    if (key === "passport") {
      return "Enter a valid passport number for every traveller.";
    }
    if (key === "expiry") {
      return "Enter a valid passport expiry date after the departure date.";
    }
    if (key === "email") return "Enter a valid e-ticket email address.";
    if (key === "phone") {
      return "Enter a valid WhatsApp / SMS phone number.";
    }
    if (key === "emergency") return "Enter an emergency contact.";
    return "Complete all required traveller details.";
  }

  function validateField(field) {
    const raw = field.value.trim();
    if (!raw) return false;
    if (field.dataset.fbField === "email") return field.checkValidity();
    if (field.dataset.fbField === "phone") {
      return raw.replace(/\D/g, "").length >= 7;
    }
    if (field.dataset.fbField === "dob") {
      return Boolean(parseSlashDate(raw));
    }
    if (field.dataset.fbField === "expiry") {
      const expiry = parseSlashDate(raw);
      if (!expiry) return false;
      return expiry > state.context.depart;
    }
    return true;
  }

  function clearFieldError(field) {
    field.classList.remove("is-invalid");
    field.removeAttribute("aria-invalid");
  }

  function validateForm(form) {
    form.querySelectorAll(".is-invalid").forEach(clearFieldError);
    const errorBox = form.querySelector("[data-fb-error]");
    if (errorBox) {
      errorBox.hidden = true;
      errorBox.textContent = "";
    }

    const requiredFields = [
      ...form.querySelectorAll("[data-fb-required]"),
    ].filter((field) => field.getClientRects().length > 0);
    const invalid = [];
    let firstMessage = "";

    requiredFields.forEach((field) => {
      if (validateField(field)) return;
      field.classList.add("is-invalid");
      field.setAttribute("aria-invalid", "true");
      invalid.push(field);
      if (!firstMessage) firstMessage = fieldMessage(field);
    });

    if (invalid.length) {
      if (errorBox) {
        errorBox.textContent = firstMessage;
        errorBox.hidden = false;
      }
      if (dom.liveStatus) dom.liveStatus.textContent = firstMessage;
      invalid[0].focus({ preventScroll: false });
      return false;
    }
    return true;
  }

  function renderTimer() {
    const minutes = pad2(Math.floor(state.secondsRemaining / 60));
    const seconds = pad2(state.secondsRemaining % 60);
    setText("[data-fb-timer]", `${minutes}:${seconds}`);
  }

  function startTimer() {
    renderTimer();
    window.clearInterval(state.timerId);
    state.timerId = window.setInterval(() => {
      if (state.secondsRemaining <= 0) {
        window.clearInterval(state.timerId);
        if (dom.liveStatus) {
          dom.liveStatus.textContent =
            "Fare hold timer has expired. Refresh the page to restart.";
        }
        return;
      }
      state.secondsRemaining -= 1;
      renderTimer();
    }, 1000);
  }

  function bindForm(form) {
    if (!form) return;
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!validateForm(form)) return;
      const url = buildSeatsUrl();
      const continueEvent = new CustomEvent("flight-book-continue", {
        bubbles: true,
        cancelable: true,
        detail: {
          url,
          passengers: state.passengers.length,
          total: state.fare.total,
        },
      });
      if (form.dispatchEvent(continueEvent)) {
        window.location.assign(url);
      }
    });

    form.addEventListener("input", (event) => {
      if (event.target.matches(".is-invalid")) {
        clearFieldError(event.target);
      }
      if (!form.querySelector(".is-invalid")) {
        const errorBox = form.querySelector("[data-fb-error]");
        if (errorBox) errorBox.hidden = true;
      }
    });

    form.addEventListener("change", (event) => {
      if (event.target.matches(".is-invalid")) {
        clearFieldError(event.target);
      }
    });
  }

  function bindEvents() {
    bindForm(dom.desktopForm);
    bindForm(dom.mobileForm);
  }

  function init() {
    state.context = parseContext();
    state.flight = resolveFlight(state.context);
    state.passengers = buildPassengers(state.context);
    state.fare = resolveFare(state.context, state.passengers);
    cacheDom();
    renderTravellers();
    renderSummary();
    bindEvents();
    startTimer();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
