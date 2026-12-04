/**
 * Spice & Ember — Interactive Site Script
 * Handles:
 * 1. Accessible mobile navigation drawer toggle (aria-expanded)
 * 2. O(n) menu category filtering via data-filter / data-category
 * 3. Dynamic minimum date restriction and real-time reservation validation
 */
document.addEventListener("DOMContentLoaded", () => {
  initMobileNavigation();
  initMenuFilter();
  initReservationForm();
});

/**
 * 1. Mobile Navigation Drawer Toggle
 */
function initMobileNavigation() {
  const navToggle = document.querySelector(".nav-toggle");
  const primaryNav = document.getElementById("primary-navigation");

  if (!navToggle || !primaryNav) {
    return;
  }

  const setMenuState = (isOpen) => {
    navToggle.setAttribute("aria-expanded", String(isOpen));
    primaryNav.classList.toggle("is-open", isOpen);
  };

  navToggle.addEventListener("click", () => {
    const isCurrentlyOpen = navToggle.getAttribute("aria-expanded") === "true";
    setMenuState(!isCurrentlyOpen);
  });

  // Close drawer on Escape key for keyboard accessibility
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
      setMenuState(false);
      navToggle.focus();
    }
  });

  // Reset mobile drawer state when resizing to desktop breakpoint
  window.addEventListener("resize", () => {
    if (window.innerWidth >= 768 && navToggle.getAttribute("aria-expanded") === "true") {
      setMenuState(false);
    }
  });
}

/**
 * 2. O(n) Menu Category Filtering
 */
function initMenuFilter() {
  const filterButtons = document.querySelectorAll(".filter-btn[data-filter]");
  const menuCards = document.querySelectorAll(".menu-card[data-category]");
  const menuCount = document.getElementById("menu-count");

  if (filterButtons.length === 0 || menuCards.length === 0) {
    return;
  }

  const totalCount = menuCards.length;

  const applyFilter = (selectedCategory) => {
    let visibleCount = 0;

    // Single linear O(n) pass over all menu cards
    menuCards.forEach((card) => {
      const cardCategory = card.dataset.category;
      const isMatch = selectedCategory === "all" || cardCategory === selectedCategory;

      card.classList.toggle("is-hidden", !isMatch);
      if (isMatch) {
        visibleCount += 1;
      }
    });

    filterButtons.forEach((btn) => {
      const isActive = btn.dataset.filter === selectedCategory;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });

    if (menuCount) {
      const dishLabel = visibleCount === 1 ? "dish" : "dishes";
      menuCount.textContent = `Showing ${visibleCount} of ${totalCount} ${dishLabel}`;
    }
  };

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      applyFilter(button.dataset.filter);
    });
  });
}

/**
 * Helper: Format local Date as YYYY-MM-DD
 * Avoids UTC timezone shifts from Date.prototype.toISOString().
 */
function getTodayLocalISODate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

/**
 * 3. Reservation Date Restriction & Real-Time Client-Side Validation
 */
function initReservationForm() {
  const form = document.getElementById("reservation-form");
  if (!form) {
    return;
  }

  const nameInput = document.getElementById("guest-name");
  const emailInput = document.getElementById("guest-email");
  const dateInput = document.getElementById("reservation-date");
  const partyInput = document.getElementById("party-size");
  const confirmationBanner = document.getElementById("reservation-confirmation");

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const todayISO = getTodayLocalISODate();

  // Enforce dynamic minimum date restriction (today's local YYYY-MM-DD)
  if (dateInput) {
    dateInput.setAttribute("min", todayISO);
  }

  const setFieldFeedback = (input, errorMessage) => {
    const errorId = input.getAttribute("aria-describedby");
    const errorEl = errorId ? document.getElementById(errorId) : null;
    const isValid = errorMessage === "";

    input.setAttribute("aria-invalid", String(!isValid));
    if (errorEl) {
      errorEl.textContent = errorMessage;
    }
    return isValid;
  };

  const validators = {
    name: () => {
      const value = nameInput.value.trim();
      if (value.length < 2) {
        return setFieldFeedback(nameInput, "Please enter at least 2 characters for your name.");
      }
      return setFieldFeedback(nameInput, "");
    },
    email: () => {
      const value = emailInput.value.trim();
      if (!emailPattern.test(value)) {
        return setFieldFeedback(emailInput, "Please enter a valid email address (e.g., maya@example.com).");
      }
      return setFieldFeedback(emailInput, "");
    },
    date: () => {
      const minDate = dateInput.getAttribute("min") || getTodayLocalISODate();
      const value = dateInput.value;
      if (!value) {
        return setFieldFeedback(dateInput, "Please choose a reservation date.");
      }
      if (value < minDate) {
        return setFieldFeedback(dateInput, `Please choose today (${minDate}) or an upcoming date.`);
      }
      return setFieldFeedback(dateInput, "");
    },
    party: () => {
      if (!partyInput.value) {
        return setFieldFeedback(partyInput, "Please select your party size.");
      }
      return setFieldFeedback(partyInput, "");
    }
  };

  // Real-time validation listeners
  nameInput.addEventListener("input", () => {
    if (confirmationBanner) {
      confirmationBanner.hidden = true;
    }
    validators.name();
  });

  emailInput.addEventListener("input", () => {
    if (confirmationBanner) {
      confirmationBanner.hidden = true;
    }
    validators.email();
  });

  dateInput.addEventListener("change", () => {
    if (confirmationBanner) {
      confirmationBanner.hidden = true;
    }
    validators.date();
  });

  partyInput.addEventListener("change", () => {
    if (confirmationBanner) {
      confirmationBanner.hidden = true;
    }
    validators.party();
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const isNameValid = validators.name();
    const isEmailValid = validators.email();
    const isDateValid = validators.date();
    const isPartyValid = validators.party();

    const allValid = isNameValid && isEmailValid && isDateValid && isPartyValid;

    if (!allValid) {
      if (confirmationBanner) {
        confirmationBanner.hidden = true;
        confirmationBanner.textContent = "";
      }

      // Focus first invalid field for keyboard & screen reader usability
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      if (firstInvalid) {
        firstInvalid.focus();
      }
      return;
    }

    const guestName = nameInput.value.trim();
    const guestEmail = emailInput.value.trim();
    const chosenDate = dateInput.value;
    const partyLabel = partyInput.options[partyInput.selectedIndex].text;

    if (confirmationBanner) {
      confirmationBanner.textContent = `Table request confirmed for ${guestName} (${partyLabel}) on ${chosenDate}. A confirmation note has been queued for ${guestEmail}.`;
      confirmationBanner.hidden = false;
    }

    form.reset();
    // Re-apply dynamic min date and clear aria-invalid attributes after reset
    dateInput.setAttribute("min", getTodayLocalISODate());
    [nameInput, emailInput, dateInput, partyInput].forEach((field) => {
      field.removeAttribute("aria-invalid");
    });
  });
}
