/**
 * Runs synchronously in <head> before first paint.
 * - Adds `js-motion` (enables pre-hidden reveal states) unless reduced motion is requested,
 *   and removes it after 4 s as a fail-safe so content can never stay hidden.
 * - Sets `data-intro="play"` on the home page once per browser session (sessionStorage),
 *   with `?intro=0` / `?intro=1` overrides for QA. A second fail-safe drops the intro
 *   if the client component never takes control (e.g. the JS bundle fails to load).
 * Without JavaScript none of this runs, so the page renders fully visible with no overlay.
 */
export const INTRO_STORAGE_KEY = "skyline-intro-seen";

export const introBootScript = `(function(){try{
var d=document.documentElement,q=location.search;
if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
d.classList.add('js-motion');
setTimeout(function(){d.classList.remove('js-motion')},4000);
if(location.pathname!=='/'||/[?&]intro=0/.test(q))return;
var seen=false;try{seen=sessionStorage.getItem('${INTRO_STORAGE_KEY}')==='1'}catch(e){}
if(seen&&!/[?&]intro=1/.test(q))return;
d.setAttribute('data-intro','play');
setTimeout(function(){var o=document.querySelector('.intro-overlay');if(!o||!o.classList.contains('is-live'))d.removeAttribute('data-intro')},5600);
}catch(e){}})();`;
