(() => {
  'use strict';

  const album = document.querySelector('.hero-album');
  if (!album) return;

  album.insertAdjacentHTML('beforeend', `
    <time class="celaya-clock" role="img" aria-label="Hora local de Celaya">
      <svg viewBox="0 0 144 132" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="visor" x2="1" y2=".35">
            <stop stop-color="#27edac"/><stop offset=".6" stop-color="#3eff92"/><stop offset="1" stop-color="#65f5df"/>
          </linearGradient>
          <linearGradient id="fringe" x2=".28" y2="1">
            <stop stop-color="#ff659c"/><stop offset=".55" stop-color="#ff2464"/><stop offset="1" stop-color="#da1867"/>
          </linearGradient>
          <pattern id="screen-dots" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(18)">
            <circle cx="1" cy="1" r=".75" fill="#fff0ef" opacity=".42"/>
          </pattern>
          <path id="bangs" d="M9 31 38 8l-5 9L76 5l-8 8 43-5-45 52-2-34-33 18 6-15-16 25Z"/>
          <g id="lens">
            <circle r="16.5" fill="#191029"/>
            <circle r="13.8" fill="#0e1024" stroke="#38ffab" stroke-width="1.65"/>
            <circle r="8.8" fill="#2253f6"/>
            <circle r="6.9" fill="#299bff"/>
            <circle r="4.3" fill="#efffff"/>
            <circle cx="4.9" cy="-5.6" r="1.5" fill="#fff"/>
          </g>
        </defs>
        <path d="M9 31 38 8l-5 9L76 5l-8 8 43-5-7 9 24-6-8 22 17-8-13 29 10-4-27 36 15 1 9 10-4 19-12 10H25l-12-12 3-21 12-8-14-13 3-13-10-5 9-1Z"
          fill="#20142f" stroke="#fffcfa" stroke-width="6" stroke-linejoin="round"/>
        <path fill="#9650bd" d="m107 21 20-10-10 24-10 4zm12 22 18-18-12 26-10 6zM16 62l14 17-15-8Z"/>
        <path fill="url(#visor)" d="m21 45 41-18 5 11 43-15 9 14-11 29-82 10-5-11Z"/>
        <path fill="#130f29" d="M26 49 17 34l22 7 14-5-3 9 11 15-2 9-24 2-2 5-1-10Z"/>
        <g class="optic" transform="translate(44 56) scale(.91)">
          <use href="#lens"/>
        </g>
        <g class="optic" transform="translate(94 48)">
          <g class="winking-lens">
            <path fill="#130f29" d="M-17 14l1-14 7-8-5-9 11 5 18-9-1 13 1 13 5 6-10-1-8 5Z"/>
            <use href="#lens"/>
          </g>
          <path class="closed-lens" d="M-20 10-4-4-8-14 1-5 19-1 4 1l5 11L-2 2Z" fill="#16102a"/>
        </g>
        <use href="#bangs" fill="url(#fringe)"/>
        <use href="#bangs" fill="url(#screen-dots)"/>
        <path fill="#ff376e" d="m92 26 33-13-13 10-7 1zm41 25-17 26-14 5 18-22ZM19 61l9 17-7-4z"/>
        <path fill="#ffafbf" d="m29 24 28-11-10 6zm39-5 29-8-11 5z"/>
        <path class="mouth-line" d="m52 83 8-6 5 2 7-6 5 3 8-6" fill="none" stroke="#f6ecff" stroke-width="1.8"/>
        <path class="mouth-grin" d="m51 78 12-1 4 2 5-4 6 1 10-5-14 15-12-1Z" fill="#fff8ff"/>
        <path fill="#9267c8" d="m16 93 12-7 74-2 21 1 9 11-4 20-12 11H25l-13-12Z"/>
        <path fill="#1a132e" d="m18 94 11-6 92-1 8 10-4 18-10 9H26l-11-10Z"/>
        <path fill="#16162c" stroke="#4e4971" d="M28 99l6-7h78l5 5-3 18-5 4H32l-6-6Z"/>
        <path stroke="#53efc5" stroke-width="2.3" fill="none" d="m31 90 33-1m56 12-2 11m-6 10H99"/>
        <path fill="#ff4583" d="m20 100 6-5-3 14-5 4zm62 20h6l-2 3h-6zm9 0h6l-2 3h-6z"/>
        <text x="71.5" y="115" class="clock-readout" text-anchor="middle" fill="#eaffff"
          font-family="Consolas, 'Liberation Mono', monospace" font-weight="700" font-size="27.5" letter-spacing=".3"></text>
      </svg>
    </time>`);

  function illustrateHeading(selector, motif, drawing) {
    const heading = document.querySelector(selector);
    if (!heading) return;
    const label = document.createElement('span');
    label.append(...heading.childNodes);
    heading.append(label);
    heading.classList.add('illustrated-heading');
    heading.insertAdjacentHTML('beforeend', `
      <svg class="heading-art ${motif}" aria-hidden="true" focusable="false"
           viewBox="0 0 108 72" fill="none" stroke="currentColor" stroke-width="2"
           stroke-linecap="round" stroke-linejoin="round">${drawing}</svg>`);
  }

  illustrateHeading('#bit-title', 'leaf-trace', `
    <path d="M4 57h17l12-12M13 64h14l9-9h23l8-8h9" stroke="#a289b8"/>
    <circle cx="5" cy="57" r="3" fill="#ffdeac"/><circle cx="77" cy="47" r="3" fill="#b0e2d5"/>
    <path d="M33 44Q22 32 30 16q13 10 3 28Z" fill="#aedcd6"/>
    <path d="M39 41Q53 24 69 32 59 46 39 41Z" fill="#d7bce9"/>
    <path d="M47 32Q41 17 53 6q9 15-6 26Z" fill="#eeb9d0"/>
    <path d="M55 23Q59 6 79 6 74 21 55 23Z" fill="#a9d9c8"/>
    <path d="M31 28l2 16m24-9-16 6m10-23-4 13m11-10 11-9" stroke-width="1.3" opacity=".7"/>
    <path class="leaf-stem" pathLength="100" d="M21 57Q31 45 43 37T63 16" stroke-width="2.8"/>
    <g transform="translate(88 29)" stroke="#697ca3" stroke-width="1.95">
      <path id="ice-petal" d="M0 0v-16m-4 4 4 4 4-4"/>
      <use href="#ice-petal" transform="rotate(60)"/><use href="#ice-petal" transform="rotate(120)"/>
      <use href="#ice-petal" transform="rotate(180)"/><use href="#ice-petal" transform="rotate(240)"/>
      <use href="#ice-petal" transform="rotate(300)"/>
      <path d="m0-5 4 3v4L0 5l-4-3v-4Z" fill="#e5f5fe"/>
    </g>
    <path class="twinkle" d="m15 23 2 6 5 2-5 2-2 6-2-6-5-2 5-2Z" fill="#ffd692" stroke="#b17f80" stroke-width="1.3"/>
    <circle cx="61" cy="62" r="2" fill="#a78bb8" stroke="none"/>`);

  illustrateHeading('#proof-title', 'medal-trace', `
    <g id="award-laurel" stroke-width="1.8">
      <path d="M31 60Q10 49 13 24"/>
      <path d="M13 31Q5 21 14 12q6 9-1 19Zm3 12Q3 39 3 28q9 1 13 15Zm8 11Q10 55 7 45q12-1 17 9Z" fill="#acdace"/>
      <path d="M16 43q-1-11 9-16 2 11-9 16Zm9 11q-5-9 3-16 5 9-3 16Z" fill="#d0beeb"/>
    </g>
    <use href="#award-laurel" transform="translate(108) scale(-1 1)"/>
    <path d="m42 37-10 27 12-4 5 8 7-24 6 24 6-8 10 4-12-29Z" fill="#ad8dc9"/>
    <path d="m44 45-5 13 5-2 3 4 4-12m8 0 5 12 3-5 5 3-6-14" stroke="none" fill="#f7cce5"/>
    <circle cx="54" cy="28.5" r="23.5" fill="#ffdb9e"/>
    <circle cx="54" cy="28.5" r="19" fill="#f7f1ff" stroke="#b38085" stroke-width="1.6"/>
    <path d="m54 12 5 11 12 1-9 9 2 11-10-6-11 6 3-11-9-9 12-1Z" fill="#ddc5f9"/>
    <path d="m54 14 1 15-14-4 9-1Zm1 15 7 12-8-5-8 5Z" fill="#8870b0" stroke="none"/>
    <path d="m54 14 4 11h10l-13 4Z" fill="#fff" stroke="none"/>
    <path class="twinkle" d="m84 4 2 5 5 2-5 2-2 5-2-5-5-2 5-2Zm-58 6 1 4 4 1-4 1-1 4-1-4-4-1 4-1Z" fill="#ffda96" stroke="#bd8d87" stroke-width="1.2"/>`);

  illustrateHeading('#projects-title', 'code-trace', `
    <path d="M5 37h10l8 8h16M11 28h10l9 9" stroke="#9b81b5"/>
    <circle cx="5" cy="37" r="2.8" fill="#b5e0df"/><circle cx="11" cy="28" r="2.8" fill="#f8c8dd"/>
    <rect x="25" y="13" width="65" height="42" rx="5" fill="#cbb8e3" stroke-width="2.5"/>
    <rect x="30" y="18" width="55" height="32" rx="2" fill="#554267"/>
    <path d="m49 27-8 7 8 7m17-14 8 7-8 7" stroke="#aef3e4" stroke-width="3.3"/>
    <path d="m61 23-7 22" stroke="#ffce9d" stroke-width="3.3"/>
    <path d="M25 54h65l8 7-4 3H21l-4-3Z" fill="#eee3ff" stroke-width="2.35"/>
    <path d="M18 61h79M48 55l3 3h13l3-3" stroke-width="1.6"/>
    <path d="M83 26Q81 13 93 4q3 14-10 22Zm0 0q7-13 22-11-5 11-22 11Z" fill="#a7e3ce"/>
    <path d="m80 30 11-13m-6 8 10-4" stroke-width="1.55"/>
    <path class="twinkle" d="m17 5 2 6 6 2-6 2-2 6-2-6-6-2 6-2Zm81 31 1 4 4 1-4 1-1 4-1-4-4-1 4-1Z" fill="#ffe0a5" stroke="#b88482" stroke-width="1.4"/>`);

  illustrateHeading('#contacto h2', 'orbit-trace', `
    <defs>
      <linearGradient id="moonlight" x2=".6" y2="1">
        <stop stop-color="#fffbed"/><stop offset="1" stop-color="#ffcf8c"/>
      </linearGradient>
      <g id="solar-panel" stroke-width="1.45">
        <rect x="11" y="-7.5" width="18" height="15" rx="1.4" fill="#6262a9" stroke="#c3f7ff"/>
        <path d="M17-7v14m6-14V7M11 0h18" stroke="#a9e8f5" stroke-width="1.2"/>
      </g>
    </defs>
    <path d="M6 32C15 2 75-3 88 29S55 72 33 62" stroke="#ceb6e7" stroke-width="1.3" stroke-dasharray="1.5 4"/>
    <g class="moon" stroke="none">
      <circle cx="82" cy="26" r="20" fill="#796499"/>
      <path d="M82 6A20 20 0 1 0 101 32Q87 35 81 24Q76 14 82 6Z" fill="url(#moonlight)"/>
      <path d="M69 16Q62 25 69 35" stroke="#fffeeb" stroke-width="1.5"/>
      <g fill="#cf906a" opacity=".55">
        <circle cx="74.5" cy="33.5" r="3.1"/><circle cx="70" cy="25" r="1.7"/>
        <circle cx="83" cy="40" r="1.7"/><circle cx="88.5" cy="37" r="1"/>
      </g>
      <path d="m92 12 1.3 4.6L98 18l-4.7 1.4L92 24l-1.3-4.6L86 18l4.7-1.4Z" fill="#fff6d9"/>
    </g>
    <g class="satellite">
      <g transform="translate(35 43) rotate(28) scale(.93)">
        <path d="M-13 0h26" stroke="#ffdc98" stroke-width="3.5"/>
        <use href="#solar-panel"/><use href="#solar-panel" transform="scale(-1 1)"/>
        <g stroke="#372956" stroke-width="1.4">
          <path d="M-5 8h10l2 6H-7Z" fill="#dac0f8"/>
          <rect x="-8" y="-9" width="16" height="19" rx="3" fill="#fff3df"/>
          <path d="M-7 3H7v5H-7Z" fill="#ffbb70" stroke="none"/>
          <circle cy="-3" r="3.2" fill="#8fdbd7"/>
          <path d="M-10-16Q0 0 10-16Z" fill="#e8dbff" stroke="#fff7fa"/>
          <path d="M0-15v-6" stroke="#fff9e4"/>
          <circle cy="-21" r="2" fill="#ffd47e" stroke="none"/>
        </g>
        <g stroke="#a0f4dc" stroke-width="1.9">
          <path class="signal" d="M-5-25q5-4 10 0"/>
          <path class="signal" d="M-9-29q9-7 18 0"/>
        </g>
      </g>
    </g>
    <g class="twinkle" stroke="none" fill="#ffdf9d">
      <path d="m13 5 1.8 6.2L21 13l-6.2 1.8L13 21l-1.8-6.2L5 13l6.2-1.8Zm78 37 1.6 5.4L98 55l-5.4 1.6L91 62l-1.6-5.4L84 55l5.4-1.6Z"/>
      <circle cx="62" cy="53" r="1.65"/><circle cx="102" cy="43" r="1.45"/>
    </g>`);

  const clock = album.querySelector('.celaya-clock');
  const readout = clock.querySelector('.clock-readout');
  const localTime = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'America/Mexico_City', hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
  });
  let clockVisible = true;
  let timer;

  function displayTime() {
    window.clearTimeout(timer);
    const now = new Date();
    const minuteText = localTime.format(now);
    if (clock.dateTime !== minuteText) {
      readout.textContent = minuteText;
      clock.dateTime = minuteText;
      clock.setAttribute('aria-label', 'Hora en Celaya, ' + minuteText);
    }
    if (clockVisible && !document.hidden) {
      timer = window.setTimeout(displayTime, 60000 - now.getTime() % 60000 + 12);
    }
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      clockVisible = entry.isIntersecting;
      clock.classList.toggle('resting', !clockVisible);
      displayTime();
    }).observe(clock);
  }
  document.addEventListener('visibilitychange', displayTime);
  displayTime();
})();
