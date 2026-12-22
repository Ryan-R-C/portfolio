/**
 * Runs before first paint: applies the saved theme (or the system one) so
 * the page never flashes the wrong colors, and flags that JS is available
 * for scroll-in animations. If the app bundle never runs (blocked or too old
 * a browser), RevealObserver never marks the page, so the flag is dropped
 * after 3 s and the hidden sections show up anyway.
 */
const script = `(function(){var d=document.documentElement;d.classList.add('js');setTimeout(function(){if(!d.classList.contains('reveal-on'))d.classList.remove('js')},3000);try{var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}d.dataset.theme=t}catch(e){}})();`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
