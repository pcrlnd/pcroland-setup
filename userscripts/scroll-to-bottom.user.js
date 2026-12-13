// ==UserScript==
// @name         Scroll to Bottom Button
// @namespace    https://example.local/scroll-to-bottom
// @version      1.2
// @description  Adds an opaque down-arrow button to every page that jumps to the bottom.
// @match        *://*/*
// @grant        none
// @run-at       document-idle
// @noframes
// ==/UserScript==

(function () {
  'use strict';

  if (document.getElementById('tm-scroll-bottom-host')) return;

  // Shadow DOM keeps the site's CSS from restyling the button.
  const host = document.createElement('div');
  host.id = 'tm-scroll-bottom-host';
  host.style.cssText = 'all: initial; position: fixed; right: 20px; bottom: 20px; z-index: 2147483647;';
  const shadow = host.attachShadow({ mode: 'closed' });

  shadow.innerHTML = `
    <style>
      button {
        width: 33px;
        height: 33px;
        border: none;
        border-radius: 50%;
        background: #2b2b2b;
        opacity: 0.5;                 /* half transparent */
        color: #ffffff;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 0;
        box-shadow: 0 1.5px 6px rgba(0, 0, 0, 0.35);
        transition: background 0.15s, transform 0.15s, opacity 0.15s;
      }
      button:hover  { background: #444444; transform: translateY(1px); opacity: 1; }
      button:active { background: #1a1a1a; }
      svg { width: 16.5px; height: 16.5px; }
    </style>
    <button title="Jump to bottom" aria-label="Jump to bottom">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
           stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 4v15"/><path d="M5 12l7 7 7-7"/>
      </svg>
    </button>
  `;

  // Some sites scroll an inner container instead of the page itself.
  // If the page can't scroll, use the largest scrollable element instead.
  function findScrollTarget() {
    const root = document.scrollingElement || document.documentElement;
    if (root.scrollHeight > root.clientHeight + 1) return root;

    let best = null;
    let bestArea = 0;
    for (const el of document.querySelectorAll('body *')) {
      if (el.scrollHeight <= el.clientHeight + 1) continue;
      const oy = getComputedStyle(el).overflowY;
      if (oy !== 'auto' && oy !== 'scroll' && oy !== 'overlay') continue;
      const area = el.clientWidth * el.clientHeight;
      if (area > bestArea) { bestArea = area; best = el; }
    }
    return best || root;
  }

  shadow.querySelector('button').addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    const target = findScrollTarget();
    target.scrollTo({ top: target.scrollHeight, behavior: 'instant' });
  });

  (document.body || document.documentElement).appendChild(host);
})();
