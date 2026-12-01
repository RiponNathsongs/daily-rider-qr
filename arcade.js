(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  $('totalGames').textContent = '0';
  $('favoriteCount').textContent = '0';
  $('recentCount').textContent = '0';
  $('scoreCount').textContent = '0';
  $('gameGrid').innerHTML = '';
  $('emptyState').hidden = false;
  $('gameSearch').disabled = true;
  $('gameSearch').placeholder = 'New games coming soon';
  $('categoryFilters').hidden = true;
})();