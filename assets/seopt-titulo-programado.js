/*
 * seopt-titulo-programado.js  |  Versión 1.0.0 (2026-12-22)
 * Librería: seoptimizan-shopify-components  |  Autor: Seoptimizan
 *
 * Elemento personalizado <seopt-scheduled-title data-ends-at="segundos Unix">.
 * La sección lo carga sin defer: connectedCallback corre al abrir la etiqueta y
 * el texto correcto se elige antes de que se dibuje. Sin variables globales.
 */
(function () {
  'use strict';

  if (customElements.get('seopt-scheduled-title')) return;

  class SeoptScheduledTitle extends HTMLElement {
    connectedCallback() {
      const endsAt = Number(this.getAttribute('data-ends-at'));
      if (endsAt > 0 && Date.now() > endsAt * 1000) this.setAttribute('data-ended', '');
    }
  }

  customElements.define('seopt-scheduled-title', SeoptScheduledTitle);
})();
