const navToggle = document.querySelector(".nav-toggle");
const travelForm = document.querySelector("#travelForm");
const revealItems = document.querySelectorAll(".reveal");
const floatingCards = document.querySelectorAll("[data-float]");

if (navToggle) {
  navToggle.addEventListener("click", () => {
    const isOpen = document.body.classList.toggle("nav-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  document.querySelectorAll(".site-nav a").forEach((link) => {
    link.addEventListener("click", () => {
      document.body.classList.remove("nav-open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Open navigation");
    });
  });
}

if (travelForm) {
  travelForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const formData = new FormData(travelForm);
    const message = [
      "Hi Shiri Geeta Tours and Travels, I want to plan a trip.",
      `Name: ${formData.get("name") || ""}`,
      `Phone: ${formData.get("phone") || ""}`,
      `Destination: ${formData.get("destination") || ""}`,
      `Travel month: ${formData.get("month") || ""}`,
      `Travellers: ${formData.get("travellers") || ""}`,
      `Notes: ${formData.get("notes") || ""}`
    ].join("\n");

    window.open(`https://wa.me/919820112290?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  });
}

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  revealItems.forEach((item, index) => {
    item.style.transitionDelay = `${Math.min(index % 4, 3) * 80}ms`;
    revealObserver.observe(item);
  });
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

if (floatingCards.length && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  window.addEventListener("pointermove", (event) => {
    const x = (event.clientX / window.innerWidth - 0.5) * 18;
    const y = (event.clientY / window.innerHeight - 0.5) * 18;

    floatingCards.forEach((card, index) => {
      const depth = (index + 1) * 0.22;
      card.style.marginLeft = `${x * depth}px`;
      card.style.marginTop = `${y * depth}px`;
    });
  });
}
