const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealTargets = [...document.querySelectorAll('[data-reveal], .focal-frame')];

if (!reducedMotion && 'IntersectionObserver' in window && revealTargets.length > 0) {
  document.documentElement.classList.add('js-motion');

  const reveal = (el) => {
    el.classList.add('is-visible');
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        reveal(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0, rootMargin: '0px 0px 80px 0px' }
  );

  revealTargets.forEach((el) => observer.observe(el));

  // Ensure fast-scrolled or anchor-jumped sections never remain hidden.
  const revealAboveFold = () => {
    const limit = window.innerHeight + 80;
    revealTargets.forEach((el) => {
      if (!el.classList.contains('is-visible') && el.getBoundingClientRect().top <= limit) {
        reveal(el);
        observer.unobserve(el);
      }
    });
  };

  window.addEventListener('scroll', revealAboveFold, { passive: true });
  revealAboveFold();
} else {
  revealTargets.forEach((el) => el.classList.add('is-visible'));
}

const progressBar = document.querySelector('[data-reading-progress]');
if (progressBar && !reducedMotion) {
  let ticking = false;
  const updateProgress = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = scrollable > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)) : 0;
    progressBar.style.width = `${ratio.toFixed(1)}%`;
    ticking = false;
  };

  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(updateProgress);
    },
    { passive: true }
  );
  updateProgress();
}
