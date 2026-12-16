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

  const heading = document.querySelector('#bit-title');
  if (heading) {
    heading.insertAdjacentHTML('beforeend', `
      <svg class="leaf-trace" aria-hidden="true" focusable="false" viewBox="0 0 102 58" fill="none">
        <g stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
          <path class="leaf-stem" pathLength="100" d="M3 49h18l10-10c12-5 25-14 36-29" stroke-width="1.8"/>
          <path d="M32 39c-4-8-2-15 1-22 6 6 7 13-1 22Zm11-6c7-8 15-10 23-8-4 7-12 10-23 8ZM48 28c-2-7-1-15 3-20 4 6 4 14-3 20Zm9-9c4-9 10-13 18-13-3 7-9 12-18 13Z" fill="#dccde8" stroke-width="1.25"/>
          <path d="M6 54h17l7-7h19l5-5h13" stroke-width="1" opacity=".72"/>
          <circle cx="4" cy="54" r="1.9" fill="#faf8fc"/><circle cx="69" cy="42" r="2.4" fill="#faf8fc"/>
          <g transform="translate(87 19)" stroke-width="1.15">
            ${[0,60,120,180,240,300].map(angle => '<path transform="rotate(' + angle + ')" d="M0 0v-8m0 2.5-2-1.6M0-5.5l2-1.6"/>').join('')}
          </g>
        </g>
      </svg>`);
  }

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
      displayTime();
    }).observe(clock);
  }
  document.addEventListener('visibilitychange', displayTime);
  displayTime();
})();
