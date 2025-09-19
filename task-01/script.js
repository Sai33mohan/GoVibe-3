document.addEventListener("DOMContentLoaded", () => {
  // Hero button
  document.getElementById("start-btn").addEventListener("click", () => {
    alert("Awesome! Your journey with GoVibe begins now 🚀✨");
  });

  // Destination click highlight + scroll
  const destinations = document.querySelectorAll(".destinations div");
  const destinationSections = document.querySelectorAll(".destination-row");

  destinations.forEach((dest, index) => {
    dest.addEventListener("click", () => {
      // remove previous highlights
      destinations.forEach(d => d.querySelector("img").style.border = "none");

      // highlight clicked image
      dest.querySelector("img").style.border = "4px solid darkorange";

      // scroll to corresponding section
      if (destinationSections[index]) {
        destinationSections[index].scrollIntoView({ behavior: "smooth", block: "center" });

        // animate text
        const textBlock = destinationSections[index].querySelector(".destination-text");
        textBlock.classList.add("visible");

        // auto-remove highlight after few seconds
        setTimeout(() => {
          textBlock.classList.remove("visible");
        }, 3000);
      }
    });
  });

  // Panels
  const togglePanel = (link, panelId, closeId) => {
    const linkEl = document.querySelector(link);
    const panel = document.getElementById(panelId);
    const closeBtn = document.getElementById(closeId);

    linkEl.addEventListener("click", e => { 
      e.preventDefault(); 
      panel.classList.add("active"); 
    });
    closeBtn.addEventListener("click", () => panel.classList.remove("active"));
  };

  togglePanel('a[href="#about"]', "about-panel", "close-about");
  togglePanel('a[href="#register"]', "register-panel", "close-register");
  togglePanel('a[href="#contact"]', "contact-panel", "close-contact");

  // Form handlers
  document.getElementById("register-form").addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    alert(`🎉 Thank you, ${name}! You are registered with GoVibe.`);
    document.getElementById("register-panel").classList.remove("active");
    e.target.reset();
  });

  document.getElementById("contact-form").addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("contact-name").value.trim();
    alert(`📩 Thanks, ${name}! We’ll get back to you soon.`);
    document.getElementById("contact-panel").classList.remove("active");
    e.target.reset();
  });

  // Scroll animations
  const faders = document.querySelectorAll(".fade-in");
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add("active");
    });
  }, { threshold: 0.2 });
  faders.forEach(el => observer.observe(el));
});
