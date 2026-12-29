import gsap from 'gsap';
import {
  AMENITIES_CATALOG,
  CATEGORIES,
  RESERVATIONS_STORAGE_KEY,
  STAYS,
  WISHLIST_STORAGE_KEY,
} from '../data/stays.js';

const formatEuro = (n) => `€${Math.round(n).toLocaleString('en-US')}`;

const escapeHtml = (s) =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

const CATEGORY_ICONS = {
  All: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,
  Design: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 3 21 8.5 21 15.5 12 21 3 15.5 3 8.5"/><line x1="12" y1="21" x2="12" y2="12"/><polyline points="21 8.5 12 12 3 8.5"/></svg>`,
  Cabins: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 9.8V20h13V9.8"/><path d="M10 20v-5h4v5"/></svg>`,
  Beachfront: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 16c2.5-2 4.5 2 7 0s4.5 2 7 0 2.5 1 4 0"/><path d="M3 20c2.5-2 4.5 2 7 0s4.5 2 7 0 2.5 1 4 0"/><circle cx="17" cy="7" r="2.8"/></svg>`,
  'A-Frames': `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3 3.5 20h17L12 3Z"/><path d="M9.5 20 12 13l2.5 7"/><line x1="7.5" y1="12.5" x2="16.5" y2="12.5"/></svg>`,
  Lakefront: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 15c2-1.5 4 1.5 6 0s4 1.5 6 0 4 1.5 6 0"/><path d="M3 19c2-1.5 4 1.5 6 0s4 1.5 6 0 4 1.5 6 0"/><path d="m4 11 4.5-6 3.5 4.5L15 6l5 5"/></svg>`,
  Pools: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 15V6a2 2 0 0 1 4 0"/><path d="M13 15V6a2 2 0 0 1 4 0"/><line x1="7" y1="9.5" x2="13" y2="9.5"/><line x1="7" y1="13" x2="13" y2="13"/><path d="M3 18.5c2-1.4 4 1.4 6 0s4 1.4 6 0 4 1.4 6 0"/></svg>`,
  Minimalist: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="5" width="16" height="14" rx="1"/><line x1="12" y1="5" x2="12" y2="19"/><line x1="4" y1="12" x2="12" y2="12"/></svg>`,
};

const AMENITY_ICONS = {
  Fireplace: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3s4 4.2 4 8a4 4 0 0 1-8 0c0-1.6.9-3.4 2-4.6-.2 1.8.8 2.8 1.8 2.8 1 0 1.4-1.2 1.2-2.2"/><path d="M4 21h16"/></svg>`,
  Pool: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 15V6a2 2 0 0 1 4 0"/><path d="M13 15V6a2 2 0 0 1 4 0"/><line x1="7" y1="10" x2="13" y2="10"/><path d="M3 19c2-1.4 4 1.4 6 0s4 1.4 6 0 4 1.4 6 0"/></svg>`,
  Sauna: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 4v4M12 3v5M16 4v4"/><rect x="4" y="12" width="16" height="8" rx="1.5"/><line x1="4" y1="16" x2="20" y2="16"/></svg>`,
  Waterfront: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 14c2-1.5 4 1.5 6 0s4 1.5 6 0 4 1.5 6 0"/><path d="M3 19c2-1.5 4 1.5 6 0s4 1.5 6 0 4 1.5 6 0"/><circle cx="12" cy="7" r="3"/></svg>`,
  'EV Charger': `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="10" height="16" rx="1.5"/><path d="M14 9h3a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0v-6l-2-2"/><path d="m9.5 8-2 4h3l-2 4"/></svg>`,
  Workspace: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="1.5"/><line x1="2" y1="20" x2="22" y2="20"/><line x1="12" y1="16" x2="12" y2="20"/></svg>`,
  'Espresso Bar': `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Z"/><path d="M16 10h2a2.5 2.5 0 0 1 0 5h-2"/><path d="M7 4v2M11 4v2"/></svg>`,
  Terrace: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10h18L12 4 3 10Z"/><line x1="12" y1="10" x2="12" y2="20"/><line x1="6" y1="20" x2="18" y2="20"/></svg>`,
  'Soaking Tub': `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5v-3Z"/><path d="M6 12V7a2 2 0 0 1 4 0v1"/><line x1="7" y1="20" x2="6" y2="22"/><line x1="17" y1="20" x2="18" y2="22"/></svg>`,
  'High-Speed Wi-Fi': `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5a10 10 0 0 1 14 0"/><path d="M8.5 16a5 5 0 0 1 7 0"/><path d="M2 9a15 15 0 0 1 20 0"/><circle cx="12" cy="19.2" r="1" fill="currentColor"/></svg>`,
};

const HEART_SVG = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-9.5-9.2C1.2 8.2 3.2 5 6.6 5c2 0 3.6 1 5.4 3 1.8-2 3.4-3 5.4-3 3.4 0 5.4 3.2 4.1 6.3-2 4.6-9.5 9.2-9.5 9.2Z"/></svg>`;
const STAR_SVG = `<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 2.5 2.9 6.2 6.6.8-4.9 4.6 1.3 6.7L12 17.5 6.1 20.8l1.3-6.7-4.9-4.6 6.6-.8L12 2.5Z"/></svg>`;

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage errors
  }
}

export function createHavenUI() {
  const state = {
    searchQuery: '',
    nights: 5,
    guests: 2,
    category: 'All',
    savedOnly: false,
    showTotalBeforeTaxes: false,
    viewMode: 'list',
    selectedMapStayId: null,
    activeDetailStayId: null,
    detailNights: 5,
    detailGuests: 2,
    filters: {
      maxPrice: 350,
      minBedrooms: 0,
      guestFavoriteOnly: false,
      amenities: [],
    },
    draftFilters: null,
    cardPhotoIndex: {},
    wishlist: readStorage(WISHLIST_STORAGE_KEY, []),
    reservations: readStorage(RESERVATIONS_STORAGE_KEY, {}),
  };

  let toastTimer = null;

  function showToast(message) {
    const el = document.getElementById('haven-toast');
    if (!el) return;
    el.textContent = message;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 2400);
  }

  function getActiveFilterCount() {
    let count = 0;
    if (state.filters.maxPrice < 350) count += 1;
    if (state.filters.minBedrooms > 0) count += 1;
    if (state.filters.guestFavoriteOnly) count += 1;
    count += state.filters.amenities.length;
    return count;
  }

  function getFilteredStays(customFilters = state.filters) {
    const q = state.searchQuery.trim().toLowerCase();
    return STAYS.filter((s) => {
      if (state.savedOnly && !state.wishlist.includes(s.id)) return false;
      if (state.category !== 'All' && !s.categories.includes(state.category)) return false;
      if (q) {
        const hay = `${s.title} ${s.location} ${s.country} ${s.subtitle}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (state.guests > s.maxGuests) return false;
      if (s.nightlyPrice > customFilters.maxPrice) return false;
      if (s.bedrooms < customFilters.minBedrooms) return false;
      if (customFilters.guestFavoriteOnly && !s.guestFavorite) return false;
      if (
        customFilters.amenities.length > 0 &&
        !customFilters.amenities.every((a) => s.amenities.includes(a))
      ) {
        return false;
      }
      return true;
    });
  }

  function syncDebugHook() {
    window.__HAVEN_DEBUG__ = {
      viewMode: state.viewMode,
      category: state.category,
      searchQuery: state.searchQuery,
      nights: state.nights,
      guests: state.guests,
      showTotalBeforeTaxes: state.showTotalBeforeTaxes,
      savedOnly: state.savedOnly,
      wishlist: [...state.wishlist],
      reservations: { ...state.reservations },
      activeFilterCount: getActiveFilterCount(),
      filteredCount: getFilteredStays().length,
      selectedMapStayId: state.selectedMapStayId,
      activeDetailStayId: state.activeDetailStayId,
      canvasCount: document.querySelectorAll('canvas').length,
      hasPaymentInput: document.querySelectorAll('input[type="password"], input[name*="card"]').length,
    };
  }

  function formatCardPrice(stay) {
    if (state.showTotalBeforeTaxes) {
      return {
        amount: formatEuro(stay.nightlyPrice * state.nights),
        suffix: 'total before taxes',
        isTotal: true,
      };
    }
    return {
      amount: formatEuro(stay.nightlyPrice),
      suffix: 'night',
      isTotal: false,
    };
  }

  /* ------------------------------------------------------------------------
     Header & Category Bar Sync
     ------------------------------------------------------------------------ */
  function syncHeaderUI() {
    const nightsText = `${state.nights} nights`;
    const guestsText = `${state.guests} ${state.guests === 1 ? 'guest' : 'guests'}`;

    const hn = document.getElementById('header-nights-label');
    if (hn) hn.textContent = nightsText;
    const hg = document.getElementById('header-guests-label');
    if (hg) hg.textContent = guestsText;

    const pn = document.getElementById('popover-nights-val');
    if (pn) pn.textContent = String(state.nights);
    const pg = document.getElementById('popover-guests-val');
    if (pg) pg.textContent = String(state.guests);

    const mpTitle = document.getElementById('mobile-pill-title');
    if (mpTitle) mpTitle.textContent = state.searchQuery.trim() || 'Where to?';
    const mpSub = document.getElementById('mobile-pill-sub');
    if (mpSub) mpSub.textContent = `${nightsText} · ${guestsText}`;

    const mn = document.getElementById('mobile-nights-val');
    if (mn) mn.textContent = String(state.nights);
    const mg = document.getElementById('mobile-guests-val');
    if (mg) mg.textContent = String(state.guests);

    document.querySelectorAll('[data-night-preset]').forEach((btn) => {
      btn.classList.toggle('is-active', Number(btn.dataset.nightPreset) === state.nights);
    });

    const decN = document.getElementById('header-nights-dec');
    const incN = document.getElementById('header-nights-inc');
    if (decN) decN.disabled = state.nights <= 2;
    if (incN) incN.disabled = state.nights >= 14;

    const decG = document.getElementById('header-guests-dec');
    const incG = document.getElementById('header-guests-inc');
    if (decG) decG.disabled = state.guests <= 1;
    if (incG) incG.disabled = state.guests >= 8;

    const savedCount = document.getElementById('saved-count');
    if (savedCount) savedCount.textContent = String(state.wishlist.length);

    const savedBtn = document.getElementById('saved-toggle-btn');
    if (savedBtn) {
      savedBtn.classList.toggle('is-active', state.savedOnly);
      savedBtn.setAttribute('aria-pressed', String(state.savedOnly));
    }

    const badge = document.getElementById('filters-badge');
    const filterCount = getActiveFilterCount();
    if (badge) {
      badge.textContent = String(filterCount);
      badge.hidden = filterCount === 0;
    }

    const taxBtn = document.getElementById('tax-toggle-btn');
    const taxTrack = document.getElementById('tax-switch-track');
    if (taxBtn) taxBtn.setAttribute('aria-checked', String(state.showTotalBeforeTaxes));
    if (taxTrack) taxTrack.classList.toggle('is-on', state.showTotalBeforeTaxes);
  }

  function renderCategories() {
    const container = document.getElementById('category-list');
    if (!container) return;
    container.innerHTML = CATEGORIES.map(
      (cat) => `
        <button
          type="button"
          class="cat-btn ${state.category === cat.id ? 'is-active' : ''}"
          data-category="${escapeHtml(cat.id)}"
          aria-pressed="${state.category === cat.id}"
        >
          ${CATEGORY_ICONS[cat.id] || ''}
          <span>${escapeHtml(cat.label)}</span>
        </button>
      `
    ).join('');

    container.querySelectorAll('[data-category]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.category = btn.dataset.category;
        renderCategories();
        renderListings();
        if (state.viewMode === 'map') renderMap();
      });
    });
  }

  /* ------------------------------------------------------------------------
     Listing Grid & In-Card Carousel
     ------------------------------------------------------------------------ */
  function renderListings(animate = false) {
    syncHeaderUI();
    const grid = document.getElementById('stays-grid');
    const empty = document.getElementById('empty-state');
    const metaRow = document.getElementById('results-meta-row');
    const metaText = document.getElementById('results-summary-text');
    if (!grid || !empty) return;

    const stays = getFilteredStays();
    const hasActiveConstraint =
      state.searchQuery.trim() !== '' ||
      state.category !== 'All' ||
      state.savedOnly ||
      state.guests > 2 ||
      getActiveFilterCount() > 0;

    if (metaRow && metaText) {
      metaRow.hidden = !hasActiveConstraint;
      const scope = state.savedOnly ? 'saved stay' : 'stay';
      metaText.textContent = `${stays.length} ${scope}${stays.length === 1 ? '' : 's'}${
        state.searchQuery.trim() ? ` matching “${state.searchQuery.trim()}”` : ''
      }`;
    }

    if (stays.length === 0) {
      grid.innerHTML = '';
      empty.hidden = false;
      syncDebugHook();
      return;
    }

    empty.hidden = true;
    grid.innerHTML = stays
      .map((stay) => {
        const idx = state.cardPhotoIndex[stay.id] || 0;
        const imgSrc = stay.images[idx] || stay.images[0];
        const saved = state.wishlist.includes(stay.id);
        const price = formatCardPrice(stay);

        return `
          <article class="stay-card" data-stay-id="${escapeHtml(stay.id)}">
            <div class="card-media">
              <img
                src="${escapeHtml(imgSrc)}"
                alt="${escapeHtml(stay.title)} in ${escapeHtml(stay.location)}"
                class="card-img"
                loading="lazy"
              />
              ${stay.guestFavorite ? `<span class="card-badge">Guest favorite</span>` : ''}
              <button
                type="button"
                class="heart-btn ${saved ? 'is-saved' : ''}"
                data-wishlist-btn="${escapeHtml(stay.id)}"
                aria-label="${saved ? 'Remove from saved' : 'Save stay'}: ${escapeHtml(stay.title)}"
                aria-pressed="${saved}"
              >${HEART_SVG}</button>

              <button
                type="button"
                class="carousel-arrow carousel-prev"
                data-carousel-dir="-1"
                data-carousel-stay="${escapeHtml(stay.id)}"
                aria-label="Previous photo"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
              </button>
              <button
                type="button"
                class="carousel-arrow carousel-next"
                data-carousel-dir="1"
                data-carousel-stay="${escapeHtml(stay.id)}"
                aria-label="Next photo"
              >
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
              </button>

              <div class="carousel-dots" aria-hidden="true">
                ${stay.images
                  .map((_, i) => `<span class="carousel-dot ${i === idx ? 'is-active' : ''}"></span>`)
                  .join('')}
              </div>
            </div>

            <div class="card-info">
              <div class="card-row-top">
                <h2 class="card-location">${escapeHtml(stay.location)}</h2>
                <span class="card-rating">${STAR_SVG} ${stay.rating.toFixed(2)}</span>
              </div>
              <div class="card-sub">${escapeHtml(stay.subtitle)} · ${stay.maxGuests} guests</div>
              <div class="card-sub">${escapeHtml(stay.dateRange)}</div>
              <div class="card-price-row ${price.isTotal ? 'is-total' : ''}">
                <strong>${price.amount}</strong> ${escapeHtml(price.suffix)}
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    grid.querySelectorAll('.stay-card').forEach((card) => {
      const stayId = card.dataset.stayId;
      card.addEventListener('click', (e) => {
        if (e.target.closest('[data-wishlist-btn]') || e.target.closest('[data-carousel-stay]')) {
          return;
        }
        openDetailModal(stayId);
      });
    });

    grid.querySelectorAll('[data-wishlist-btn]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleWishlist(btn.dataset.wishlistBtn, btn);
      });
    });

    grid.querySelectorAll('[data-carousel-stay]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        cycleCardPhoto(btn.dataset.carouselStay, Number(btn.dataset.carouselDir));
      });
    });

    if (animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.fromTo(
        grid.querySelectorAll('.stay-card'),
        { opacity: 0, y: 12 },
        {
          opacity: 1,
          y: 0,
          duration: 0.38,
          stagger: 0.04,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        }
      );
    }

    syncDebugHook();
  }

  function cycleCardPhoto(stayId, dir) {
    const stay = STAYS.find((s) => s.id === stayId);
    if (!stay) return;
    const total = stay.images.length;
    const current = state.cardPhotoIndex[stayId] || 0;
    const next = (current + dir + total) % total;
    state.cardPhotoIndex[stayId] = next;

    const card = document.querySelector(`.stay-card[data-stay-id="${stayId}"]`);
    if (card) {
      const img = card.querySelector('.card-img');
      if (img) img.src = stay.images[next];
      card.querySelectorAll('.carousel-dot').forEach((dot, i) => {
        dot.classList.toggle('is-active', i === next);
      });
    }
  }

  function toggleWishlist(stayId, triggerBtn = null) {
    const exists = state.wishlist.includes(stayId);
    if (exists) {
      state.wishlist = state.wishlist.filter((id) => id !== stayId);
      showToast('Removed from Saved');
    } else {
      state.wishlist = [...state.wishlist, stayId];
      showToast('Saved to wishlist');
      if (triggerBtn) {
        triggerBtn.classList.add('pop');
        setTimeout(() => triggerBtn.classList.remove('pop'), 220);
      }
    }
    writeStorage(WISHLIST_STORAGE_KEY, state.wishlist);

    if (triggerBtn) {
      const isSaved = state.wishlist.includes(stayId);
      triggerBtn.classList.toggle('is-saved', isSaved);
      triggerBtn.setAttribute('aria-pressed', String(isSaved));
    }

    syncHeaderUI();
    if (state.savedOnly) {
      renderListings();
      if (state.viewMode === 'map') renderMap();
    }
    if (state.activeDetailStayId === stayId) {
      syncDetailSaveButton(stayId);
    }
    syncDebugHook();
  }

  /* ------------------------------------------------------------------------
     Interactive Map View
     ------------------------------------------------------------------------ */
  function renderMap() {
    const pinsLayer = document.getElementById('map-pins-layer');
    const miniCard = document.getElementById('map-mini-card');
    if (!pinsLayer || !miniCard) return;

    const stays = getFilteredStays();
    if (
      state.selectedMapStayId &&
      !stays.some((s) => s.id === state.selectedMapStayId)
    ) {
      state.selectedMapStayId = null;
    }

    pinsLayer.innerHTML = stays
      .map((stay) => {
        const price = formatCardPrice(stay);
        const selected = state.selectedMapStayId === stay.id;
        return `
          <button
            type="button"
            class="map-pin ${selected ? 'is-selected' : ''}"
            style="left: ${stay.mapX}%; top: ${stay.mapY}%;"
            data-map-pin="${escapeHtml(stay.id)}"
            aria-label="${escapeHtml(stay.title)} ${price.amount}"
          >${price.amount}</button>
        `;
      })
      .join('');

    pinsLayer.querySelectorAll('[data-map-pin]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedMapStayId = btn.dataset.mapPin;
        renderMap();
      });
    });

    const activeStay = stays.find((s) => s.id === state.selectedMapStayId);
    if (!activeStay) {
      miniCard.hidden = true;
      miniCard.innerHTML = '';
    } else {
      const price = formatCardPrice(activeStay);
      miniCard.hidden = false;
      miniCard.innerHTML = `
        <div class="mini-card-media">
          <img src="${escapeHtml(activeStay.images[0])}" alt="${escapeHtml(activeStay.title)}" />
          <button type="button" class="mini-card-close" id="mini-card-close" aria-label="Close preview">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
          </button>
        </div>
        <div class="mini-card-body">
          <div class="card-row-top">
            <span class="mini-card-title">${escapeHtml(activeStay.title)}</span>
            <span class="card-rating">${STAR_SVG} ${activeStay.rating.toFixed(2)}</span>
          </div>
          <div class="card-sub">${escapeHtml(activeStay.location)}</div>
          <div class="mini-card-footer">
            <span class="card-price-row ${price.isTotal ? 'is-total' : ''}" style="margin:0"><strong>${price.amount}</strong> ${escapeHtml(price.suffix)}</span>
            <button type="button" class="mini-view-btn" id="mini-card-view-btn">View details</button>
          </div>
        </div>
      `;

      document.getElementById('mini-card-close')?.addEventListener('click', () => {
        state.selectedMapStayId = null;
        renderMap();
      });
      document.getElementById('mini-card-view-btn')?.addEventListener('click', () => {
        openDetailModal(activeStay.id);
      });
    }

    syncDebugHook();
  }

  function setViewMode(mode) {
    state.viewMode = mode;
    const listView = document.getElementById('list-view');
    const mapView = document.getElementById('map-view');
    const label = document.getElementById('map-toggle-label');
    const icon = document.getElementById('map-toggle-icon');

    const isMap = mode === 'map';
    if (listView) listView.hidden = isMap;
    if (mapView) mapView.hidden = !isMap;
    if (label) label.textContent = isMap ? 'Show list' : 'Show map';
    if (icon) {
      icon.innerHTML = isMap
        ? `<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>`
        : `<polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/>`;
    }

    if (isMap) renderMap();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    syncDebugHook();
  }

  /* ------------------------------------------------------------------------
     Filters Modal
     ------------------------------------------------------------------------ */
  function renderFiltersModal() {
    const draft = state.draftFilters;
    if (!draft) return;

    const slider = document.getElementById('filter-max-price');
    const priceLabel = document.getElementById('filter-max-price-label');
    if (slider) slider.value = String(draft.maxPrice);
    if (priceLabel) priceLabel.textContent = formatEuro(draft.maxPrice);

    document.querySelectorAll('[data-min-bedrooms]').forEach((btn) => {
      btn.classList.toggle('is-active', Number(btn.dataset.minBedrooms) === draft.minBedrooms);
    });

    const favSwitch = document.getElementById('filter-favorite-switch');
    if (favSwitch) {
      favSwitch.classList.toggle('is-on', draft.guestFavoriteOnly);
      favSwitch.setAttribute('aria-checked', String(draft.guestFavoriteOnly));
    }

    const amGrid = document.getElementById('filter-amenities-grid');
    if (amGrid) {
      amGrid.innerHTML = AMENITIES_CATALOG.map((am) => {
        const active = draft.amenities.includes(am);
        return `<button type="button" class="choice-pill ${active ? 'is-active' : ''}" data-draft-amenity="${escapeHtml(am)}">${escapeHtml(am)}</button>`;
      }).join('');

      amGrid.querySelectorAll('[data-draft-amenity]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const name = btn.dataset.draftAmenity;
          if (draft.amenities.includes(name)) {
            draft.amenities = draft.amenities.filter((a) => a !== name);
          } else {
            draft.amenities.push(name);
          }
          renderFiltersModal();
        });
      });
    }

    const applyBtn = document.getElementById('filters-apply-btn');
    if (applyBtn) {
      const count = getFilteredStays(draft).length;
      applyBtn.textContent = `Show ${count} ${count === 1 ? 'stay' : 'stays'}`;
    }
  }

  function openFiltersModal() {
    closePopovers();
    state.draftFilters = {
      maxPrice: state.filters.maxPrice,
      minBedrooms: state.filters.minBedrooms,
      guestFavoriteOnly: state.filters.guestFavoriteOnly,
      amenities: [...state.filters.amenities],
    };
    renderFiltersModal();
    openModalById('filters-modal');
  }

  /* ------------------------------------------------------------------------
     Listing Detail & Booking Calculator Modal
     ------------------------------------------------------------------------ */
  function syncDetailSaveButton(stayId) {
    const btn = document.getElementById('detail-save-btn');
    const lbl = document.getElementById('detail-save-label');
    const saved = state.wishlist.includes(stayId);
    if (btn) btn.classList.toggle('is-saved', saved);
    if (lbl) lbl.textContent = saved ? 'Saved' : 'Save';
  }

  function renderDetailBody(stay) {
    const body = document.getElementById('detail-body');
    if (!body) return;

    const nightsSubtotal = stay.nightlyPrice * state.detailNights;
    const serviceFee = Math.round(nightsSubtotal * 0.07);
    const total = nightsSubtotal + stay.cleaningFee + serviceFee;
    const reservation = state.reservations[stay.id];

    body.innerHTML = `
      <div class="detail-title-row">
        <h2 class="detail-title" id="detail-modal-title">${escapeHtml(stay.title)}</h2>
        <div class="detail-subtitle-row">
          <span class="card-rating">${STAR_SVG} <strong>${stay.rating.toFixed(2)}</strong> · ${stay.reviews} reviews</span>
          <span aria-hidden="true">·</span>
          <span>${escapeHtml(stay.location)}</span>
          ${stay.guestFavorite ? `<span aria-hidden="true">·</span><strong>Guest favorite</strong>` : ''}
        </div>
      </div>

      <div class="detail-gallery">
        <div class="gallery-main">
          <img src="${escapeHtml(stay.images[0])}" alt="${escapeHtml(stay.title)}" />
        </div>
        <div class="gallery-side">
          <img src="${escapeHtml(stay.images[1])}" alt="${escapeHtml(stay.title)} interior detail" />
          <img src="${escapeHtml(stay.images[2])}" alt="${escapeHtml(stay.title)} living space" />
        </div>
      </div>

      <div class="detail-grid">
        <div>
          <div class="detail-host-row">
            <div>
              <h3 class="detail-host-title">${escapeHtml(stay.subtitle)} hosted by ${escapeHtml(stay.host.name)}</h3>
              <p class="detail-specs">${stay.maxGuests} guests · ${stay.bedrooms} ${stay.bedrooms === 1 ? 'bedroom' : 'bedrooms'} · ${stay.beds} ${stay.beds === 1 ? 'bed' : 'beds'} · ${stay.baths} ${stay.baths === 1 ? 'bath' : 'baths'}</p>
            </div>
            ${stay.host.superhost ? `<span class="host-badge-pill">Superhost · ${stay.host.years} yrs</span>` : `<span class="host-badge-pill">${stay.host.years} yrs hosting</span>`}
          </div>

          <p class="detail-description">${escapeHtml(stay.description)}</p>

          <div class="detail-amenities-block">
            <h3 class="detail-section-h">What this place offers</h3>
            <div class="detail-amenities-grid">
              ${stay.amenities
                .map(
                  (am) => `
                    <div class="amenity-item">
                      ${AMENITY_ICONS[am] || ''}
                      <span>${escapeHtml(am)}</span>
                    </div>
                  `
                )
                .join('')}
            </div>
          </div>
        </div>

        <aside class="booking-card" aria-label="Booking calculator">
          <div class="booking-head">
            <div class="booking-rate">${formatEuro(stay.nightlyPrice)} <span>night</span></div>
            <span class="card-rating">${STAR_SVG} ${stay.rating.toFixed(2)}</span>
          </div>

          <div class="booking-controls">
            <div class="booking-ctrl-row">
              <div>
                <div class="booking-ctrl-label">Nights</div>
                <div class="booking-ctrl-sub">${escapeHtml(stay.dateRange)}</div>
              </div>
              <div class="stepper">
                <button type="button" class="stepper-btn" id="detail-nights-dec" ${state.detailNights <= 2 ? 'disabled' : ''} aria-label="Decrease nights">−</button>
                <span class="stepper-val">${state.detailNights}</span>
                <button type="button" class="stepper-btn" id="detail-nights-inc" ${state.detailNights >= 14 ? 'disabled' : ''} aria-label="Increase nights">+</button>
              </div>
            </div>
            <div class="booking-ctrl-row">
              <div>
                <div class="booking-ctrl-label">Guests</div>
                <div class="booking-ctrl-sub">Max ${stay.maxGuests} guests</div>
              </div>
              <div class="stepper">
                <button type="button" class="stepper-btn" id="detail-guests-dec" ${state.detailGuests <= 1 ? 'disabled' : ''} aria-label="Decrease guests">−</button>
                <span class="stepper-val">${state.detailGuests}</span>
                <button type="button" class="stepper-btn" id="detail-guests-inc" ${state.detailGuests >= stay.maxGuests ? 'disabled' : ''} aria-label="Increase guests">+</button>
              </div>
            </div>
          </div>

          <button type="button" class="btn btn-coral btn-full" id="detail-reserve-btn">
            ${reservation ? 'Update demo reservation' : 'Reserve'}
          </button>
          <p class="booking-note">Portfolio demo only — no payment or card required.</p>

          <div class="booking-breakdown">
            <div class="breakdown-row">
              <span>${formatEuro(stay.nightlyPrice)} × ${state.detailNights} nights</span>
              <span>${formatEuro(nightsSubtotal)}</span>
            </div>
            <div class="breakdown-row">
              <span>Cleaning fee</span>
              <span>${formatEuro(stay.cleaningFee)}</span>
            </div>
            <div class="breakdown-row">
              <span>Haven service fee</span>
              <span>${formatEuro(serviceFee)}</span>
            </div>
            <div class="breakdown-row is-total">
              <span>Total before taxes</span>
              <span>${formatEuro(total)}</span>
            </div>
          </div>

          ${
            reservation
              ? `
                <div class="reserve-confirm" id="reserve-confirm">
                  <strong>Portfolio Demo Reservation Saved</strong>
                  <span>${reservation.nights} nights · ${reservation.guests} ${reservation.guests === 1 ? 'guest' : 'guests'} · ${formatEuro(reservation.total)}</span>
                  <div class="reserve-confirm-actions">
                    <span>Saved locally</span>
                    <button type="button" class="text-reset-link" id="detail-cancel-res-btn">Cancel</button>
                  </div>
                </div>
              `
              : ''
          }
        </aside>
      </div>
    `;

    document.getElementById('detail-nights-dec')?.addEventListener('click', () => {
      state.detailNights = Math.max(2, state.detailNights - 1);
      renderDetailBody(stay);
    });
    document.getElementById('detail-nights-inc')?.addEventListener('click', () => {
      state.detailNights = Math.min(14, state.detailNights + 1);
      renderDetailBody(stay);
    });
    document.getElementById('detail-guests-dec')?.addEventListener('click', () => {
      state.detailGuests = Math.max(1, state.detailGuests - 1);
      renderDetailBody(stay);
    });
    document.getElementById('detail-guests-inc')?.addEventListener('click', () => {
      state.detailGuests = Math.min(stay.maxGuests, state.detailGuests + 1);
      renderDetailBody(stay);
    });

    document.getElementById('detail-reserve-btn')?.addEventListener('click', () => {
      state.reservations[stay.id] = {
        stayId: stay.id,
        title: stay.title,
        nights: state.detailNights,
        guests: state.detailGuests,
        total,
        savedAt: new Date().toISOString(),
      };
      writeStorage(RESERVATIONS_STORAGE_KEY, state.reservations);
      showToast('Demo reservation saved');
      renderDetailBody(stay);
      syncDebugHook();
    });

    document.getElementById('detail-cancel-res-btn')?.addEventListener('click', () => {
      delete state.reservations[stay.id];
      writeStorage(RESERVATIONS_STORAGE_KEY, state.reservations);
      showToast('Demo reservation cleared');
      renderDetailBody(stay);
      syncDebugHook();
    });
  }

  function openDetailModal(stayId) {
    const stay = STAYS.find((s) => s.id === stayId);
    if (!stay) return;
    closePopovers();
    state.activeDetailStayId = stayId;
    state.detailNights = state.nights;
    state.detailGuests = Math.min(state.guests, stay.maxGuests);
    syncDetailSaveButton(stayId);
    renderDetailBody(stay);
    openModalById('detail-modal');
    syncDebugHook();
  }

  /* ------------------------------------------------------------------------
     Modals & Popovers Helpers
     ------------------------------------------------------------------------ */
  function closePopovers() {
    document.getElementById('nights-popover')?.setAttribute('hidden', '');
    document.getElementById('guests-popover')?.setAttribute('hidden', '');
    document.getElementById('nights-popover-trigger')?.setAttribute('aria-expanded', 'false');
    document.getElementById('guests-popover-trigger')?.setAttribute('aria-expanded', 'false');
  }

  function openModalById(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const card = modal.querySelector('.modal-card');
      if (card) {
        gsap.fromTo(
          card,
          { opacity: 0, y: 14, scale: 0.985 },
          { opacity: 1, y: 0, scale: 1, duration: 0.24, ease: 'power2.out', clearProps: 'transform,opacity' }
        );
      }
    }
  }

  function closeAllModals() {
    ['filters-modal', 'detail-modal', 'mobile-search-modal', 'host-modal'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.hidden = true;
    });
    state.activeDetailStayId = null;
    document.body.style.overflow = '';
    syncDebugHook();
  }

  function resetAllFilters() {
    state.searchQuery = '';
    state.category = 'All';
    state.savedOnly = false;
    state.guests = 2;
    state.filters = {
      maxPrice: 350,
      minBedrooms: 0,
      guestFavoriteOnly: false,
      amenities: [],
    };
    const input = document.getElementById('search-where-input');
    if (input) input.value = '';
    const mInput = document.getElementById('mobile-where-input');
    if (mInput) mInput.value = '';
    renderCategories();
    renderListings(true);
    if (state.viewMode === 'map') renderMap();
  }

  /* ------------------------------------------------------------------------
     Event Binding
     ------------------------------------------------------------------------ */
  function bindControls() {
    // Brand reset
    document.getElementById('brand-reset')?.addEventListener('click', (e) => {
      e.preventDefault();
      resetAllFilters();
      setViewMode('list');
    });

    // Live Where input
    const whereInput = document.getElementById('search-where-input');
    whereInput?.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      renderListings();
      if (state.viewMode === 'map') renderMap();
    });

    // Search submit button
    document.getElementById('search-submit-btn')?.addEventListener('click', () => {
      closePopovers();
      renderListings(true);
      if (state.viewMode === 'map') renderMap();
    });

    // Popovers toggle
    const togglePopover = (popoverId, triggerId) => {
      const pop = document.getElementById(popoverId);
      const trg = document.getElementById(triggerId);
      if (!pop || !trg) return;
      const willOpen = pop.hidden;
      closePopovers();
      if (willOpen) {
        pop.hidden = false;
        trg.setAttribute('aria-expanded', 'true');
      }
    };

    document.getElementById('nights-popover-trigger')?.addEventListener('click', () => {
      togglePopover('nights-popover', 'nights-popover-trigger');
    });
    document.getElementById('guests-popover-trigger')?.addEventListener('click', () => {
      togglePopover('guests-popover', 'guests-popover-trigger');
    });

    // Header nights stepper & presets
    document.getElementById('header-nights-dec')?.addEventListener('click', () => {
      state.nights = Math.max(2, state.nights - 1);
      renderListings();
      if (state.viewMode === 'map') renderMap();
    });
    document.getElementById('header-nights-inc')?.addEventListener('click', () => {
      state.nights = Math.min(14, state.nights + 1);
      renderListings();
      if (state.viewMode === 'map') renderMap();
    });
    document.querySelectorAll('[data-night-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.nights = Number(btn.dataset.nightPreset);
        renderListings();
        if (state.viewMode === 'map') renderMap();
      });
    });

    // Header guests stepper
    document.getElementById('header-guests-dec')?.addEventListener('click', () => {
      state.guests = Math.max(1, state.guests - 1);
      renderListings();
      if (state.viewMode === 'map') renderMap();
    });
    document.getElementById('header-guests-inc')?.addEventListener('click', () => {
      state.guests = Math.min(8, state.guests + 1);
      renderListings();
      if (state.viewMode === 'map') renderMap();
    });

    // Saved filter toggle
    document.getElementById('saved-toggle-btn')?.addEventListener('click', () => {
      state.savedOnly = !state.savedOnly;
      renderListings(true);
      if (state.viewMode === 'map') renderMap();
    });

    // Tax toggle
    document.getElementById('tax-toggle-btn')?.addEventListener('click', () => {
      state.showTotalBeforeTaxes = !state.showTotalBeforeTaxes;
      renderListings();
      if (state.viewMode === 'map') renderMap();
    });

    // Floating map toggle
    document.getElementById('map-toggle-btn')?.addEventListener('click', () => {
      setViewMode(state.viewMode === 'list' ? 'map' : 'list');
    });

    // Filters triggers & modal actions
    document.querySelectorAll('[data-open-filters]').forEach((btn) => {
      btn.addEventListener('click', openFiltersModal);
    });
    document.getElementById('filter-max-price')?.addEventListener('input', (e) => {
      if (!state.draftFilters) return;
      state.draftFilters.maxPrice = Number(e.target.value);
      renderFiltersModal();
    });
    document.querySelectorAll('[data-min-bedrooms]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!state.draftFilters) return;
        state.draftFilters.minBedrooms = Number(btn.dataset.minBedrooms);
        renderFiltersModal();
      });
    });
    document.getElementById('filter-favorite-switch')?.addEventListener('click', () => {
      if (!state.draftFilters) return;
      state.draftFilters.guestFavoriteOnly = !state.draftFilters.guestFavoriteOnly;
      renderFiltersModal();
    });
    document.getElementById('filters-clear-btn')?.addEventListener('click', () => {
      state.draftFilters = {
        maxPrice: 350,
        minBedrooms: 0,
        guestFavoriteOnly: false,
        amenities: [],
      };
      renderFiltersModal();
    });
    document.getElementById('filters-apply-btn')?.addEventListener('click', () => {
      if (state.draftFilters) {
        state.filters = {
          maxPrice: state.draftFilters.maxPrice,
          minBedrooms: state.draftFilters.minBedrooms,
          guestFavoriteOnly: state.draftFilters.guestFavoriteOnly,
          amenities: [...state.draftFilters.amenities],
        };
      }
      closeAllModals();
      renderListings(true);
      if (state.viewMode === 'map') renderMap();
    });

    // Detail save button
    document.getElementById('detail-save-btn')?.addEventListener('click', () => {
      if (state.activeDetailStayId) toggleWishlist(state.activeDetailStayId);
    });

    // Empty & inline resets
    document.getElementById('inline-reset-btn')?.addEventListener('click', resetAllFilters);
    document.getElementById('empty-reset-btn')?.addEventListener('click', resetAllFilters);

    // Mobile search modal
    document.getElementById('mobile-search-trigger')?.addEventListener('click', () => {
      const mInput = document.getElementById('mobile-where-input');
      if (mInput) mInput.value = state.searchQuery;
      syncHeaderUI();
      openModalById('mobile-search-modal');
    });
    document.getElementById('mobile-nights-dec')?.addEventListener('click', () => {
      state.nights = Math.max(2, state.nights - 1);
      syncHeaderUI();
    });
    document.getElementById('mobile-nights-inc')?.addEventListener('click', () => {
      state.nights = Math.min(14, state.nights + 1);
      syncHeaderUI();
    });
    document.getElementById('mobile-guests-dec')?.addEventListener('click', () => {
      state.guests = Math.max(1, state.guests - 1);
      syncHeaderUI();
    });
    document.getElementById('mobile-guests-inc')?.addEventListener('click', () => {
      state.guests = Math.min(8, state.guests + 1);
      syncHeaderUI();
    });
    document.getElementById('mobile-search-clear')?.addEventListener('click', () => {
      const mInput = document.getElementById('mobile-where-input');
      if (mInput) mInput.value = '';
      state.searchQuery = '';
      state.nights = 5;
      state.guests = 2;
      syncHeaderUI();
    });
    document.getElementById('mobile-search-apply')?.addEventListener('click', () => {
      const mInput = document.getElementById('mobile-where-input');
      if (mInput) state.searchQuery = mInput.value;
      const dInput = document.getElementById('search-where-input');
      if (dInput) dInput.value = state.searchQuery;
      closeAllModals();
      renderListings(true);
      if (state.viewMode === 'map') renderMap();
    });

    // Host modal
    document.getElementById('open-host-btn')?.addEventListener('click', () => openModalById('host-modal'));
    document.getElementById('footer-host-btn')?.addEventListener('click', () => openModalById('host-modal'));

    // Footer category jumps & demo links
    document.querySelectorAll('[data-cat-jump]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.category = btn.dataset.catJump;
        setViewMode('list');
        renderCategories();
        renderListings(true);
      });
    });
    document.querySelectorAll('[data-footer-notice]').forEach((a) => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        showToast(`${a.dataset.footerNotice} — demo concept link`);
      });
    });

    // Close modals via X or backdrop
    document.querySelectorAll('[data-close-modal]').forEach((btn) => {
      btn.addEventListener('click', closeAllModals);
    });
    document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) closeAllModals();
      });
    });
  }

  function init() {
    renderCategories();
    renderListings(true);
    bindControls();
    syncDebugHook();
  }

  return {
    init,
    closePopovers,
    closeAllModals,
  };
}
