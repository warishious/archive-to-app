/**
 * Stable host markup for the imported prototype engine.
 */
import logo from "@/assets/vigorant-studio-logo.png.asset.json";

export const STUDIO_SHELL = `
<div class="app">
  <aside class="side">
    <div class="logo"><img class="logofull" src="${logo.url}" alt="Vigorant Studio" width="2172" height="724"></div>
    <nav id="nav" aria-label="Main"></nav>
    <div class="me"><span class="av">AM</span><span><b>Alex Morgan</b><small>Practice manager</small></span></div>
  </aside>
  <main>
    <header class="top">
      <div class="greet"><b id="greetTxt">Hello, Alex</b><small id="greetDate"></small></div>
      <div class="clinicsw"><span class="cav" id="cswAv">HD</span><span class="ctx"><b id="cswName">Harbor Dental</b><small id="cswSub">2 branches</small></span><span class="cchev" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></span><select id="selClinic" aria-label="Clinic"></select></div>
      <div class="sp"></div>
      <label class="sbox"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg><input class="search" placeholder="Search posts, issues, pages" aria-label="Search"></label>
      <button class="ibtn" aria-label="Notifications">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 01-3.4 0"/></svg>
      </button>
      <div class="uprof" title="Alex Morgan" role="button" aria-label="Profile">AM</div>
    </header>
    <div class="page" id="page"></div>
  </main>
</div>
<div class="ov" id="ov" data-close></div>
<div class="modal" id="modal" role="dialog" aria-modal="true"></div>
<aside class="drawer" id="drawer" role="dialog" aria-modal="true"></aside>
<div class="toast" id="toast"></div>
`;