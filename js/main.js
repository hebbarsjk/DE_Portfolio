(() => {
  const config = window.PORTFOLIO_CONFIG || {};

  const bindText = () => {
    document.querySelectorAll("[data-bind]").forEach((el) => {
      const key = el.getAttribute("data-bind");
      if (config[key] != null && config[key] !== "") {
        el.textContent = String(config[key]);
      }
    });
  };

  const wireResume = () => {
    const path = config.resumePath || "assets/Sudhanva_Hebbar_Resume.pdf";
    const fileName = config.resumeFileName || "Sudhanva_Hebbar_Resume.pdf";
    document.querySelectorAll("[data-resume]").forEach((el) => {
      el.setAttribute("href", path);
      el.setAttribute("download", fileName);
    });
  };

  const wireContact = () => {
    const email = config.email || "";
    const phone = config.phone || "";
    const github = config.github || "https://github.com/hebbarsjk";

    document.querySelectorAll("[data-email]").forEach((el) => {
      el.setAttribute("href", email ? `mailto:${email}` : "#contact");
    });

    document.querySelectorAll("[data-phone]").forEach((el) => {
      const tel = phone.replace(/[^\d+]/g, "");
      el.setAttribute("href", tel ? `tel:${tel}` : "#contact");
    });

    document.querySelectorAll("[data-github]").forEach((el) => {
      el.setAttribute("href", github);
    });
  };

  const observeReveals = () => {
    const nodes = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.classList.add("is-visible"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
    );

    nodes.forEach((n) => io.observe(n));
  };

  const headerScroll = () => {
    const header = document.querySelector(".site-header");
    if (!header) return;

    const sync = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    };

    sync();
    window.addEventListener("scroll", sync, { passive: true });
  };

  const setTitle = () => {
    if (config.name && config.title) {
      document.title = `${config.name} · ${config.title}`;
    }
  };

  bindText();
  wireResume();
  wireContact();
  observeReveals();
  headerScroll();
  setTitle();
})();
