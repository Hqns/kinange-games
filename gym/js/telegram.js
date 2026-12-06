/* ==========================================================================
   telegram.js — Telegram Mini App bootstrap for Gym Tycoon
   Loaded before the game scripts. Every Telegram call is guarded, so the
   game also runs standalone in any normal browser where window.Telegram
   is absent (or where the SDK script failed to load, e.g. offline).
   ========================================================================== */
(function (global) {
  'use strict';

  var tg = (global.Telegram && global.Telegram.WebApp) || null;
  global.__tgMiniApp = tg;
  if (!tg) return; /* standalone browser: nothing to do */

  try {
    tg.ready();
    if (tg.expand) tg.expand();

    /* Match Telegram chrome to the game's paper-green desk palette:
       header = desk background, background = the letterbox green. */
    if (tg.setHeaderColor) tg.setHeaderColor('#E9F0EA');
    if (tg.setBackgroundColor) tg.setBackgroundColor('#CFE0D2');

    /* Stop vertical swipe-down from bouncing / closing the Mini App
       while the player drags members around (Bot API 7.7+). */
    if (tg.disableVerticalSwipes) tg.disableVerticalSwipes();

    var applyViewport = function () {
      var h = tg.viewportStableHeight || tg.viewportHeight;
      if (h) {
        document.documentElement.style.setProperty('--tg-viewport-height', h + 'px');
      }
    };
    applyViewport();
    if (tg.onEvent) tg.onEvent('viewportChanged', applyViewport);
  } catch (e) {
    /* Telegram integration must never break the game */
  }
})(window);
