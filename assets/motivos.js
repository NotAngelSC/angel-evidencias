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
    </time>
    <a class="chess-stamp" href="#ajedrez" aria-label="Abrir el reto de ajedrez" title="Jugar el reto de ajedrez">
      <svg viewBox="0 0 92 91" aria-hidden="true" focusable="false">
        <g fill="#fdf8ef" stroke-linejoin="round">
          <path d="m12 65 7-7a33 33 0 0 1 4-10l-4-2c-8 4-16-2-15-10 1-5 8-13 12-18l4-10c2-3 5-3 9-1l4 2 5-1c14 0 28 12 28 32 0 7-2 13-4 18l6 7c2 3 1 6-2 8l10 2-1 9-61-2-6-8z" stroke="#b7a1c2" stroke-width="1.3"/>
          <path d="M19 59c4-10 8-16 15-21-4 1-9 2-13 1l-4 4c-3 3-11 1-10-3 2-5 8-11 12-17l5-6 1-8 7 5 7-2-2 5c15 0 24 10 25 25 0 6-1 11-4 17l-2 4H21z" fill="#d9c8e9" stroke="#513b61" stroke-width="2"/>
          <path d="M39 19c12 4 17 12 16 23m-5-15-4 2m8 5-4 2M22 27l3-2m-14 13 2-1" fill="none" stroke="#654a76" stroke-width="1.8" stroke-linecap="round"/>
          <path d="M20 61h36l6 5-1 4H15l-1-4z" fill="#a68cb9" stroke="#513b61" stroke-width="1.7"/>
        </g>
        <g transform="translate(18 74)" fill="#806591"><path d="M0 0h8v5H0zm16 0h8v5h-8zm16 0h8v5h-8zm16 0h8v5h-8z"/><path d="M8 0h8v5H8zm16 0h8v5h-8zm16 0h8v5h-8z" fill="#dacbe6"/></g>
      </svg>
    </a>`);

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

  const projects = document.querySelector('.projects');
  if (projects) {
    projects.insertAdjacentHTML('beforeend', `
      <details class="knight-puzzle" id="ajedrez">
        <summary><span class="knight-glyph" aria-hidden="true">♞</span>Un reto de ajedrez<span class="puzzle-chevron" aria-hidden="true"></span></summary>
        <div class="puzzle-content">
          <div class="puzzle-copy">
            <h3>¿Llegas de b1 a d5 en dos saltos de caballo?</h3>
            <p>El caballo avanza dos casillas en una dirección y una de lado. Elige dónde cae en cada salto. La estrella marca la meta.</p>
            <p class="puzzle-feedback" role="status" aria-live="polite" aria-atomic="true"></p>
            <button type="button" class="puzzle-reset">Volver a empezar</button>
          </div>
          <div class="knight-board" role="group" aria-label="Tablero de cinco por cinco. Usa las flechas para explorar y Enter o espacio para saltar."></div>
        </div>
      </details>`);

    const puzzle = projects.querySelector('.knight-puzzle');
    const board = puzzle.querySelector('.knight-board');
    const status = puzzle.querySelector('.puzzle-feedback');
    const reset = puzzle.querySelector('.puzzle-reset');
    const files = 'abcde';
    const start = 'b1';
    const goal = 'd5';
    const piece = album.querySelector('.chess-stamp svg').cloneNode(true);
    piece.classList.add('board-piece');
    const cells = new Map();
    let square = start;
    let moves = 0;

    for (let rank = 5; rank >= 1; rank--) {
      for (const [column, file] of [...files].entries()) {
        const id = file + rank;
        const cell = document.createElement('button');
        cell.type = 'button';
        cell.className = 'puzzle-square' + ((rank + column) % 2 ? ' dark' : '');
        cell.dataset.square = id;
        cell.tabIndex = id === start ? 0 : -1;
        const coord = document.createElement('span');
        coord.className = 'square-coordinate';
        coord.textContent = id;
        cell.append(coord);
        if (id === goal) {
          cell.classList.add('goal');
          const star = document.createElement('span');
          star.className = 'goal-marker';
          star.setAttribute('aria-hidden', 'true');
          star.textContent = '✦';
          cell.append(star);
        }
        if (id === start) cell.classList.add('start');
        board.append(cell);
        cells.set(id, cell);
      }
    }
    function renderBoard(message) {
      for (const [id, cell] of cells) {
        cell.classList.toggle('occupied', id === square);
        const labels = [id];
        if (id === start) labels.push('salida');
        if (id === goal) labels.push('meta');
        if (id === square) labels.push('tu caballo');
        cell.setAttribute('aria-label', labels.join(', '));
        cell.setAttribute('aria-disabled', String(moves >= 2));
      }
      cells.get(square).append(piece);
      status.textContent = message;
    }
    function startPuzzle() {
      square = start;
      moves = 0;
      for (const [id, cell] of cells) cell.tabIndex = id === start ? 0 : -1;
      renderBoard('Tu caballo está en b1. Tienes dos saltos.');
    }
    function play(id) {
      if (moves >= 2) return;
      const dx = Math.abs(files.indexOf(id[0]) - files.indexOf(square[0]));
      const dy = Math.abs(Number(id[1]) - Number(square[1]));
      if (dx * dy !== 2) {
        renderBoard('Desde ' + square + ' el caballo no llega a ' + id + ' en un salto. Prueba otra casilla.');
        return;
      }
      square = id;
      moves++;
      if (square === goal) renderBoard('¡Llegaste! b1 → c3 → d5. Dos saltos justos.');
      else if (moves === 2) renderBoard('Llegaste a ' + id + ' en dos saltos. Vuelve a empezar para probar otra ruta.');
      else renderBoard('Caballo en ' + id + '. Te queda un salto.');
    }
    board.addEventListener('click', event => {
      const cell = event.target.closest('[data-square]');
      if (cell) play(cell.dataset.square);
    });
    board.addEventListener('focusin', event => {
      const focused = event.target.closest('[data-square]');
      if (!focused) return;
      for (const cell of cells.values()) cell.tabIndex = cell === focused ? 0 : -1;
    });
    board.addEventListener('keydown', event => {
      const cell = event.target.closest('[data-square]');
      if (!cell) return;
      const offset = {ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1]}[event.key];
      if (!offset) return;
      event.preventDefault();
      const [file, rank] = cell.dataset.square;
      const col = files.indexOf(file) + offset[0];
      const row = Number(rank) + offset[1];
      if (col >= 0 && col < files.length && row >= 1 && row <= 5) cells.get(files[col] + row).focus();
    });
    startPuzzle();
    reset.addEventListener('click', () => { startPuzzle(); cells.get(start).focus(); });
    function openPuzzle() {
      puzzle.open = true;
      puzzle.querySelector('summary').focus({preventScroll: true});
      puzzle.scrollIntoView({block: 'start'});
    }
    album.querySelector('.chess-stamp').addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (location.hash !== '#ajedrez') location.hash = 'ajedrez';
      openPuzzle();
    });
    window.addEventListener('hashchange', () => {
      if (location.hash === '#ajedrez') openPuzzle();
    });
    if (location.hash === '#ajedrez') openPuzzle();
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
