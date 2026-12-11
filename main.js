(() => {
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector("#site-nav");
  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
    document.addEventListener("click", e => {
      if (!nav.contains(e.target) && !navToggle.contains(e.target)) {
        nav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  const heroImgs = [...document.querySelectorAll("[data-hero]")];
  const heroDotsWrap = document.querySelector("[data-hero-dots]");
  let hi = 0;
  let heroTimer;

  function setHero(i) {
    if (!heroImgs.length) return;
    heroImgs[hi].classList.remove("is-active");
    hi = (i + heroImgs.length) % heroImgs.length;
    heroImgs[hi].classList.add("is-active");
    if (heroDotsWrap) {
      [...heroDotsWrap.querySelectorAll("button")].forEach((d, n) => {
        d.classList.toggle("is-active", n === hi);
      });
    }
  }

  if (heroImgs.length > 1) {
    if (heroDotsWrap) {
      heroImgs.forEach((_, i) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.setAttribute("aria-label", `Imagen ${i + 1}`);
        if (i === 0) dot.classList.add("is-active");
        dot.addEventListener("click", () => {
          setHero(i);
          restartHero();
        });
        heroDotsWrap.appendChild(dot);
      });
    }
    function restartHero() {
      clearInterval(heroTimer);
      heroTimer = setInterval(() => setHero(hi + 1), 4800);
    }
    restartHero();
  }

  const root = document.querySelector("[data-carousel]");
  if (root) {
    const track = root.querySelector("[data-track]");
    const slides = [...root.querySelectorAll(".carousel-slide")];
    const dotsWrap = root.querySelector("[data-dots]");
    let index = 0;
    let timer;

    slides.forEach((_, i) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", `Foto ${i + 1}`);
      dot.addEventListener("click", () => goTo(i));
      dotsWrap.appendChild(dot);
    });

    const dots = [...dotsWrap.querySelectorAll("button")];

    function render() {
      track.style.transform = `translateX(-${index * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle("is-active", i === index));
    }
    function goTo(i) {
      index = (i + slides.length) % slides.length;
      render();
      restart();
    }
    function restart() {
      clearInterval(timer);
      timer = setInterval(() => goTo(index + 1), 4500);
    }

    root.querySelector("[data-prev]").addEventListener("click", () => goTo(index - 1));
    root.querySelector("[data-next]").addEventListener("click", () => goTo(index + 1));

    let touchStartX = 0;
    root.addEventListener("touchstart", e => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
    root.addEventListener("touchend", e => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 40) goTo(dx < 0 ? index + 1 : index - 1);
    });

    render();
    restart();
  }

  if ("IntersectionObserver" in window) {
    const revealObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          revealObs.unobserve(e.target);
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll(".reveal").forEach(el => revealObs.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach(el => el.classList.add("visible"));
  }

  function countUp(el) {
    const target = +el.dataset.count;
    if (!target) return;
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 55));
    const id = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = current;
      if (current >= target) clearInterval(id);
    }, 28);
  }

  if ("IntersectionObserver" in window) {
    const countObs = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          countUp(e.target);
          countObs.unobserve(e.target);
        }
      });
    }, { threshold: 0.5 });

    document.querySelectorAll("[data-count]").forEach(el => countObs.observe(el));
  }

  const yr = document.getElementById("yr");
  if (yr) yr.textContent = new Date().getFullYear();
})();
