const initLazyMedia = () => {
  const videos = Array.from(document.querySelectorAll('video[data-autoplay-on-visible]'));
  if (!videos.length) return;

  // Ensure videos are loaded properly after View Transitions.
  // Dynamically added videos with preload="none" sometimes fail to play.
  videos.forEach((video) => {
    if (video.readyState === 0) {
      video.load();
    }
  });

  if (!('IntersectionObserver' in window)) {
    videos.forEach((video) => video.play().catch(() => {}));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const video = entry.target;
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      });
    },
    { rootMargin: '240px 0px' },
  );

  videos.forEach((video) => observer.observe(video));
};

document.addEventListener('DOMContentLoaded', initLazyMedia);
