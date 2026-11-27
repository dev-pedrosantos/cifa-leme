(function () {
  "use strict";

  var config = window.CIFA_CONFIG || {};
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var mobileNavQuery = window.matchMedia("(max-width: 1023px)");

  function whatsappUrl(message) {
    var number = config.whatsappNumber || "5519988233683";
    return "https://wa.me/" + number + "?text=" + encodeURIComponent(message);
  }

  function initYear() {
    var year = document.getElementById("year");
    if (year) year.textContent = String(new Date().getFullYear());
  }

  function initConfigLinks() {
    var messages = config.messages || {};

    document.querySelectorAll("[data-wa]").forEach(function (link) {
      var key = link.getAttribute("data-wa");
      var message = messages[key] || messages.geral;
      if (!message || typeof message !== "string") return;
      link.href = whatsappUrl(message);
    });

    document.querySelectorAll("[data-config='instagram']").forEach(function (link) {
      if (config.instagram) link.href = config.instagram;
    });

    document.querySelectorAll("[data-config='maps']").forEach(function (link) {
      if (!config.mapsQuery) return;
      link.href =
        "https://www.google.com/maps/search/?api=1&query=" +
        encodeURIComponent(config.mapsQuery);
    });
  }

  function initHeader() {
    var header = document.getElementById("header");
    var nav = document.getElementById("nav-details");
    if (!header) return;

    function sync() {
      var menuOpen = nav && nav.open && mobileNavQuery.matches;
      header.classList.toggle("is-solid", window.scrollY > 16 || menuOpen);
    }

    sync();
    window.addEventListener("scroll", sync, { passive: true });
    if (nav) nav.addEventListener("toggle", sync);
  }

  function initMenu() {
    var nav = document.getElementById("nav-details");
    var panel = document.getElementById("nav-panel");
    var summary = nav ? nav.querySelector(".nav-toggle") : null;
    var label = nav ? nav.querySelector(".nav-label") : null;
    if (!nav || !panel || !summary) return;

    function isMobileNav() {
      return mobileNavQuery.matches;
    }

    function setOpenState() {
      var mobileOpen = nav.open && isMobileNav();
      document.body.classList.toggle("menu-open", mobileOpen);
      summary.setAttribute("aria-expanded", mobileOpen ? "true" : "false");
      if (label) label.textContent = mobileOpen ? "Fechar menu" : "Abrir menu";
    }

    function syncNavMode() {
      if (!isMobileNav()) nav.open = true;
      setOpenState();
    }

    syncNavMode();
    nav.addEventListener("toggle", setOpenState);

    panel.addEventListener("click", function (event) {
      if (!isMobileNav()) return;
      if (event.target.closest("a") || event.target === panel) nav.open = false;
    });

    document.addEventListener("click", function (event) {
      if (!nav.open || !isMobileNav()) return;
      if (!nav.contains(event.target)) nav.open = false;
    });

    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape" || !nav.open || !isMobileNav()) return;
      nav.open = false;
      summary.focus();
    });

    mobileNavQuery.addEventListener("change", function () {
      if (isMobileNav()) nav.open = false;
      else nav.open = true;
      setOpenState();
    });
  }

  function initReveal() {
    var items = document.querySelectorAll("[data-reveal]");
    if (!items.length) return;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      items.forEach(function (item) {
        item.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          entry.target.classList.remove("is-pending");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
    );

    items.forEach(function (item) {
      var rect = item.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
        item.classList.add("is-visible");
        return;
      }
      item.classList.add("is-pending");
      observer.observe(item);
    });
  }

  function initScrollSpy() {
    var links = document.querySelectorAll(".primary-nav a[href^='#']");
    if (!links.length || !("IntersectionObserver" in window)) return;

    var sections = [];
    links.forEach(function (link) {
      var id = link.getAttribute("href").slice(1);
      var section = document.getElementById(id);
      if (section) sections.push(section);
    });

    function setActive(id) {
      links.forEach(function (link) {
        if (link.getAttribute("href") === "#" + id) {
          link.setAttribute("aria-current", "page");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    }

    var spy = new IntersectionObserver(
      function (entries) {
        var visible = entries
          .filter(function (entry) {
            return entry.isIntersecting;
          })
          .sort(function (a, b) {
            return b.intersectionRatio - a.intersectionRatio;
          })[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-42% 0px -48% 0px", threshold: [0, 0.2, 0.5] }
    );

    sections.forEach(function (section) {
      spy.observe(section);
    });
  }

  function initLightbox() {
    var shots = Array.prototype.slice.call(document.querySelectorAll("[data-gallery]"));
    var lightbox = document.getElementById("lightbox");
    if (!shots.length || !lightbox) return;

    var image = lightbox.querySelector(".lightbox-image");
    var caption = lightbox.querySelector(".lightbox-caption");
    var count = lightbox.querySelector(".lightbox-count");
    var closeButtons = lightbox.querySelectorAll("[data-lightbox-close]");
    var prev = lightbox.querySelector("[data-lightbox-prev]");
    var next = lightbox.querySelector("[data-lightbox-next]");
    var index = 0;
    var lastFocus = null;

    function lock(on) {
      document.body.classList.toggle("lightbox-open", on);
      document.documentElement.classList.toggle("scroll-lock", on);
    }

    function render() {
      var source = shots[index].querySelector("img");
      if (!source || !image) return;
      image.src = source.currentSrc || source.src;
      image.alt = source.alt;
      if (source.naturalWidth) {
        image.width = source.naturalWidth;
        image.height = source.naturalHeight;
      }
      if (caption) caption.textContent = source.alt;
      if (count) {
        count.textContent = String(index + 1).padStart(2, "0") + " / " + String(shots.length).padStart(2, "0");
      }
    }

    function open(nextIndex) {
      lastFocus = document.activeElement;
      index = nextIndex;
      render();
      lightbox.hidden = false;
      lock(true);
      var closeButton = lightbox.querySelector(".lightbox-close");
      if (closeButton) closeButton.focus();
    }

    function close() {
      lightbox.hidden = true;
      lock(false);
      if (image) {
        image.removeAttribute("src");
        image.alt = "";
      }
      if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
    }

    function step(direction) {
      index = (index + direction + shots.length) % shots.length;
      render();
    }

    shots.forEach(function (shot, shotIndex) {
      shot.addEventListener("click", function () {
        open(shotIndex);
      });
    });

    closeButtons.forEach(function (button) {
      button.addEventListener("click", close);
    });

    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) close();
    });

    if (prev) prev.addEventListener("click", function () { step(-1); });
    if (next) next.addEventListener("click", function () { step(1); });

    document.addEventListener("keydown", function (event) {
      if (lightbox.hidden) return;
      if (event.key === "Escape") {
        event.preventDefault();
        close();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        step(1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        step(-1);
      } else if (event.key === "Tab") {
        trapFocus(event);
      }
    });

    function trapFocus(event) {
      var focusable = Array.prototype.slice.call(
        lightbox.querySelectorAll("button, [href], [tabindex]:not([tabindex='-1'])")
      ).filter(function (el) {
        return !el.hidden;
      });
      if (!focusable.length) return;
      var first = focusable[0];
      var last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  }

  function initForm() {
    var form = document.getElementById("trial-form");
    if (!form) return;

    var responsavel = document.getElementById("responsavel");
    var aluno = document.getElementById("aluno");
    var idade = document.getElementById("idade");
    var periodo = document.getElementById("periodo");
    var status = document.getElementById("form-status");

    function clearCustom(input) {
      input.setCustomValidity("");
    }

    [responsavel, aluno, idade].forEach(function (input) {
      if (!input) return;
      input.addEventListener("input", function () {
        clearCustom(input);
      });
    });

    if (responsavel) {
      responsavel.addEventListener("invalid", function () {
        if (responsavel.validity.valueMissing) {
          responsavel.setCustomValidity("Informe o nome do responsável.");
        }
      });
    }

    if (aluno) {
      aluno.addEventListener("invalid", function () {
        if (aluno.validity.valueMissing) {
          aluno.setCustomValidity("Informe o nome do aluno.");
        }
      });
    }

    if (idade) {
      idade.addEventListener("invalid", function () {
        if (idade.validity.valueMissing) {
          idade.setCustomValidity("Informe a idade do aluno.");
        } else if (idade.validity.rangeUnderflow || idade.validity.rangeOverflow || idade.validity.stepMismatch) {
          idade.setCustomValidity("A CIFA Leme atende crianças e adolescentes de 3 a 15 anos.");
        }
      });
    }

    function validateAge(reportEmpty) {
      if (!idade) return false;
      var value = idade.value.trim();
      if (!value) {
        idade.setCustomValidity(reportEmpty ? "Informe a idade do aluno." : "");
        return false;
      }
      var number = Number(value);
      if (!Number.isInteger(number) || number < 3 || number > 15) {
        idade.setCustomValidity("A CIFA Leme atende crianças e adolescentes de 3 a 15 anos.");
        return false;
      }
      idade.setCustomValidity("");
      return true;
    }

    function requiredValue(input, message) {
      var value = input.value.trim();
      if (!value) {
        input.setCustomValidity(message);
        return "";
      }
      input.setCustomValidity("");
      return value;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var nomeResponsavel = requiredValue(responsavel, "Informe o nome do responsável.");
      var nomeAluno = requiredValue(aluno, "Informe o nome do aluno.");
      validateAge(true);

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      var periodoValor = periodo && periodo.value.trim() ? periodo.value.trim() : "Não informado";
      var template =
        (config.messages && config.messages.trial) ||
        "Olá, professor Robertinho! Conheci a CIFA Leme pelo site e gostaria de agendar uma aula experimental.\n\nResponsável: {{responsavel}}\nAluno: {{aluno}}\nIdade: {{idade}}\nPeríodo de preferência: {{periodo}}";

      var message = template
        .replace("{{responsavel}}", nomeResponsavel)
        .replace("{{aluno}}", nomeAluno)
        .replace("{{idade}}", idade.value.trim())
        .replace("{{periodo}}", periodoValor);

      var url = whatsappUrl(message);
      form.reset();
      if (status) {
        status.textContent = "O WhatsApp foi aberto com a sua mensagem. Os dados não ficam salvos neste site.";
      }

      var popup = window.open(url, "_blank", "noopener,noreferrer");
      if (!popup) window.location.href = url;
    });
  }

  function initMobileCta() {
    var bar = document.querySelector(".mobile-cta");
    if (!bar || !("IntersectionObserver" in window)) return;

    var targets = [document.getElementById("contato"), document.querySelector(".footer")].filter(Boolean);
    if (!targets.length) return;

    var visible = new Set();
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        });
        var hide = visible.size > 0;
        bar.classList.toggle("is-hidden", hide);
        document.body.classList.toggle("cta-hidden", hide);
      },
      { threshold: 0.12 }
    );

    targets.forEach(function (target) {
      observer.observe(target);
    });
  }

  initYear();
  initConfigLinks();
  initHeader();
  initMenu();
  initReveal();
  initScrollSpy();
  initLightbox();
  initForm();
  initMobileCta();
})();
