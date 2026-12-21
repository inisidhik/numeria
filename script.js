/**
 * Numeria landing page interactions.
 * Keep each UI behavior in a small function so it can be maintained independently.
 */
(() => {
  "use strict";

  const config = window.NUMERIA_CONFIG ?? { downloads: {} };

  /** Populate download links from the single configuration file. */
  function configureDownloadLinks() {
    document.querySelectorAll("[data-download-platform]").forEach((link) => {
      const platform = link.dataset.downloadPlatform;
      const downloadUrl = config.downloads?.[platform];

      if (downloadUrl) {
        link.href = downloadUrl;
      } else {
        link.removeAttribute("href");
        link.setAttribute("aria-disabled", "true");
      }
    });
  }

  /** Mobile navigation open/close behavior. */
  function initializeNavigation() {
    const menuButton = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".nav-links");

    if (!menuButton || !navigation) return;

    const closeMenu = () => {
      navigation.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Buka navigasi");
    };

    menuButton.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Tutup navigasi" : "Buka navigasi");
    });

    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });
  }

  /** Accessible platform selection dialog. */
  function initializeDownloadModal() {
    const modal = document.querySelector("#download-modal");
    const openButtons = document.querySelectorAll("[data-open-download]");
    const closeButtons = modal?.querySelectorAll("[data-close-download]") ?? [];
    const dialog = modal?.querySelector(".download-dialog");
    let previousFocus = null;

    if (!modal || !dialog) return;

    function openModal(event) {
      event.preventDefault();
      previousFocus = document.activeElement;
      modal.classList.add("open");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
      modal.querySelector(".download-close")?.focus();
    }

    function closeModal() {
      if (!modal.classList.contains("open")) return;
      modal.classList.remove("open");
      modal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");
      previousFocus?.focus?.();
    }

    openButtons.forEach((button) => button.addEventListener("click", openModal));
    closeButtons.forEach((button) => button.addEventListener("click", closeModal));

    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeModal();
    });

    document.addEventListener("keydown", (event) => {
      if (!modal.classList.contains("open")) return;

      if (event.key === "Escape") {
        closeModal();
      }

      if (event.key === "Tab") {
        const focusable = [...modal.querySelectorAll('a[href], button:not([disabled])')];
        if (focusable.length === 0) return;

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  /** Gallery image preview dialog. */
  function initializeGallery() {
    const lightbox = document.querySelector(".lightbox");
    const previewImage = lightbox?.querySelector("img");
    const caption = lightbox?.querySelector("p");
    const closeButton = lightbox?.querySelector(".lightbox-close");
    let previousFocus = null;

    if (!lightbox || !previewImage) return;

    function closeLightbox() {
      if (!lightbox.classList.contains("open")) return;
      lightbox.classList.remove("open");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");
      previewImage.src = "";
      previousFocus?.focus?.();
    }

    document.querySelectorAll(".gallery-item").forEach((item) => {
      item.addEventListener("click", () => {
        const image = item.dataset.image;
        if (!image) return;

        previousFocus = item;
        previewImage.src = image;
        previewImage.alt = item.querySelector("img")?.alt ?? "Pratinjau gambar Numeria";
        if (caption) caption.textContent = item.dataset.caption ?? "";

        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.classList.add("modal-open");
        closeButton?.focus();
      });
    });

    closeButton?.addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeLightbox();
    });
  }

  /** Keep the copyright year current without manual edits. */
  function updateCopyrightYear() {
    const yearElement = document.querySelector("[data-current-year]");
    if (yearElement) yearElement.textContent = String(new Date().getFullYear());
  }

  function initializeWebsite() {
    configureDownloadLinks();
    initializeNavigation();
    initializeDownloadModal();
    initializeGallery();
    updateCopyrightYear();
  }

  initializeWebsite();
})();
