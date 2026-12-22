/* ==========================================================================
   Isabel de la Cruz — Resto bar · Villa María
   Interacciones (JavaScript vanilla, sin dependencias)
   ========================================================================== */
(function () {
  'use strict';

  const $ = (selector, contexto = document) => contexto.querySelector(selector);
  const $$ = (selector, contexto = document) => Array.from(contexto.querySelectorAll(selector));

  const menosMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)');
  const ZONA_HORARIA = 'America/Argentina/Cordoba';

  /* ------------------------------------------------------------------------
     1. Cabecera: fondo traslúcido al hacer scroll
     ------------------------------------------------------------------------ */
  const cabecera = $('#cabecera');
  const actualizarCabecera = () => {
    if (!cabecera) return;
    cabecera.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  actualizarCabecera();
  window.addEventListener('scroll', actualizarCabecera, { passive: true });

  /* ------------------------------------------------------------------------
     2. Menú móvil (accesible, con bloqueo de scroll y foco atrapado)
     ------------------------------------------------------------------------ */
  const menuBtn = $('#menu-btn');
  const menu = $('#menu-movil');
  const enlacesMenu = menu ? $$('.menu-movil__link, .menu-movil .btn, .menu-movil__datos a, .menu-movil__redes a', menu) : [];
  const menuAbierto = () => !!menu && menu.classList.contains('is-abierto');

  function abrirMenu() {
    if (!menu || !menuBtn) return;
    menu.classList.add('is-abierto');
    menu.setAttribute('aria-hidden', 'false');
    menuBtn.setAttribute('aria-expanded', 'true');
    menuBtn.setAttribute('aria-label', 'Cerrar menú');
    document.body.classList.add('sin-scroll');
    if (enlacesMenu.length) enlacesMenu[0].focus();
  }

  function cerrarMenu({ devolverFoco = true } = {}) {
    if (!menu || !menuBtn) return;
    menu.classList.remove('is-abierto');
    menu.setAttribute('aria-hidden', 'true');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Abrir menú');
    document.body.classList.remove('sin-scroll');
    if (devolverFoco) menuBtn.focus();
  }

  if (menuBtn && menu) {
    menuBtn.addEventListener('click', () => {
      if (menuAbierto()) cerrarMenu();
      else abrirMenu();
    });

    enlacesMenu.forEach((enlace) => {
      enlace.addEventListener('click', () => {
        if (enlace.getAttribute('href') && enlace.getAttribute('href').charAt(0) === '#') {
          cerrarMenu({ devolverFoco: false });
        }
      });
    });

    document.addEventListener('keydown', (evento) => {
      if (!menuAbierto()) return;
      if (evento.key === 'Escape') {
        evento.preventDefault();
        cerrarMenu();
        return;
      }
      if (evento.key !== 'Tab') return;
      const enfocables = [menuBtn, ...enlacesMenu];
      const primero = enfocables[0];
      const ultimo = enfocables[enfocables.length - 1];
      if (evento.shiftKey && document.activeElement === primero) {
        evento.preventDefault();
        ultimo.focus();
      } else if (!evento.shiftKey && document.activeElement === ultimo) {
        evento.preventDefault();
        primero.focus();
      }
    });

    const escritorio = window.matchMedia('(min-width: 1001px)');
    const alCambiarAncho = (e) => {
      if (e.matches && menuAbierto()) cerrarMenu({ devolverFoco: false });
    };
    if (typeof escritorio.addEventListener === 'function') escritorio.addEventListener('change', alCambiarAncho);
    else if (typeof escritorio.addListener === 'function') escritorio.addListener(alCambiarAncho);
  }

  /* ------------------------------------------------------------------------
     3. Enlace activo en la navegación según la sección visible
     ------------------------------------------------------------------------ */
  const enlacesNav = $$('.nav__link');
  const seccionesNav = enlacesNav
    .map((enlace) => document.querySelector(enlace.getAttribute('href')))
    .filter(Boolean);

  if (seccionesNav.length && 'IntersectionObserver' in window) {
    const visibles = new Set();
    const observadorNav = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) visibles.add(entrada.target.id);
          else visibles.delete(entrada.target.id);
        });
        const activoId = visibles.size ? Array.from(visibles).pop() : null;
        enlacesNav.forEach((enlace) => {
          const activo = activoId !== null && enlace.getAttribute('href') === '#' + activoId;
          enlace.classList.toggle('is-activo', activo);
          if (activo) enlace.setAttribute('aria-current', 'location');
          else enlace.removeAttribute('aria-current');
        });
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    );
    seccionesNav.forEach((seccion) => observadorNav.observe(seccion));
  }

  /* ------------------------------------------------------------------------
     4. Video del hero (si img/hero.mp4 existe, se reproduce en silencio en loop;
        si no existe o el movimiento está reducido, queda la foto de portada)
     ------------------------------------------------------------------------ */
  const heroMedia = $('#hero-media');
  const heroVideo = $('#hero-video');

  if (heroMedia && heroVideo) {
    const mostrarVideo = () => heroMedia.classList.add('is-playing');
    const ocultarVideo = () => heroMedia.classList.remove('is-playing');

    heroVideo.addEventListener('playing', mostrarVideo);
    heroVideo.addEventListener('error', ocultarVideo, true);
    const fuente = $('source', heroVideo);
    if (fuente) fuente.addEventListener('error', ocultarVideo);

    const intentarReproducir = () => {
      if (menosMovimiento.matches) return;
      const intento = heroVideo.play();
      if (intento && typeof intento.catch === 'function') intento.catch(() => {});
    };

    const aplicarPreferencia = () => {
      if (menosMovimiento.matches) {
        heroVideo.pause();
        ocultarVideo();
      } else {
        intentarReproducir();
      }
    };

    heroVideo.addEventListener('canplay', () => {
      if (!menosMovimiento.matches && heroVideo.paused) intentarReproducir();
    });
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && !menosMovimiento.matches && heroVideo.paused) intentarReproducir();
    });
    window.addEventListener('load', () => {
      if (!menosMovimiento.matches && heroVideo.paused) intentarReproducir();
    });
    if (typeof menosMovimiento.addEventListener === 'function') {
      menosMovimiento.addEventListener('change', aplicarPreferencia);
    }
    intentarReproducir();
  }

  /* ------------------------------------------------------------------------
     5. Horarios: día actual resaltado y estado abierto / cerrado
        (hora de Córdoba, Argentina). Los cierres posteriores a medianoche
        se expresan como minutos desde las 0 del día que abre (25, 26, 27).
     ------------------------------------------------------------------------ */
  const HORARIOS = {
    0: { abre: 8 * 60, cierra: 25 * 60 }, // domingo 08:00 a 01:00
    1: { abre: 8 * 60, cierra: 25 * 60 }, // lunes 08:00 a 01:00
    2: { abre: 8 * 60, cierra: 25 * 60 }, // martes 08:00 a 01:00
    3: { abre: 8 * 60, cierra: 25 * 60 }, // miércoles 08:00 a 01:00
    4: { abre: 8 * 60, cierra: 26 * 60 }, // jueves 08:00 a 02:00
    5: { abre: 8 * 60, cierra: 27 * 60 }, // viernes 08:00 a 03:00
    6: { abre: 8 * 60, cierra: 27 * 60 }  // sábado 08:00 a 03:00
  };
  const INDICE_DIA = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  const MINUTOS_DIA = 1440;

  function horaEnCordoba() {
    try {
      const partes = new Intl.DateTimeFormat('en-US', {
        timeZone: ZONA_HORARIA,
        weekday: 'short',
        hour: '2-digit',
        minute: '2-digit',
        hourCycle: 'h23'
      }).formatToParts(new Date());
      const datos = {};
      partes.forEach((parte) => { datos[parte.type] = parte.value; });
      const dia = Object.prototype.hasOwnProperty.call(INDICE_DIA, datos.weekday)
        ? INDICE_DIA[datos.weekday]
        : new Date().getDay();
      const hora = parseInt(datos.hour, 10) % 24;
      const minutos = parseInt(datos.minute, 10);
      return { dia, minutos: hora * 60 + minutos };
    } catch (error) {
      const ahora = new Date();
      return { dia: ahora.getDay(), minutos: ahora.getHours() * 60 + ahora.getMinutes() };
    }
  }

  function formatearHora(totalMinutos) {
    const minutos = ((totalMinutos % MINUTOS_DIA) + MINUTOS_DIA) % MINUTOS_DIA;
    const hh = String(Math.floor(minutos / 60)).padStart(2, '0');
    const mm = String(minutos % 60).padStart(2, '0');
    return hh + ':' + mm;
  }

  function calcularEstado(dia, minutos) {
    const hoy = HORARIOS[dia];
    if (minutos >= hoy.abre && minutos < hoy.cierra) {
      return { abierto: true, cierra: hoy.cierra };
    }
    // La jornada de ayer puede seguir abierta pasada la medianoche.
    const ayer = HORARIOS[(dia + 6) % 7];
    if (minutos < ayer.cierra - MINUTOS_DIA) {
      return { abierto: true, cierra: ayer.cierra - MINUTOS_DIA };
    }
    return { abierto: false, abre: hoy.abre };
  }

  function actualizarHorario() {
    const { dia, minutos } = horaEnCordoba();
    const estado = calcularEstado(dia, minutos);
    const texto = estado.abierto
      ? 'Abierto ahora · cierra a las ' + formatearHora(estado.cierra)
      : 'Cerrado ahora · abre a las ' + formatearHora(estado.abre);

    $$('[data-estado-hero], [data-estado-horario]').forEach((elemento) => {
      elemento.textContent = texto;
    });

    const chip = $('[data-estado-chip]');
    if (chip) {
      chip.textContent = estado.abierto ? 'Abierto ahora' : 'Cerrado ahora';
      chip.classList.toggle('is-cerrado', !estado.abierto);
    }

    const estadoPanel = $('#estado-horario');
    if (estadoPanel) estadoPanel.classList.toggle('is-cerrado', !estado.abierto);

    $$('.horarios__tabla tr[data-dia]').forEach((fila) => {
      fila.classList.toggle('es-hoy', Number(fila.dataset.dia) === dia);
    });
  }

  actualizarHorario();
  window.setInterval(actualizarHorario, 60000);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) actualizarHorario();
  });

  /* ------------------------------------------------------------------------
     6. Lightbox de la galería
     ------------------------------------------------------------------------ */
  const botonesGaleria = $$('.galeria .foto');
  const lightbox = $('#lightbox');

  if (botonesGaleria.length && lightbox) {
    const img = $('#lightbox-img');
    const titulo = $('#lightbox-titulo');
    const descripcion = $('#lightbox-desc');
    const contador = $('#lightbox-contador');
    const btnCerrar = $('[data-lightbox-cerrar]', lightbox);
    const btnAnterior = $('[data-lightbox-anterior]', lightbox);
    const btnSiguiente = $('[data-lightbox-siguiente]', lightbox);

    const fotos = botonesGaleria.map((boton) => {
      const imagen = $('img', boton);
      return {
        src: imagen.currentSrc || imagen.src,
        alt: imagen.alt,
        titulo: boton.dataset.titulo || '',
        texto: boton.dataset.texto || ''
      };
    });

    let indice = 0;
    let ultimoFoco = null;
    let abierto = false;

    function pintar(i) {
      indice = (i + fotos.length) % fotos.length;
      const foto = fotos[indice];
      img.src = foto.src;
      img.alt = foto.alt;
      titulo.textContent = foto.titulo;
      descripcion.textContent = foto.texto;
      contador.textContent = String(indice + 1).padStart(2, '0') + ' / ' + String(fotos.length).padStart(2, '0');
    }

    function abrirLightbox(i, origen) {
      ultimoFoco = origen || document.activeElement;
      pintar(i);
      lightbox.hidden = false;
      abierto = true;
      document.body.classList.add('sin-scroll');
      btnCerrar.focus();
    }

    function cerrarLightbox() {
      if (!abierto) return;
      lightbox.hidden = true;
      abierto = false;
      document.body.classList.remove('sin-scroll');
      if (ultimoFoco && typeof ultimoFoco.focus === 'function') ultimoFoco.focus();
    }

    botonesGaleria.forEach((boton, i) => {
      boton.addEventListener('click', () => abrirLightbox(i, boton));
    });
    btnCerrar.addEventListener('click', cerrarLightbox);
    btnAnterior.addEventListener('click', () => pintar(indice - 1));
    btnSiguiente.addEventListener('click', () => pintar(indice + 1));

    lightbox.addEventListener('click', (evento) => {
      if (evento.target === lightbox) cerrarLightbox();
    });

    document.addEventListener('keydown', (evento) => {
      if (!abierto) return;
      if (evento.key === 'Escape') {
        evento.preventDefault();
        cerrarLightbox();
        return;
      }
      if (evento.key === 'ArrowLeft') {
        evento.preventDefault();
        pintar(indice - 1);
        return;
      }
      if (evento.key === 'ArrowRight') {
        evento.preventDefault();
        pintar(indice + 1);
        return;
      }
      if (evento.key === 'Tab') {
        const enfocables = [btnCerrar, btnAnterior, btnSiguiente];
        const posicion = enfocables.indexOf(document.activeElement);
        evento.preventDefault();
        let siguiente;
        if (evento.shiftKey) siguiente = posicion <= 0 ? enfocables.length - 1 : posicion - 1;
        else siguiente = posicion === -1 || posicion === enfocables.length - 1 ? 0 : posicion + 1;
        enfocables[siguiente].focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. Revelado suave de bloques al entrar en pantalla
     ------------------------------------------------------------------------ */
  const revelables = $$('.revelar');
  if (revelables.length) {
    if (menosMovimiento.matches || !('IntersectionObserver' in window)) {
      revelables.forEach((elemento) => elemento.classList.add('is-visible'));
    } else {
      const observadorRevelado = new IntersectionObserver(
        (entradas, observador) => {
          entradas.forEach((entrada) => {
            if (!entrada.isIntersecting) return;
            entrada.target.classList.add('is-visible');
            observador.unobserve(entrada.target);
          });
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
      );
      revelables.forEach((elemento) => observadorRevelado.observe(elemento));
    }
  }

  /* ------------------------------------------------------------------------
     8. Año del pie
     ------------------------------------------------------------------------ */
  const anio = $('#anio');
  if (anio) anio.textContent = String(new Date().getFullYear());
})();
