(() => {
  'use strict';

  const album = document.querySelector('.hero-album');
  if (!album) return;

  // Twelve hour marks and sixty minute indices give the small dial a legible scale.
  const indices = Array.from({length: 60}, (_, index) => {
    const hour = index % 5 === 0;
    return '<path d="M50 13v' + (hour ? 5 : 2) + '" stroke-width="' + (hour ? 1.9 : .85) +
      '" transform="rotate(' + (index * 6) + ' 50 50)"/>';
  }).join('');

  album.insertAdjacentHTML('beforeend', `
    <time class="celaya-clock" role="img" aria-label="Hora local de Celaya">
      <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">
        <circle cx="50" cy="50" r="47" fill="#f7effb" stroke="#7e678e" stroke-width="1.4"/>
        <circle cx="50" cy="50" r="43" fill="#fffaf1" stroke="#c3acc9"/>
        <g stroke="#7b6a7e" stroke-linecap="round">${indices}</g>
        <text x="50" y="73" text-anchor="middle" fill="#70556d" font-family="Georgia, serif" font-size="6.6" letter-spacing="1.15">CELAYA</text>
        <g stroke="#49355f" stroke-linecap="round">
          <path data-hand="hour" d="M50 52V31" stroke-width="3.6"/>
          <path data-hand="minute" d="M50 53V23" stroke-width="2.3"/>
        </g>
        <path data-hand="second" d="M50 57V21" stroke="#ad6686" stroke-width="1.3" stroke-linecap="round"/>
        <circle cx="50" cy="50" r="2.6" fill="#6b4b73"/>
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
  const hourHand = clock.querySelector('[data-hand="hour"]');
  const minuteHand = clock.querySelector('[data-hand="minute"]');
  const secondHand = clock.querySelector('[data-hand="second"]');
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const localTime = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'America/Mexico_City', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23'
  });
  let clockVisible = true;
  let timer;

  function displayTime() {
    window.clearTimeout(timer);
    const now = new Date();
    const [hour, minute, second] = localTime.format(now).split(':').map(Number);
    const minuteText = String(hour).padStart(2, '0') + ':' + String(minute).padStart(2, '0');
    if (clock.dateTime !== minuteText) {
      clock.dateTime = minuteText;
      clock.setAttribute('aria-label', 'Hora en Celaya, ' + minuteText);
      clock.title = minuteText + ' en Celaya';
    }
    hourHand.setAttribute('transform', 'rotate(' + (hour % 12 * 30 + minute / 2) + ' 50 50)');
    minuteHand.setAttribute('transform', 'rotate(' + (minute * 6) + ' 50 50)');
    secondHand.setAttribute('transform', 'rotate(' + (second * 6) + ' 50 50)');
    if (clockVisible && !document.hidden) {
      const period = motionPreference.matches ? 60000 : 1000;
      timer = window.setTimeout(displayTime, period - now.getTime() % period + 12);
    }
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      clockVisible = entry.isIntersecting;
      displayTime();
    }).observe(clock);
  }
  motionPreference.addEventListener('change', displayTime);
  document.addEventListener('visibilitychange', displayTime);
  displayTime();
})();
