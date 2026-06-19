//Header

const navbar = document.querySelector('.tv-navbar');

function atualizarNavbar() {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

// Scroll
window.addEventListener('scroll', atualizarNavbar);

// 🔥 Quando a página carrega
window.addEventListener('load', atualizarNavbar);
const toggler = document.getElementById('toggler');
const mobileNav = document.getElementById('mobileNav');
const items = () => mobileNav.querySelectorAll('.mob-item');

let isOpen = false;
let closeTimer = null;

function openMenu() {
  isOpen = true;
  mobileNav.classList.remove('closing');
  mobileNav.classList.add('open');
  toggler.classList.add('open');
  toggler.setAttribute('aria-expanded', 'true');

  // stagger each item in
  items().forEach((el, i) => {
    el.style.animation = 'none';
    el.style.opacity = '0';
    el.style.transform = 'scaleY(0)';
    // force reflow
    void el.offsetHeight;
    el.style.animation = `itemIn .22s ease ${i * 55}ms forwards`;
  });
}

function closeMenu() {
  isOpen = false;
  toggler.classList.remove('open');
  toggler.setAttribute('aria-expanded', 'false');

  const els = [...items()].reverse(); // reverse: last item out first
  els.forEach((el, i) => {
    el.style.animation = `itemOut .16s ease ${i * 40}ms forwards`;
  });

  // after all animations done, hide panel and reset
  const totalMs = els.length * 40 + 160 + 30;
  closeTimer = setTimeout(() => {
    mobileNav.classList.remove('open');
    // reset items so they're ready for next open
    items().forEach(el => {
      el.style.animation = 'none';
      el.style.opacity = '0';
      el.style.transform = 'scaleY(0)';
    });
    // also close any open sub-menus
    document.querySelectorAll('.mob-sub.open').forEach(s => s.classList.remove('open'));
    document.querySelectorAll('.mob-plus').forEach(b => b.textContent = '+');
  }, totalMs);
}

toggler.addEventListener('click', () => {
  clearTimeout(closeTimer);
  isOpen ? closeMenu() : openMenu();
});

// Close when clicking outside
document.addEventListener('click', e => {
  if (isOpen && !toggler.contains(e.target) && !mobileNav.contains(e.target)) {
    closeMenu();
  }
});

/* Mobile accordion */
function toggleSub(id, row) {
  const sub = document.getElementById(id);
  const btn = row.querySelector('.mob-plus');
  const open = sub.classList.contains('open');

  document.querySelectorAll('.mob-sub.open').forEach(s => s.classList.remove('open'));
  document.querySelectorAll('.mob-plus').forEach(b => b.textContent = '+');

  if (!open) {
    sub.classList.add('open');
    btn.textContent = '−';
  }
}

/* Ripple */
document.querySelectorAll('.buton, .btb, .bts, .work-btn2, .btn-about2, .btn-contact, .work-btn1').forEach(btn => {
  let ripple = null;
  let anim = null;

  function getSize() {
    return Math.sqrt(btn.offsetWidth ** 2 + btn.offsetHeight ** 2) * 2;
  }

  function getPos(e) {
    const rect = btn.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  }

  btn.addEventListener('mouseenter', e => {
    if (btn.classList.contains('btb')) btn.classList.add('ripple-ativo');
    const { x, y } = getPos(e);
    const size = getSize();

    if (anim) anim.cancel();
    if (ripple) ripple.remove();

    ripple = document.createElement('span');
    ripple.classList.add('ripple');

    ripple.style.width = size + 'px';
    ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';

    btn.appendChild(ripple);

    anim = ripple.animate(
      [
        { transform: 'translate(-50%,-50%) scale(0)' },
        { transform: 'translate(-50%,-50%) scale(1)' }
      ],
      { duration: 550 , fill: 'forwards' }
    );
  });

  btn.addEventListener('mouseleave', () => {
    
    if (!ripple) return;

    const timing = anim?.effect?.getComputedTiming();
    const progress = timing?.progress ?? 1;

    if (anim) anim.cancel();

    anim = ripple.animate(
      [
        { transform: `translate(-50%,-50%) scale(${progress})` },
        { transform: 'translate(-50%,-50%) scale(0)' }
      ],
      { duration: 650 * progress / 2, fill: 'forwards' }
    );

    anim.onfinish = () => {
      ripple.remove();
      ripple = null;
      anim = null;
      btn.classList.remove('ripple-ativo');
    };
  });
});
//
window.addEventListener("load", function () {
  const preloader = document.getElementById("preloader");
  const content = document.getElementById("content");

  setTimeout(() => {
    preloader.style.transition = "opacity 0.5s ease";
    preloader.style.opacity = "0";

    setTimeout(() => {
      preloader.style.display = "none";
      document.body.classList.remove("loading");
      content.style.transition = "opacity 0.5s ease";
      content.style.visibility = "visible";
      content.style.opacity = "1";
    }, 500);
  }, 1000);
});

window.addEventListener("load", function () {
  const preloader = document.getElementById("preloader");
  const content = document.getElementById("content");
  const cortinaEsq = document.querySelector(".cortina-esq");
  const cortinaDir = document.querySelector(".cortina-dir");

  setTimeout(() => {
    // Fade out do preloader
    preloader.style.transition = "opacity 0.5s ease";
    preloader.style.opacity = "0";

    setTimeout(() => {
      preloader.style.display = "none";
      document.body.classList.remove("loading");

      // Mostra o conteúdo
      content.style.visibility = "visible";
      content.style.opacity = "1";

      // Abre a cortina
      cortinaEsq.classList.add("abrir");
      cortinaDir.classList.add("abrir");

      // Remove as cortinas depois da animação
      setTimeout(() => {
        cortinaEsq.remove();
        cortinaDir.remove();
      }, 800);

    }, 500);
  }, 1000);
});


document.addEventListener("DOMContentLoaded", () => {
  let elemento = document.querySelector(".c1 h1");

  let iniciado = false;

  function animarContador() {
    let numero = 0;

    let intervalo = setInterval(() => {
      numero++;
      elemento.textContent = numero + " +";

      if (numero === 24) {
        clearInterval(intervalo);
      }
    }, 200);
  }

  let observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !iniciado) {
        animarContador();
        iniciado = true;
      }
    });
  });

  observer.observe(elemento);
});

//Segundo contador
document.addEventListener("DOMContentLoaded", () => {
  let elemento = document.querySelector(".c2 h1");

  let iniciado = false;

  function animarContador() {
    let numero = 0;

    let intervalo = setInterval(() => {
      numero++;
      elemento.textContent = numero + " +";

      if (numero === 250) {
        clearInterval(intervalo);
      }
    }, 12);
  }

  let observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !iniciado) {
        animarContador();
        iniciado = true;
      }
    });
  });

  observer.observe(elemento);
});

//Terceiro contador
document.addEventListener("DOMContentLoaded", () => {
  let elemento = document.querySelector(".c3 h1");
  let iniciado = false;

  function animarContador() {
    let numero = 0;
    let incremento = 10; // 👈 Sobe de 10 em 10
    let intervalo = setInterval(() => {
      numero += incremento;
      elemento.textContent = numero + " +";
      if (numero >= 4500) {
        elemento.textContent = "4500 +"; // Garante que termina exato
        clearInterval(intervalo);
      }
    }, 6.5); // 👈 5ms × 500 passos = 2,5 segundos
  }

  let observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !iniciado) {
        animarContador();
        iniciado = true;
      }
    });
  });

  observer.observe(elemento);
});

// Quarto contador
document.addEventListener("DOMContentLoaded", () => {
  let elemento = document.querySelector(".c4 h1");
  let iniciado = false;

  function animarContador() {
    let numero = 0;
    let incremento = 10; // 👈 Sobe de 10 em 10
    let intervalo = setInterval(() => {
      numero += incremento;
      elemento.textContent = numero + " +";
      if (numero >= 3000) {
        elemento.textContent = "3000 +"; // Garante que termina exato
        clearInterval(intervalo);
      }
    }, 10); // 👈 5ms × 500 passos = 2,5 segundos
  }

  let observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !iniciado) {
        animarContador();
        iniciado = true;
      }
    });
  });

  observer.observe(elemento);
});




window.addEventListener("load", function () {
  VanillaTilt.init(document.querySelector(".b"), {
    max: 15,
    speed: 400,
    perspective: 1000
  });
});


const btn = document.querySelectorAll(".buton");

btn.forEach(el => {
  el.addEventListener("mousemove", e => {
    const rect = el.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    el.style.setProperty("--x", x + "px");
    el.style.setProperty("--y", y + "px");
  });
});






const btn2 = document.querySelectorAll(".btb");

btn2.forEach(el => {
  el.addEventListener("mousemove", e => {
    const rect = el.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    el.style.setProperty("--x", x + "px");
    el.style.setProperty("--y", y + "px");
  });
});


tsParticles.load("particles-js", {
  fullScreen: { enable: false },
  particles: {
    number: { value: 80 },
    color: { value: "#ffffff" },
    opacity: {
      value: 0.5,
      random: true  // ← opacidades variadas, fica mais natural
    },
    size: {
      value: 3,
      random: true  // ← tamanhos variados
    },
    move: {
      enable: true,
      speed: 1.5,
      direction: "none",
      random: true,  // ← movimento aleatório
      outModes: "out"
    },
    links: {
      enable: false  // ← sem linhas
    },
    shape: { type: "circle" },
  },
  interactivity: {
    events: {
      onHover: { enable: false },
    },
  },
});


$(document).ready(function () {
  $(".client").owlCarousel({
    loop: true,
    margin: 25,
    nav: false,
    dots: true,
    autoplay: true,
    autoplayTimeout: 3000,
    responsive: {
      0: { items: 1 },
      768: { items: 2 },
      1024: { items: 3 }
    }
  });
});



document.addEventListener("DOMContentLoaded", () => {
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animado');
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.3 });

  document.querySelectorAll('.minha-barra')
    .forEach(bar => skillObserver.observe(bar));
});


const botoesFiltro = document.querySelectorAll(".btn-prtflio1, .btn-prtflio");
document.querySelector('.btn-prtflio1').classList.add('ativo');
botoesFiltro.forEach(btn => {
  btn.addEventListener("click", () => {
    botoesFiltro.forEach(b => b.classList.remove("ativo"));
    btn.classList.add("ativo");

    const filtro = btn.getAttribute("data-filtro");
    const cards = document.querySelectorAll(".subcards");

    cards.forEach(card => {
      const categorias = card.getAttribute("data-categoria").split(" ");
      const deveAparecer = filtro === "all" || categorias.includes(filtro);

      if (deveAparecer) {
        card.style.display = 'block';
        setTimeout(() => {
          card.style.opacity = "1";
          card.style.transform = "scale(1)";
        }, 50);
      } else {
        card.style.opacity = "0";
        card.style.transform = "scale(0.92)";
        setTimeout(() => {
          card.style.display = 'none';
        }, 400);
      }
    });
  });
});