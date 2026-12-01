(() => {
  'use strict';
  const games = [
    ['snake-evolution','Snake Evolution','Arcade & Action','🐍','#164c59','#142344'],
    ['flappy-challenge','Flappy Challenge','Arcade & Action','🐤','#65417d','#25244f'],
    ['space-shooter','Space Shooter','Arcade & Action','🚀','#243b78','#151a3d'],
    ['brick-breaker','Brick Breaker','Arcade & Action','🧱','#7a3e62','#29204c'],
    ['zombie-survival','Zombie Survival','Arcade & Action','🧟','#355b4a','#182e3b'],
    ['tank-battle','Tank Battle','Arcade & Action','🛡️','#5b5833','#243b3a'],
    ['2048-puzzle','2048 Puzzle','Brain & Puzzle','🔢','#785a32','#35294e'],
    ['sudoku','Sudoku','Brain & Puzzle','🔢','#285c78','#202d50'],
    ['memory-match','Memory Match','Brain & Puzzle','🃏','#6c3c79','#29244d'],
    ['word-connect','Word Connect','Brain & Puzzle','🔤','#376c78','#252b55'],
    ['spot-difference','Spot the Difference','Brain & Puzzle','🔍','#7b5838','#3d3151'],
    ['math-challenge','Math Challenge','Brain & Puzzle','➗','#285b72','#28375a'],
    ['car-parking','Car Parking','Simulation','🚗','#28677b','#26345b'],
    ['farm-life','Farm Life','Simulation','🌱','#3e704d','#263e47'],
    ['shop-tycoon','Shop Tycoon','Simulation','🏪','#785b35','#3e3150'],
    ['city-builder','City Builder','Simulation','🏙️','#365c84','#30264f'],
    ['fishing-adventure','Fishing Adventure','Simulation','🎣','#246b77','#202e53'],
    ['traffic-racer','Traffic Racer','Simulation','🏎️','#69404a','#25284c'],
    ['tic-tac-toe','Tic Tac Toe','Classic & Board','⭕','#3c5585','#342c5c'],
    ['chess','Chess','Classic & Board','♟️','#5b4d3d','#2c2c4a'],
    ['ludo','Ludo','Classic & Board','🎲','#79503b','#39305b'],
    ['8-ball-pool','8 Ball Pool','Classic & Board','🎱','#235c52','#1b3150'],
    ['carrom','Carrom','Classic & Board','⚫','#795b36','#352d4e'],
    ['solitaire','Solitaire','Classic & Board','🂡','#315e55','#202c4c']
  ];
  const $ = id => document.getElementById(id);
  const read = key => { try { const value = JSON.parse(localStorage.getItem(key) || '[]'); return Array.isArray(value) ? value : []; } catch (_) { return []; } };
  let favorites = read('drqr-arcade-favorites');
  let recent = read('drqr-arcade-recent');
  const scores = (() => { try { const v = JSON.parse(localStorage.getItem('drqr-arcade-scores') || '{}'); return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; } catch (_) { return {}; } })();
  let category = 'All';
  const grid = $('gameGrid');
  const safe = value => String(value).replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  function render() {
    const query = $('gameSearch').value.trim().toLowerCase();
    const visible = games.filter(g => {
      const matchesCategory = category === 'All' || (category === 'Favorites' ? favorites.includes(g[0]) : g[2] === category);
      return matchesCategory && (g[1].toLowerCase().includes(query) || g[2].toLowerCase().includes(query));
    });
    grid.innerHTML = visible.map(g => {
      const fav = favorites.includes(g[0]);
      return '<article class="game-card"><div class="game-art" style="--art1:'+g[4]+';--art2:'+g[5]+';--glow:'+g[4]+'"><span>'+g[3]+'</span></div><div class="game-card-body"><div class="game-card-top"><h3>'+safe(g[1])+'</h3><button class="favorite-btn '+(fav?'selected':'')+'" data-favorite="'+g[0]+'" aria-label="'+(fav?'Remove from':'Add to')+' favorites" aria-pressed="'+fav+'">'+(fav?'♥':'♡')+'</button></div><div class="game-card-meta"><span class="game-category">'+safe(g[2])+'</span><span class="game-status ready">PLAYABLE</span></div><a class="play-soon play-now" href="arcade-play.html?id='+encodeURIComponent(g[0])+'">▶ Play Now</a></div></article>';
    }).join('');
    $('emptyState').hidden = visible.length > 0;
    $('favoriteCount').textContent = favorites.length;
    $('recentCount').textContent = recent.length;
    $('scoreCount').textContent = Object.keys(scores).length;
  }
  $('categoryFilters').addEventListener('click', event => {
    const button = event.target.closest('[data-category]');
    if (!button) return;
    category = button.dataset.category;
    document.querySelectorAll('.filter-chip').forEach(el => el.classList.toggle('active', el === button));
    render();
  });
  grid.addEventListener('click', event => {
    const button = event.target.closest('[data-favorite]');
    if (!button) return;
    const id = button.dataset.favorite;
    favorites = favorites.includes(id) ? favorites.filter(x => x !== id) : [...favorites, id];
    try { localStorage.setItem('drqr-arcade-favorites', JSON.stringify(favorites)); } catch (_) {}
    render();
  });
  grid.addEventListener('click', event => { const link = event.target.closest('.play-now'); if (!link) return; const card = link.closest('.game-card'); const title = card && card.querySelector('h3'); const match = games.find(g => g[1] === (title && title.textContent)); if (match) { recent = [match[0], ...recent.filter(x => x !== match[0])].slice(0, 8); try { localStorage.setItem('drqr-arcade-recent', JSON.stringify(recent)); } catch (_) {} } });
  $('gameSearch').addEventListener('input', render);
  $('totalGames').textContent = games.length;
  render();
})();