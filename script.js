(() => {
  const menuButton = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (menuButton && navLinks) {
    menuButton.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Tutup navigasi' : 'Buka navigasi');
    });
    navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    }));
  }


  // Download Center: open platform selector from every download CTA.
  const downloadModal = document.querySelector('#download-modal');
  const downloadTriggers = document.querySelectorAll('[data-open-download]');
  const closeDownloadModal = () => {
    if (!downloadModal) return;
    downloadModal.classList.remove('open');
    downloadModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  };
  const openDownloadModal = event => {
    event.preventDefault();
    if (!downloadModal) return;
    downloadModal.classList.add('open');
    downloadModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    downloadModal.querySelector('.download-close')?.focus();
  };
  downloadTriggers.forEach(trigger => trigger.addEventListener('click', openDownloadModal));
  downloadModal?.querySelectorAll('[data-close-download]').forEach(button => {
    button.addEventListener('click', closeDownloadModal);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeDownloadModal();
  });

  const lightbox = document.querySelector('.lightbox');
  const lightboxImage = lightbox?.querySelector('img');
  const lightboxCaption = lightbox?.querySelector('p');
  const closeLightbox = () => {
    lightbox?.classList.remove('open');
    lightbox?.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };
  document.querySelectorAll('.gallery-item').forEach(item => item.addEventListener('click', () => {
    if (!lightbox || !lightboxImage) return;
    lightboxImage.src = item.dataset.image;
    lightboxImage.alt = item.querySelector('img')?.alt || '';
    if (lightboxCaption) lightboxCaption.textContent = item.dataset.caption || '';
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    lightbox.querySelector('.lightbox-close')?.focus();
  }));
  lightbox?.querySelector('.lightbox-close')?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeLightbox(); });

  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();
})();
