/* ============ TYPING EFFECT (hero) ============ */
  const phrases = ["web apps.", "REST APIs.", "React interfaces.", "Next.js platforms.", "secure backends."];
  const typedEl = document.getElementById("typed");
  let p = 0, c = 0, deleting = false;

  function type() {
    const current = phrases[p];
    typedEl.textContent = current.substring(0, deleting ? --c : ++c);
    let delay = deleting ? 40 : 80;
    if (!deleting && c === current.length) { delay = 1800; deleting = true; }
    else if (deleting && c === 0) { deleting = false; p = (p + 1) % phrases.length; delay = 400; }
    setTimeout(type, delay);
  }
  type();

  /* ============ SCROLL REVEAL ============ */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); observer.unobserve(e.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

  /* ============ MOBILE MENU ============ */
  const burger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");
  burger.addEventListener("click", () => {
    burger.classList.toggle("open");
    navLinks.classList.toggle("open");
  });
  navLinks.querySelectorAll("a").forEach(a =>
    a.addEventListener("click", () => {
      burger.classList.remove("open");
      navLinks.classList.remove("open");
    })
  );

  /* ============ ACTIVE NAV LINK ON SCROLL ============ */
  const sections = document.querySelectorAll("section[id], header[id]");
  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach(s => {
      if (window.scrollY >= s.offsetTop - 120) current = s.id;
    });
    document.querySelectorAll(".nav-links a:not(.nav-cta)").forEach(a => {
      a.style.color = a.getAttribute("href") === "#" + current ? "var(--accent)" : "";
    });
    document.getElementById("toTop").classList.toggle("show", window.scrollY > 500);
  });

  /* ============ BACK TO TOP ============ */
  document.getElementById("toTop").addEventListener("click", () =>
    window.scrollTo({ top: 0, behavior: "smooth" })
  );
