/**
 * Runs before first paint: marks <html data-intro="in"> when the intro should play.
 * Home page only, so visitors arriving from a search see the page they chose at once.
 * Without it (no JS, reduced motion, already seen) the overlay never shows.
 * The timer clears the mark if the bundle never arrives.
 */
export const INTRO_FLAG = `(function(){try{var s=sessionStorage;if(location.pathname!=='/'||s.getItem('wp-intro')||matchMedia('(prefers-reduced-motion: reduce)').matches)return;s.setItem('wp-intro','1');var d=document.documentElement;d.setAttribute('data-intro','in');window.__intro=setTimeout(function(){d.removeAttribute('data-intro')},4500)}catch(e){}})()`;
