(() => {
  if (!document.querySelector('script[src*="account-routing.js"]')) {
    const accountRouting = document.createElement("script");
    accountRouting.src = "components/account-routing.js";
    document.head.appendChild(accountRouting);
  }
  const accountLinks = [
    ["Account?tab=bookings", "My Bookings"],
    ["Account?tab=wallet", "Wallet"],
    ["Account?tab=rewards", "Rewards"],
    ["Account?tab=profile", "Profile"],
    ["index.html", "Logout"],
  ];
  function makeAccountMenu() {
    const menu = document.createElement("nav");
    menu.className = "td-account-dropdown-menu";
    menu.setAttribute("aria-label", "My account pages");
    const icons = [
      "calendar3",
      "wallet2",
      "gift",
      "person",
      "box-arrow-right",
    ];
    accountLinks.forEach(([href, label], index) => {
      const link = document.createElement("a");
      link.href = href;
      const icon = document.createElement("i");
      icon.className = `bi bi-${icons[index]}`;
      icon.setAttribute("aria-hidden", "true");
      const text = document.createElement("span");
      text.textContent = label;
      link.append(icon, text);
      if (location.pathname.split("/").pop() === href || (href.startsWith("Account?") && location.pathname.split("/").pop().toLowerCase() === "account" && location.search === href.slice(href.indexOf("?"))))
        link.setAttribute("aria-current", "page");
      menu.appendChild(link);
    });
    return menu;
  }
  document.addEventListener("click", (event) => {
    document
      .querySelectorAll(".td-account-dropdown[open]")
      .forEach((dropdown) => {
        if (!dropdown.contains(event.target)) dropdown.open = false;
      });
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    document
      .querySelectorAll(".td-account-dropdown[open]")
      .forEach((dropdown) => {
        dropdown.open = false;
        dropdown.querySelector("summary")?.focus();
      });
  });
  document.querySelectorAll(".acct-nav .who").forEach((who) => {
    const details = document.createElement("details");
    details.className = "td-account-dropdown td-account-card-dropdown";
    const summary = document.createElement("summary");
    summary.className = who.className;
    while (who.firstChild) summary.appendChild(who.firstChild);
    who.replaceWith(details);
    details.append(summary, makeAccountMenu());
  });
  const components = ["header", "mobile-navigation", "footer"];

  components.forEach((name) => {
    const target = document.querySelector(`[data-component="${name}"]`);
    if (!target) return;

    fetch(`components/${name}.html?v=20261112-31`, { cache: "no-cache" })
      .then((response) => {
        if (!response.ok) throw new Error(`Unable to load ${name}`);
        return response.text();
      })
      .then((markup) => {
        const template = document.createElement("template");
        template.innerHTML = markup;
        target.replaceWith(template.content);
        if (name === "header") {
          const actions = document.querySelector(".td-header-actions");
          if (actions) {
            const details = document.createElement("details");
            details.className = "td-account-dropdown td-header-account";
            const summary = document.createElement("summary");
            summary.setAttribute("aria-label", "My account");
            summary.innerHTML =
              '<i class="bi bi-person-circle" aria-hidden="true"></i><span>My Account</span><i class="bi bi-chevron-down" aria-hidden="true"></i>';
            details.append(summary, makeAccountMenu());
            actions.appendChild(details);
          }
          const header = document.querySelector(".td-site-header");
          const updateHeaderShadow = () => {
            header.classList.toggle("td-is-scrolled", window.scrollY > 0);
          };
          updateHeaderShadow();
          window.addEventListener("scroll", updateHeaderShadow, {
            passive: true,
          });
          initializeAuthModal();
        }
      })
      .catch((error) => {
        console.error(`TravelDeals component error: ${error.message}`);
      });
  });

  function initializeAuthModal() {
    const modal = document.getElementById("td-auth-modal");
    if (!modal || document.documentElement.dataset.authModalInitialized) return;

    document.documentElement.dataset.authModalInitialized = "true";
    let lastTrigger = null;

    const showView = (name) => {
      modal.querySelectorAll("[data-auth-view]").forEach((view) => {
        view.hidden = view.dataset.authView !== name;
        const feedback = view.querySelector("[data-auth-feedback]");
        if (feedback) feedback.hidden = true;
      });
      modal.querySelectorAll("[data-auth-visual]").forEach((visual) => {
        visual.hidden = visual.dataset.authVisual !== name;
      });
      modal.querySelector(".td-auth-visual").dataset.state = name;
      const dialog = modal.querySelector(".td-auth-dialog");
      dialog.dataset.state = name;
      dialog.setAttribute("aria-labelledby", `td-auth-${name}-title`);
      requestAnimationFrame(() => {
        modal.querySelector(`[data-auth-view="${name}"] input`)?.focus();
      });
    };

    const closeModal = () => {
      modal.hidden = true;
      modal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("td-auth-open");
      lastTrigger?.focus();
    };

    document.addEventListener("click", (event) => {
      const openButton = event.target.closest("[data-auth-open]");
      if (openButton) {
        event.preventDefault();
        if (modal.hidden) lastTrigger = openButton;
        showView(openButton.dataset.authOpen);
        modal.hidden = false;
        modal.setAttribute("aria-hidden", "false");
        document.body.classList.add("td-auth-open");
        const mobileMenu = openButton.closest(".td-mobile-menu");
        if (mobileMenu) {
          lastTrigger = mobileMenu.querySelector("summary");
          mobileMenu.removeAttribute("open");
        }
        return;
      }

      if (event.target.closest("[data-auth-close]")) {
        closeModal();
        return;
      }

      const toggle = event.target.closest("[data-auth-password-toggle]");
      if (toggle) {
        const input = toggle.parentElement.querySelector("input");
        const showing = input.type === "password";
        input.type = showing ? "text" : "password";
        toggle.setAttribute(
          "aria-label",
          showing ? "Hide password" : "Show password",
        );
        toggle.innerHTML = `<i class="bi ${showing ? "bi-eye-slash" : "bi-eye"}" aria-hidden="true"></i>`;
        return;
      }

      const socialButton = event.target.closest("[data-auth-provider]");
      if (socialButton) {
        const feedback = event.target
          .closest("form")
          .querySelector(".td-auth-feedback");
        feedback.textContent = `${socialButton.dataset.authProvider} sign-in isn't connected in this demo.`;
        feedback.hidden = false;
      }
    });

    document.addEventListener("keydown", (event) => {
      if (modal.hidden) return;
      if (event.key === "Escape") {
        closeModal();
        return;
      }
      if (event.key === "Tab") {
        const focusable = [
          ...modal.querySelectorAll(
            "button:not([disabled]), input:not([disabled])",
          ),
        ].filter((element) => element.getClientRects().length);
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    modal.querySelectorAll("[data-auth-form]").forEach((form) => {
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const feedback = form.querySelector(".td-auth-feedback");
        feedback.textContent =
          form.dataset.authForm === "forgot"
            ? "Demo only, no password reset email was sent."
            : "Demo only, account authentication isn't connected.";
        feedback.hidden = false;
      });
    });

    const createForm = modal.querySelector('[data-auth-form="create"]');
    const createPassword = createForm.elements.namedItem("password");
    const confirmPassword = createForm.elements.namedItem("confirmPassword");
    const validatePasswordMatch = () => {
      confirmPassword.setCustomValidity(
        confirmPassword.value && confirmPassword.value !== createPassword.value
          ? "Passwords do not match."
          : "",
      );
    };
    createPassword.addEventListener("input", validatePasswordMatch);
    confirmPassword.addEventListener("input", validatePasswordMatch);

    modal
      .querySelector("[data-auth-strength-input]")
      .addEventListener("input", (event) => {
        const value = event.target.value;
        const score = [
          value.length >= 6,
          /[A-Z]/.test(value) && /[a-z]/.test(value),
          /\d|[^A-Za-z0-9]/.test(value),
        ].filter(Boolean).length;
        const strength = modal.querySelector(".td-auth-strength");
        strength.dataset.level = score ? String(score) : "0";
        strength.querySelector("[data-auth-strength-label]").textContent = [
          "Use at least 6 characters",
          "Weak password",
          "Fair password",
          "Strong password",
        ][score];
      });
  }
})();
