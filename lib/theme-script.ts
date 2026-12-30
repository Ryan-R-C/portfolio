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
 * - Keeps the browser bar color (<meta name="theme-color">) on the page's
 *   theme, not only the system's: a MutationObserver on data-theme catches the
 *   toggle and the live system follow, and one on <head> repaints the tags
 *   React adds after hydration.
 * - Storage can throw (private mode, blocked cookies): then only the system
 *   theme is used.
 */
/** Page background per theme; also the browser bar color (app/[lang]/layout.tsx). */
export const themeColors = { light: '#F6F5F1', dark: '#0B0E14' } as const;

export const themeScript = `(function(){var d=document.documentElement;d.classList.add('js');setTimeout(function(){if(!d.classList.contains('reveal-on'))d.classList.remove('js')},3000);function saved(){try{var t=localStorage.getItem('theme');return t==='light'||t==='dark'?t:null}catch(e){return null}}var mq=null;try{mq=window.matchMedia('(prefers-color-scheme: dark)')}catch(e){}function system(){return mq&&mq.matches?'dark':'light'}var bar={light:'${themeColors.light}',dark:'${themeColors.dark}'};function paint(){var c=bar[d.dataset.theme==='dark'?'dark':'light'],m=document.querySelectorAll('meta[name="theme-color"]');for(var i=0;i<m.length;i++)m[i].content=c}d.dataset.theme=saved()||system();try{paint();if(window.MutationObserver||typeof MutationObserver!=='undefined'){var o=new MutationObserver(paint);o.observe(d,{attributes:true,attributeFilter:['data-theme']});if(document.head)o.observe(document.head,{childList:true})}}catch(e){}if(mq){var follow=function(){if(!saved())d.dataset.theme=system()};if(mq.addEventListener)mq.addEventListener('change',follow);else if(mq.addListener)mq.addListener(follow)}})();`;
