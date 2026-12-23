// ===== Site config: fill these in =====
const CONFIG = {
  whatsapp: "", // international format, digits only, e.g. "94771234567"
  whatsappMessage: "Hi Krish Combat & Fitness! I'd like to book a session.",
  instagram: "", // e.g. "https://www.instagram.com/krishcombat/"
};

// WhatsApp / Instagram links (fall back to the contact section until configured)
document.querySelectorAll("[data-whatsapp]").forEach((el) => {
  if (!CONFIG.whatsapp) { el.setAttribute("href", "#contact"); return; }
  el.href = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(CONFIG.whatsappMessage)}`;
  el.target = "_blank";
  el.rel = "noopener";
});
document.querySelectorAll("[data-instagram]").forEach((el) => {
  if (!CONFIG.instagram) { el.hidden = true; return; }
  el.href = CONFIG.instagram;
  el.target = "_blank";
  el.rel = "noopener";
});

// Nav: scrolled state + mobile menu
const nav = document.querySelector(".nav");
const toggle = document.querySelector(".nav__toggle");
const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 20);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  toggle.setAttribute("aria-expanded", open);
});
document.querySelectorAll(".nav__links a").forEach((a) =>
  a.addEventListener("click", () => {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  })
);

// Reveal on scroll
const revealTargets = document.querySelectorAll(".section__head, .card, .price, .about__media, .about__text, .location__text, .location__map, .table-wrap, .cta__inner");
revealTargets.forEach((el) => el.classList.add("reveal"));
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
  });
}, { threshold: 0.15 });
revealTargets.forEach((el) => io.observe(el));

document.getElementById("year").textContent = new Date().getFullYear();
