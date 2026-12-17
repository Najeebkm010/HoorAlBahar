const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const navBackdrop = document.querySelector("[data-nav-backdrop]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const form = document.querySelector("#contactForm");
const statusEl = document.querySelector("[data-form-status]");
const submitButton = document.querySelector("[data-submit-button]");
const nameField = form?.querySelector('[name="name"]');
const emailField = form?.querySelector('[name="email"]');
const phoneField = form?.querySelector('[name="phone"]');
const messageField = form?.querySelector('[name="message"]');
const menuIconUse = menuToggle?.querySelector("use");
const menuLabel = menuToggle?.querySelector("span");

const setMenuButtonState = (isOpen) => {
  menuToggle?.setAttribute("aria-expanded", isOpen ? "true" : "false");
  if (menuIconUse) {
    menuIconUse.setAttribute("href", isOpen ? "#icon-close" : "#icon-menu");
  }
  if (menuLabel) {
    menuLabel.textContent = isOpen ? "Close" : "Menu";
  }
};

const openMenu = () => {
  nav.classList.add("is-open");
  navBackdrop.classList.add("is-open");
  header.classList.add("is-open");
  setMenuButtonState(true);
  document.body.style.overflow = "hidden";
};

const closeMenu = () => {
  nav.classList.remove("is-open");
  navBackdrop.classList.remove("is-open");
  header.classList.remove("is-open");
  setMenuButtonState(false);
  document.body.style.overflow = "";
};

menuToggle?.addEventListener("click", () => {
  const isOpen = nav.classList.contains("is-open");
  if (isOpen) {
    closeMenu();
  } else {
    openMenu();
  }
});

navBackdrop?.addEventListener("click", closeMenu);

nav?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    closeMenu();
  }
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

const updateHeaderState = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 12);
};

updateHeaderState();
window.addEventListener("scroll", updateHeaderState, { passive: true });

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

const showStatus = (message, type) => {
  statusEl.textContent = message;
  statusEl.hidden = false;
  statusEl.classList.remove("is-success", "is-error");
  statusEl.classList.add(type === "success" ? "is-success" : "is-error");
};

const setFieldError = (field, message) => {
  if (!field) {
    return;
  }

  field.setCustomValidity(message);
  field.reportValidity();
};

const clearFieldErrors = (fields) => {
  fields.forEach((field) => {
    if (field.type !== "hidden") {
      field.setCustomValidity("");
    }
  });
};

form?.addEventListener("submit", async (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim();
  const phone = String(formData.get("phone") || "").trim();
  const message = String(formData.get("message") || "").trim();
  const accessKey = String(formData.get("access_key") || "").trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phonePattern = /^[0-9+()\-.\s]{6,}$/;

  clearFieldErrors(form.querySelectorAll("input:not([type='hidden']), textarea"));
  statusEl.hidden = true;

  if (!name) {
    setFieldError(nameField, "Please enter your name.");
    return;
  }

  if (!emailPattern.test(email)) {
    setFieldError(emailField, "Please enter a valid email address.");
    return;
  }

  if (phone && !phonePattern.test(phone)) {
    setFieldError(phoneField, "Please enter a valid phone number or leave it blank.");
    return;
  }

  if (!message) {
    setFieldError(messageField, "Please enter a message.");
    return;
  }

  if (!accessKey || accessKey === "YOUR_WEB3FORMS_ACCESS_KEY") {
    showStatus("Please add your Web3Forms access key in index.html before publishing this form.", "error");
    return;
  }

  // Spam trap: real visitors never tick the hidden botcheck box
  if (formData.get("botcheck")) {
    return;
  }

  // Build the email Web3Forms sends to the shop: clear subject, reply-to the
  // customer, and labelled fields in a readable order.
  const receivedAt = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Dubai",
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date());

  const payload = new FormData();
  payload.append("access_key", accessKey);
  payload.append("subject", `New message from ${name} via the website`);
  payload.append("from_name", "Hoor Al Bahar website");
  payload.append("replyto", email);
  payload.append("botcheck", "");
  payload.append("Name", name);
  payload.append("Email", email);
  payload.append("Phone", phone || "Not given");
  payload.append("Message", message);
  payload.append("Received", `${receivedAt} (Dubai time)`);
  payload.append("Reply", `Reply to this email to answer ${name} directly`);

  submitButton.disabled = true;
  submitButton.textContent = "Sending…";

  try {
    const response = await fetch(form.action, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: payload,
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok || data.success === false) {
      throw new Error(data.message || "Something went wrong. Please try again or call us on +971 54 426 6790.");
    }

    form.reset();
    showStatus("Thank you. Your message is on its way and we'll reply soon.", "success");
  } catch (error) {
    showStatus(error instanceof Error ? error.message : "Submission failed. Please try again.", "error");
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Send message";
  }
});
