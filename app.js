// app.js — Hilado Observatorio Cívico
// Lógica principal de la aplicación

(function () {
  'use strict';

  /* =====================================================
     STATE
  ===================================================== */
  const state = {
    filtroArea: '',
    filtroProvincia: '',
    filtroEstado: '',
    filtroTexto: '',
    proyectoActual: null,
  };

  let chartInstance = null;

  /* =====================================================
     UTILS
  ===================================================== */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

  const ESTADO_LABELS = {
    'en-curso':      'En curso',
    'finalizado':    'Finalizado',
    'paralizado':    'Paralizado',
    'desfinanciado': 'Desfinanciado',
  };

  const TIPO_LABELS = {
    ley:       'Legislación',
    inversion: 'Inversión',
    hito:      'Hito de obra',
    gobierno:  'Cambio de gobierno',
    discurso:  'Discurso político',
  };

  /* =====================================================
     FILTERS
  ===================================================== */
  function getProyectosFiltrados() {
    return window.PROYECTOS.filter(p => {
      if (state.filtroArea && p.area !== state.filtroArea) return false;
      if (state.filtroProvincia && !p.provincia.includes(state.filtroProvincia)) return false;
      if (state.filtroEstado && p.estado !== state.filtroEstado) return false;
      if (state.filtroTexto) {
        const q = state.filtroTexto.toLowerCase();
        if (!p.nombre.toLowerCase().includes(q) &&
            !p.resumen.toLowerCase().includes(q) &&
            !p.provincia.toLowerCase().includes(q)) return false;
      }
      return true;
    });
  }

  function initFilters() {
    $('#filter-area').addEventListener('change', e => { state.filtroArea = e.target.value; renderGrid(); });
    $('#filter-provincia').addEventListener('change', e => { state.filtroProvincia = e.target.value; renderGrid(); });
    $('#filter-estado').addEventListener('change', e => { state.filtroEstado = e.target.value; renderGrid(); });
    $('#filter-search').addEventListener('input', e => { state.filtroTexto = e.target.value; renderGrid(); });
    $('#btn-clear-filters').addEventListener('click', () => {
      state.filtroArea = '';
      state.filtroProvincia = '';
      state.filtroEstado = '';
      state.filtroTexto = '';
      $('#filter-area').value = '';
      $('#filter-provincia').value = '';
      $('#filter-estado').value = '';
      $('#filter-search').value = '';
      renderGrid();
    });
  }

  /* =====================================================
     GRID RENDERING
  ===================================================== */
  function renderGrid() {
    const proyectos = getProyectosFiltrados();
    const grid = $('#projects-grid');
    const empty = $('#projects-empty');
    const count = $('#filters-count');

    count.innerHTML = `Mostrando <strong>${proyectos.length}</strong> proyecto${proyectos.length !== 1 ? 's' : ''}`;

    if (proyectos.length === 0) {
      grid.innerHTML = '';
      grid.style.display = 'none';
      empty.style.display = 'flex';
      return;
    }

    grid.style.display = 'grid';
    empty.style.display = 'none';
    grid.innerHTML = proyectos.map(p => renderCard(p)).join('');

    // Attach click listeners
    $$('.project-card', grid).forEach(card => {
      card.addEventListener('click', () => {
        const id = parseInt(card.dataset.id, 10);
        const proyecto = window.PROYECTOS.find(p => p.id === id);
        if (proyecto) openModal(proyecto);
      });
    });

    // Animate progress bars
    requestAnimationFrame(() => {
      $$('.progress-fill', grid).forEach(fill => {
        const pct = fill.dataset.pct;
        fill.style.width = pct + '%';
      });
    });

    // Trigger scroll reveals for new cards
    observeReveal();
  }

  function renderCard(p) {
    const statusLabel = ESTADO_LABELS[p.estado] || p.estado;
    return `
      <article class="project-card reveal" data-id="${p.id}" data-estado="${p.estado}" tabindex="0" role="button" aria-label="Ver detalle de ${p.nombre}">
        <div class="card-top">
          <span class="card-area-badge">${p.areaNombre}</span>
          <span class="card-status-badge ${p.estado}">${statusLabel}</span>
        </div>
        <h3 class="card-name">${p.nombre}</h3>
        <div class="card-location">
          <svg viewBox="0 0 16 20" fill="none"><path d="M8 0C4.1 0 1 3.1 1 7c0 5.2 7 13 7 13s7-7.8 7-13C15 3.1 11.9 0 8 0z" stroke="currentColor" stroke-width="1.3" fill="none"/><circle cx="8" cy="7" r="2.5" stroke="currentColor" stroke-width="1.3"/></svg>
          ${escapeHtml(p.provincia)}
        </div>
        <p class="card-summary">${escapeHtml(p.resumen)}</p>
        <div class="card-progress">
          <div class="card-progress-header">
            <span class="card-progress-label">Avance físico</span>
            <span class="card-progress-pct">${p.progreso}%</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" data-pct="${p.progreso}" style="width:0%"></div>
          </div>
        </div>
        <div class="card-footer">
          <span class="card-detail-link">Ver historial completo →</span>
        </div>
      </article>
    `;
  }

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.appendChild(document.createTextNode(str));
    return div.innerHTML;
  }

  /* =====================================================
     MODAL
  ===================================================== */
  function openModal(proyecto) {
    state.proyectoActual = proyecto;
    populateModal(proyecto);
    const overlay = $('#modal-overlay');
    overlay.setAttribute('aria-hidden', 'false');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';

    // Render chart after modal is visible
    setTimeout(() => renderChart(proyecto), 100);

    // Animate modal progress bar
    setTimeout(() => {
      const fill = $('.modal-progress-fill');
      if (fill) fill.style.width = proyecto.progreso + '%';
    }, 200);
  }

  function closeModal() {
    const overlay = $('#modal-overlay');
    overlay.classList.remove('open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (chartInstance) {
      chartInstance.destroy();
      chartInstance = null;
    }
    state.proyectoActual = null;
  }

  function initModal() {
    $('#modal-close').addEventListener('click', closeModal);
    $('#modal-overlay').addEventListener('click', e => {
      if (e.target === $('#modal-overlay')) closeModal();
    });
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && state.proyectoActual) closeModal();
    });
  }

  function populateModal(p) {
    const statusLabel = ESTADO_LABELS[p.estado] || p.estado;

    // Header
    $('#modal-header-meta').innerHTML = `
      <span class="card-area-badge">${escapeHtml(p.areaNombre)}</span>
      <span class="card-status-badge ${p.estado}">${statusLabel}</span>
    `;
    $('#modal-title').textContent = p.nombre;

    // Description & Alcance
    $('#modal-description').textContent = p.descripcion;
    $('#modal-alcance').textContent = p.alcance;

    // Map label
    $('#modal-map-label').textContent = p.provincia;

    // Timeline
    $('#modal-timeline').innerHTML = p.timeline.map(hito => `
      <div class="timeline-item" data-tipo="${hito.tipo}">
        <div class="timeline-dot"></div>
        <span class="timeline-tipo-badge">${TIPO_LABELS[hito.tipo] || hito.tipo}</span>
        <div class="timeline-fecha">${escapeHtml(hito.fecha)}</div>
        <div class="timeline-titulo">${escapeHtml(hito.titulo)}</div>
        <div class="timeline-desc">${escapeHtml(hito.descripcion)}</div>
        ${hito.gobierno ? `<div class="timeline-gobierno">${escapeHtml(hito.gobierno)}</div>` : ''}
      </div>
    `).join('');

    // Comparable
    const comp = p.comparable;
    $('#modal-comparable').innerHTML = `
      <div class="comparable-flag">${comp.bandera}</div>
      <div class="comparable-country">${escapeHtml(comp.pais)}</div>
      <div class="comparable-name">${escapeHtml(comp.nombre)}</div>
      <p class="comparable-text">${escapeHtml(comp.descripcion)}</p>
    `;

    // Sources
    $('#modal-sources').innerHTML = p.fuentes.map(f =>
      `<li>${escapeHtml(f)}</li>`
    ).join('');

    // Sidebar stats
    $('#modal-stats').innerHTML = `
      <div class="modal-stat-row">
        <span class="modal-stat-key">Inicio</span>
        <span class="modal-stat-val">${escapeHtml(p.inicio)}</span>
      </div>
      <div class="modal-stat-row">
        <span class="modal-stat-key">Fin estimado</span>
        <span class="modal-stat-val">${escapeHtml(p.finEstimado)}</span>
      </div>
      <div class="modal-stat-row">
        <span class="modal-stat-key">Presupuestado</span>
        <span class="modal-stat-val">${p.moneda} ${formatMoney(p.inversionPresupuestada)} M</span>
      </div>
      <div class="modal-stat-row">
        <span class="modal-stat-key">Ejecutado</span>
        <span class="modal-stat-val">${p.moneda} ${formatMoney(p.inversionAcumulada)} M</span>
      </div>
      <div class="modal-stat-row">
        <span class="modal-stat-key">Ejecución presup.</span>
        <span class="modal-stat-val">${Math.round((p.inversionAcumulada / p.inversionPresupuestada) * 100)}%</span>
      </div>
    `;

    // Progress
    const progressColor = getProgressColor(p.estado);
    $('#modal-progress-wrap').innerHTML = `
      <div class="modal-progress-pct">${p.progreso}%</div>
      <div class="modal-progress-track">
        <div class="modal-progress-fill" style="background:${progressColor};width:0%"></div>
      </div>
    `;

    // Chart note
    $('#modal-chart-note').textContent =
      `En millones de ${p.moneda}. Datos ilustrativos para la demo.`;

    // Scroll modal to top
    const box = $('#modal-box');
    if (box) box.scrollTop = 0;
  }

  function formatMoney(n) {
    return n.toLocaleString('es-AR');
  }

  function getProgressColor(estado) {
    const colors = {
      'en-curso':      'var(--s-curso)',
      'finalizado':    'var(--s-finalizado)',
      'paralizado':    'var(--s-paralizado)',
      'desfinanciado': 'var(--s-desfinan)',
    };
    return colors[estado] || 'var(--navy)';
  }

  /* =====================================================
     CHART
  ===================================================== */
  function renderChart(p) {
    if (chartInstance) {
      chartInstance.destroy();
      chartInstance = null;
    }
    const canvas = document.getElementById('investment-chart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    const presupColor   = 'rgba(29,95,164,0.2)';
    const ejecutadoColor = getChartColor(p.estado);

    chartInstance = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['Presupuestado', 'Ejecutado'],
        datasets: [{
          data: [p.inversionPresupuestada, p.inversionAcumulada],
          backgroundColor: [presupColor, ejecutadoColor],
          borderColor: ['rgba(29,95,164,0.6)', ejecutadoColor],
          borderWidth: 2,
          borderRadius: 6,
          borderSkipped: false,
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: ctx => ` ${p.moneda} ${formatMoney(ctx.raw)} M`
            },
            backgroundColor: 'rgba(13,31,56,0.9)',
            titleColor: 'rgba(255,255,255,0.7)',
            bodyColor: '#fff',
            padding: 10,
            cornerRadius: 6,
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            grid: { color: 'rgba(0,0,0,0.05)' },
            ticks: {
              font: { size: 10, family: "'DM Sans', sans-serif" },
              color: '#7a8695',
              callback: val => `${p.moneda} ${formatMoney(val)}`
            }
          },
          x: {
            grid: { display: false },
            ticks: {
              font: { size: 11, family: "'DM Sans', sans-serif", weight: '600' },
              color: '#3d4a5a',
            }
          }
        },
        animation: {
          duration: 800,
          easing: 'easeOutQuart',
        }
      }
    });
  }

  function getChartColor(estado) {
    const colors = {
      'en-curso':      'rgba(29,95,164,0.75)',
      'finalizado':    'rgba(26,122,69,0.75)',
      'paralizado':    'rgba(201,125,10,0.75)',
      'desfinanciado': 'rgba(191,60,43,0.75)',
    };
    return colors[estado] || 'rgba(13,31,56,0.6)';
  }

  /* =====================================================
     NAVBAR SCROLL
  ===================================================== */
  function initNavbar() {
    const navbar = $('#navbar');
    function onScroll() {
      if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Hamburger
    const btn = $('#nav-hamburger');
    const links = $('#nav-links');
    if (btn && links) {
      btn.addEventListener('click', () => {
        links.classList.toggle('open');
      });
      // Close on link click
      $$('a', links).forEach(a => {
        a.addEventListener('click', () => links.classList.remove('open'));
      });
    }

    // Smooth-close on nav link click
    $$('.nav-links a').forEach(link => {
      link.addEventListener('click', () => {
        if (links) links.classList.remove('open');
      });
    });
  }

  /* =====================================================
     SCROLL REVEAL (IntersectionObserver)
  ===================================================== */
  let revealObserver = null;

  function observeReveal() {
    if (!('IntersectionObserver' in window)) {
      // Fallback: just show everything
      $$('.reveal').forEach(el => el.classList.add('visible'));
      return;
    }
    if (revealObserver) revealObserver.disconnect();

    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

    $$('.reveal').forEach(el => revealObserver.observe(el));
  }

  function initScrollReveal() {
    // Mark static elements as reveal targets
    $$('.principle-card, .finance-card, .value-item, .mvv-card, .section-header').forEach((el, i) => {
      el.classList.add('reveal');
      el.style.transitionDelay = (i * 0.05) + 's';
    });
    observeReveal();
  }

  /* =====================================================
     PROGRESS BARS ANIMATION (in-viewport)
  ===================================================== */
  function initProgressBars() {
    const progressObs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const fills = $$('.progress-fill', entry.target.closest('.project-card') || document);
          fills.forEach(fill => {
            fill.style.width = fill.dataset.pct + '%';
          });
        }
      });
    }, { threshold: 0.3 });

    $$('.progress-track').forEach(track => progressObs.observe(track));
  }

  /* =====================================================
     KEYBOARD ACCESSIBILITY
  ===================================================== */
  function initKeyboard() {
    document.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        const card = e.target.closest('.project-card');
        if (card) {
          e.preventDefault();
          card.click();
        }
      }
    });
  }

  /* =====================================================
     INIT
  ===================================================== */
  function init() {
    if (!window.PROYECTOS) {
      console.error('Hilado: No se encontraron datos de proyectos. Verificá que data.js esté cargado.');
      return;
    }

    initNavbar();
    initFilters();
    initModal();
    renderGrid();
    initScrollReveal();
    initKeyboard();

    // Animate hero stats on load
    setTimeout(() => {
      $$('.hero-stat').forEach((stat, i) => {
        stat.style.opacity = '0';
        stat.style.transform = 'translateY(10px)';
        stat.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        setTimeout(() => {
          stat.style.opacity = '1';
          stat.style.transform = 'none';
        }, 600 + i * 100);
      });
    }, 0);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
