/** Download page behavior. Shared platform URLs live in ../config.js. */
(() => {
  "use strict";

  const androidLink = document.querySelector('[data-download-platform="android"]');
  const androidUrl = window.NUMERIA_CONFIG?.downloads?.android;

  if (androidLink && androidUrl) {
    androidLink.href = androidUrl;
  }
})();
