   // ── Smooth scroll to Section 2 ──────────────────────────────────────
    function scrollToSection2() {
      document.getElementById('what-we-create').scrollIntoView({ behavior: 'smooth' });
    }

    // ── Carousel ────────────────────────────────────────────────────────
    const NUM_ROWS  = 3;
    const CARD_GAP  = 14; // px — must match gap in CSS approx
    const indexes   = [0, 0, 0];

    // How many cards to show at once based on screen width
    function visibleCount() {
      if (window.innerWidth >= 900) return 3;
      if (window.innerWidth >= 560) return 2;
      return 1;
    }

    // Set card widths and slide to current index
    function initCarousel(row) {
      const track = document.getElementById('track-' + row);
      const cards = track.querySelectorAll('.product-card');
      const visible = visibleCount();
      const windowW = track.parentElement.offsetWidth; // .carousel-window width
      const cardW = (windowW - CARD_GAP * (visible - 1)) / visible;

      cards.forEach(c => {
        c.style.width = cardW + 'px';
      });

      slideToIndex(row, indexes[row]);
    }

    function slideToIndex(row, idx) {
      const track = document.getElementById('track-' + row);
      const cards = track.querySelectorAll('.product-card');
      const visible = visibleCount();
      const total   = cards.length;
      const maxIdx  = Math.max(0, total - visible);

      // Clamp
      indexes[row] = Math.min(Math.max(idx, 0), maxIdx);

      const cardW  = cards[0].offsetWidth;
      const offset = indexes[row] * (cardW + CARD_GAP);
      track.style.transform = `translateX(-${offset}px)`;
    }

    function nextCard(row) { slideToIndex(row, indexes[row] + 1); }
    function prevCard(row) { slideToIndex(row, indexes[row] - 1); }

    // Init all carousels
    function initAll() {
      for (let i = 0; i < NUM_ROWS; i++) initCarousel(i);
    }

    // Re-init on resize (debounced)
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(initAll, 120);
    });

    // Wait for fonts/layout then init
    window.addEventListener('load', initAll);

    // ── Intersection Observer (fade-up) ─────────────────────────────────
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          observer.unobserve(e.target);
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));