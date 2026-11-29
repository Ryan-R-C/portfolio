/**
 * Runs before first paint: applies the saved theme (or the system one) so
 * the page never flashes the wrong colors, and flags that JS is available
 * for scroll-in animations.
 */
const script = `(function(){try{var d=document.documentElement;d.classList.add('js');var t=localStorage.getItem('theme');if(t!=='light'&&t!=='dark'){t=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}d.dataset.theme=t}catch(e){}})();`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
