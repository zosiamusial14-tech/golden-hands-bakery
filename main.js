// ============================================================
// Golden Hands Bakery — Main JS
// ============================================================

document.addEventListener('DOMContentLoaded', () => {

  // ── Open/Closed status ──────────────────────────────────
  function updateHoursStatus() {
    const now = new Date();
    const day = now.getDay(); // 0=Sun, 1=Mon...
    const mins = now.getHours() * 60 + now.getMinutes();
    // Remap: JS Sunday=0, our array Mon=0
    const idx = day === 0 ? 6 : day - 1;
    const todayHours = BAKERY.hoursMinutes[idx];
    const isOpen = mins >= todayHours.open && mins < todayHours.close;
    const todayLabel = BAKERY.hours[idx];

    const dot = document.getElementById('hours-dot');
    const statusText = document.getElementById('hours-status');
    if (!dot || !statusText) return;

    if (isOpen) {
      dot.className = 'hours-dot';
      statusText.textContent = `Open now · Closes ${todayLabel.close}`;
    } else {
      dot.className = 'hours-dot closed';
      // Find next open time
      const tomorrow = (idx + 1) % 7;
      statusText.textContent = `Closed · Opens ${BAKERY.hours[tomorrow].open} ${BAKERY.hours[tomorrow].short}`;
    }

    // Highlight today in hours table
    const rows = document.querySelectorAll('.hours-table tr');
    rows.forEach((row, i) => {
      if (i === idx) row.classList.add('today');
    });
  }

  updateHoursStatus();

  // ── Build featured section ───────────────────────────────
  const FEATURED = [
    {
      name: "Berry Glazed Fritters",
      desc: "Thick, glossy berry glaze piled high on pillowy yeast donuts — fresh fruit flavor in every bite.",
      emoji: "🍓",
      tag: "Fan Favorite",
      img: "assets/images/berry-glazed-fritters.jpg",
      alt: "Tray of berry-glazed fritters fresh from the bakery",
    },
    {
      name: "Strawberry Cream Twists",
      desc: "Twisted pastry with strawberry glaze and fresh cream — a beautiful specialty item.",
      emoji: "🌸",
      tag: "Specialty",
      img: "assets/images/strawberry-cream-twists.jpg",
      alt: "Strawberry cream twist pastries",
    },
    {
      name: "Cinnamon Roll",
      desc: "Soft, warm, glazed swirl — and that golden long john alongside? Both made fresh this morning.",
      emoji: "🌀",
      tag: "Weekend Favorite",
      img: "assets/images/cinnamon-roll-and-long-john.jpg",
      alt: "Glazed cinnamon roll next to a sliced open golden long john pastry",
    },
    {
      name: "Cream Swirl Donut",
      desc: "Sugar-dusted yeast donut topped with a rosette of silky cinnamon cream. A Golden Hands specialty.",
      emoji: "☁️",
      tag: "Only Here",
      img: "assets/images/cream-topped-sugar-donut.jpg",
      alt: "Sugar-dusted donut topped with a swirl of cinnamon cream frosting",
    },
    {
      name: "Jumbo Muffins",
      desc: "Baked every morning — blueberry bran and double chocolate. Crisp domed top, tender crumb.",
      emoji: "🫐",
      tag: "Baked Daily",
      img: "assets/images/jumbo-muffins.jpg",
      alt: "Blueberry bran muffin and chocolate muffin side by side",
    },
    {
      name: "Apple Fritter",
      desc: "Our #1 bestseller. Chunky real apples, cinnamon, irregular and gorgeous — people drive across Cincinnati for these.",
      emoji: "🍎",
      tag: "Best Seller",
      img: null,
      alt: "Apple fritter donut",
    },
  ];

  const featuredGrid = document.getElementById('featured-grid');
  if (featuredGrid) {
    featuredGrid.innerHTML = FEATURED.map(item => `
      <article class="featured-card fade-up" role="listitem">
        ${item.img
          ? `<img class="featured-photo" src="${item.img}" alt="${item.alt}" loading="lazy" />`
          : `<div class="featured-img-placeholder" aria-hidden="true">
               <span style="font-size:3.5rem">${item.emoji}</span>
               <span>Photo coming soon</span>
             </div>`
        }
        <div class="featured-body">
          <div class="featured-name">${item.name}</div>
          <div class="featured-desc">${item.desc}</div>
          <span class="featured-tag">${item.tag}</span>
        </div>
      </article>
    `).join('');
  }

  // ── Build full menu ──────────────────────────────────────
  const menuContainer = document.getElementById('menu-categories');
  if (menuContainer) {
    menuContainer.innerHTML = MENU.map(cat => `
      <div class="menu-category fade-up">
        <div class="menu-category-title">
          <span class="menu-cat-icon" aria-hidden="true">${cat.icon}</span>
          <span class="menu-cat-name">${cat.category}</span>
        </div>
        ${cat.note ? `<p class="menu-cat-note">${cat.note}</p>` : ''}
        <ul class="menu-items">
          ${cat.items.map(item => `
            <li class="menu-item">
              <div class="menu-item-left">
                <div class="menu-item-name">${item.name}</div>
                ${item.description ? `<div class="menu-item-desc">${item.description}</div>` : ''}
              </div>
              ${item.price ? `<div class="menu-item-price">${item.price}</div>` : ''}
            </li>
          `).join('')}
        </ul>
      </div>
    `).join('');
  }

  // ── Build reviews ────────────────────────────────────────
  const reviewsGrid = document.getElementById('reviews-grid');
  if (reviewsGrid) {
    reviewsGrid.innerHTML = REVIEWS.map(r => `
      <article class="review-card fade-up">
        <div class="review-stars" aria-label="${r.stars} out of 5 stars">${'★'.repeat(r.stars)}</div>
        <p class="review-text">"${r.text}"</p>
        <div class="review-author">
          <div class="review-avatar" aria-hidden="true">👤</div>
          <div>
            <div class="review-name">${r.author}</div>
            <div class="review-source">${r.source} Review</div>
          </div>
        </div>
      </article>
    `).join('');
  }

  // ── Build hours table ────────────────────────────────────
  const hoursTable = document.getElementById('hours-table-body');
  if (hoursTable) {
    hoursTable.innerHTML = BAKERY.hours.map((h, i) => `
      <tr>
        <td>${h.day}</td>
        <td>${h.open} – ${h.close}</td>
      </tr>
    `).join('');

    // Highlight today (will also run after the table exists)
    const now = new Date();
    const day = now.getDay();
    const idx = day === 0 ? 6 : day - 1;
    const rows = hoursTable.querySelectorAll('tr');
    if (rows[idx]) rows[idx].classList.add('today');
  }

  // ── Mobile nav toggle ────────────────────────────────────
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobile-nav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', () => {
      const open = mobileNav.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', open);
      hamburger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    // Close on link click
    mobileNav.querySelectorAll('a').forEach(a =>
      a.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      })
    );
  }

  // ── Scroll-in animations ─────────────────────────────────
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

  // ── Catering form (Formspree placeholder) ───────────────
  const cateringForm = document.getElementById('catering-form');
  if (cateringForm) {
    cateringForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = cateringForm.querySelector('button[type=submit]');
      const originalText = btn.innerHTML;
      btn.innerHTML = 'Sending…';
      btn.disabled = true;

      // TODO: Replace YOUR_FORM_ID with your Formspree form ID
      // See README.md for setup instructions
      const FORMSPREE_URL = 'https://formspree.io/f/YOUR_FORM_ID';

      try {
        const res = await fetch(FORMSPREE_URL, {
          method: 'POST',
          body: new FormData(cateringForm),
          headers: { Accept: 'application/json' },
        });
        if (res.ok) {
          cateringForm.innerHTML = `
            <div style="text-align:center;padding:32px 0">
              <div style="font-size:2.5rem;margin-bottom:12px">✅</div>
              <h3 style="font-family:var(--font-script);font-size:1.8rem;color:var(--red);margin-bottom:8px">
                We'll be in touch!
              </h3>
              <p style="color:#555;font-size:.92rem">
                Thanks for reaching out. We'll call you back to confirm your order.
              </p>
            </div>`;
        } else {
          throw new Error('Form error');
        }
      } catch {
        btn.innerHTML = originalText;
        btn.disabled = false;
        alert('Something went wrong. Please call us directly at (513) 272-2000.');
      }
    });
  }

  // ── Rewards form ─────────────────────────────────────────
  const rewardsForm = document.getElementById('rewards-form');
  if (rewardsForm) {
    rewardsForm.addEventListener('submit', (e) => {
      e.preventDefault();
      // TODO: wire to your email marketing platform (Mailchimp, ConvertKit, etc.)
      rewardsForm.innerHTML = `
        <p style="color:var(--white);font-family:var(--font-label);letter-spacing:.08em;text-transform:uppercase;font-size:.9rem">
          🎉 You're on the list! Watch your inbox.
        </p>`;
    });
  }

});
