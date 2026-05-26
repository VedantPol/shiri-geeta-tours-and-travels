const navToggle = document.querySelector(".nav-toggle");
const travelForm = document.querySelector("#travelForm");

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
      "Hi Shri Geeta Tours and Travels, I want to plan a trip.",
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
