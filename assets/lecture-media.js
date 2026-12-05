(() => {
  document.querySelectorAll('.lecture-play[data-video-src]').forEach(button => {
    button.addEventListener('click', () => {
      const url = new URL(button.dataset.videoSrc);
      if (url.origin !== 'https://www.youtube-nocookie.com') return;
      url.searchParams.set('autoplay', '1');
      const frame = document.createElement('iframe');
      frame.src = url.href;
      frame.title = button.getAttribute('aria-label');
      frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      frame.allowFullscreen = true;
      frame.referrerPolicy = 'strict-origin-when-cross-origin';
      button.replaceWith(frame);
      frame.focus();
    }, {once:true});
  });
})();
