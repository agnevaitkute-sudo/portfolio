document.addEventListener('DOMContentLoaded', () => {

  // --- Scroll Reveal Animation ---
  const revealElements = document.querySelectorAll('.reveal-up');
  
  const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
  };

  const revealOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, revealOptions);

  revealElements.forEach(el => revealOnScroll.observe(el));


  // --- Custom Cursor ---
  const cursor = document.querySelector('.custom-cursor');
  if (cursor) {
    document.addEventListener('mousemove', (e) => {
      cursor.style.left = e.clientX + 'px';
      cursor.style.top = e.clientY + 'px';
    });

    // Hover effect on links and buttons
    const hoverElements = document.querySelectorAll('a, button, .portfolio-card');
    hoverElements.forEach(el => {
      el.addEventListener('mouseenter', () => cursor.classList.add('hover-glow'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('hover-glow'));
    });
  }


  // --- Portfolio Filtering ---
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Manage active states
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      portfolioItems.forEach(item => {
        // Fade out
        item.style.opacity = '0';
        item.style.transform = 'scale(0.95)';
        
        setTimeout(() => {
          if (filterValue === 'all' || item.classList.contains(filterValue)) {
            item.classList.remove('hidden');
            // Slight delay before fading back in to allow reflow
            setTimeout(() => {
              item.style.opacity = '1';
              item.style.transform = 'scale(1)';
            }, 50);
          } else {
            item.classList.add('hidden');
          }
        }, 300); // Wait for fade out transition (sync with CSS if changed)
      });
    });
  });

  // --- HTML5 Video Hover Logic ---
  const videoCards = document.querySelectorAll('.video-card');
  videoCards.forEach(card => {
    const video = card.querySelector('video');
    if (video) {
        card.addEventListener('mouseenter', () => {
            let playPromise = video.play();
            if (playPromise !== undefined) {
                playPromise.catch(error => {
                    // Auto-play was prevented
                    console.warn('Video auto-play prevented', error);
                });
            }
        });

        card.addEventListener('mouseleave', () => {
            video.pause();
            // Optional: reset video to beginning
            // video.currentTime = 0; 
        });
    }
  });

  // --- Smooth Scroll for CTA ---
  const ctaBtn = document.querySelector('.btn-primary');
  if (ctaBtn) {
    ctaBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector('#portfolio');
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
  }
});
