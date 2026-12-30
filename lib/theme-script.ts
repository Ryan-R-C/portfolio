/**
 * Inline script that runs before first paint (see components/ThemeScript.tsx).
 *
 * - Theme: a saved choice (localStorage "theme", set by ThemeToggle) wins;
 *   otherwise the system theme (prefers-color-scheme). Without a saved choice
 *   it also follows the system when it changes during the visit (e.g. the OS
 *   switches to dark at sunset). A choice saved mid-visit stops that.
 * - Flags that JS is available for scroll-in animations. If the app bundle
 *   never runs (blocked or too old a browser), RevealObserver never marks the
 *   page, so the flag is dropped after 3 s and the hidden sections show up.
 * - Storage can throw (private mode, blocked cookies): then only the system
 *   theme is used.
 */
export const themeScript = `(function(){var d=document.documentElement;d.classList.add('js');setTimeout(function(){if(!d.classList.contains('reveal-on'))d.classList.remove('js')},3000);function saved(){try{var t=localStorage.getItem('theme');return t==='light'||t==='dark'?t:null}catch(e){return null}}var mq=null;try{mq=window.matchMedia('(prefers-color-scheme: dark)')}catch(e){}function system(){return mq&&mq.matches?'dark':'light'}d.dataset.theme=saved()||system();if(mq){var follow=function(){if(!saved())d.dataset.theme=system()};if(mq.addEventListener)mq.addEventListener('change',follow);else if(mq.addListener)mq.addListener(follow)}})();`;
