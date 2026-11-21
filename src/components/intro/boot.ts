const VISITED_KEY = "ealsuite-visited";   // rename to show the intro to everyone again

// Runs in <head> (root layout) on every page before first paint.
// 1. Arabic pages (/ar/...): sets <html lang="ar" dir="rtl"> so the whole document is right-to-left.
// 2. The home page intro plays only when someone launches the site fresh: the first page they open
//    in this browser tab is the home page (/ or /ar/). Moving around the site, coming back to the
//    home page or refreshing does not replay it; a new tab or window counts as a fresh launch.
//    Never plays for visitors who ask for reduced motion. Sets <html data-intro="on|skip">.
export const introBoot = `(function(){var d=document.documentElement,p=location.pathname,s="skip";if(p==="/ar"||p.indexOf("/ar/")===0){d.setAttribute("lang","ar");d.setAttribute("dir","rtl")}try{var first=!sessionStorage.getItem("${VISITED_KEY}");sessionStorage.setItem("${VISITED_KEY}","1");if(first&&(p==="/"||p==="/index.html"||p==="/ar"||p==="/ar/"||p==="/ar/index.html")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){s="on"}}catch(e){}d.setAttribute("data-intro",s)})();`;
