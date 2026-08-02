/**
 * Legends of Dragon — Wiki Site
 * Navigation, animations, leaderboard & interactions
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initWikiTabs();
  initLeaderboard();
  initParticles();
  initMobileMenu();
});

/* ===== Navigation & Page Transitions ===== */
function initNavigation() {
  const navButtons = document.querySelectorAll('[data-nav]');
  const sections = document.querySelectorAll('.page-section');
  const breathOverlay = document.getElementById('breath-overlay');

  navButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const target = btn.dataset.nav;
      navigateTo(target, navButtons, sections, breathOverlay);
    });
  });
}

function navigateTo(targetId, navButtons, sections, breathOverlay) {
  if (breathOverlay) {
    breathOverlay.classList.add('active');
    setTimeout(() => breathOverlay.classList.remove('active'), 800);
  }

  navButtons.forEach(btn => {
    btn.classList.toggle('active', btn.dataset.nav === targetId);
  });

  sections.forEach(section => {
    const isTarget = section.id === `section-${targetId}`;
    section.classList.toggle('active', isTarget);
  });

  closeMobileMenu();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ===== Wiki Tabs ===== */
function initWikiTabs() {
  const tabs = document.querySelectorAll('.wiki-tab');
  const panels = document.querySelectorAll('.wiki-panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.wikiTab;

      tabs.forEach(t => t.classList.toggle('active', t === tab));
      panels.forEach(p => {
        p.classList.toggle('active', p.id === `wiki-${target}`);
      });
    });
  });
}

/* ===== Leaderboard Data & Filters ===== */
const LEADERBOARD_DATA = {
  all: [
    { rank: 1, name: 'EjderhaKrali', speed: '1.2T', rebirth: 47, pet: '👑 Altın Ejderha Kralı', change: 'up' },
    { rank: 2, name: 'DragonSlayer_TR', speed: '847.2B', rebirth: 42, pet: '💎 Kristal Ejderha', change: 'same' },
    { rank: 3, name: 'SpeedMaster99', speed: '623.8B', rebirth: 38, pet: '⚡ Fırtına Ejderhası', change: 'down' },
    { rank: 4, name: 'AlevRüzgarı', speed: '512.1B', rebirth: 35, pet: '🔥 İnferno Ejderhası', change: 'up' },
    { rank: 5, name: 'BuzulSavaşçı', speed: '489.6B', rebirth: 33, pet: '❄️ Buzul Ejderhası', change: 'up' },
    { rank: 6, name: 'GölgeAvci', speed: '445.3B', rebirth: 31, pet: '🌑 Gölge Ejderhası', change: 'down' },
    { rank: 7, name: 'HizliKanat', speed: '398.7B', rebirth: 29, pet: '🐲 Yeşil Ejderha', change: 'up' },
    { rank: 8, name: 'RobloxPro_TR', speed: '367.2B', rebirth: 27, pet: '⚡ Fırtına Ejderhası', change: 'same' },
    { rank: 9, name: 'EjderhaYavrusu', speed: '334.5B', rebirth: 25, pet: '🔥 İnferno Ejderhası', change: 'up' },
    { rank: 10, name: 'TurboDragon', speed: '301.8B', rebirth: 24, pet: '❄️ Buzul Ejderhası', change: 'down' },
  ],
  weekly: [
    { rank: 1, name: 'AlevRüzgarı', speed: '89.4B', rebirth: 35, pet: '🔥 İnferno Ejderhası', change: 'up' },
    { rank: 2, name: 'EjderhaKrali', speed: '76.2B', rebirth: 47, pet: '👑 Altın Ejderha Kralı', change: 'same' },
    { rank: 3, name: 'HizliKanat', speed: '68.1B', rebirth: 29, pet: '🐲 Yeşil Ejderha', change: 'up' },
    { rank: 4, name: 'DragonSlayer_TR', speed: '62.5B', rebirth: 42, pet: '💎 Kristal Ejderha', change: 'down' },
    { rank: 5, name: 'BuzulSavaşçı', speed: '58.3B', rebirth: 33, pet: '❄️ Buzul Ejderhası', change: 'up' },
    { rank: 6, name: 'SpeedMaster99', speed: '54.7B', rebirth: 38, pet: '⚡ Fırtına Ejderhası', change: 'down' },
    { rank: 7, name: 'GölgeAvci', speed: '49.2B', rebirth: 31, pet: '🌑 Gölge Ejderhası', change: 'up' },
    { rank: 8, name: 'TurboDragon', speed: '45.8B', rebirth: 24, pet: '❄️ Buzul Ejderhası', change: 'up' },
    { rank: 9, name: 'RobloxPro_TR', speed: '41.3B', rebirth: 27, pet: '⚡ Fırtına Ejderhası', change: 'same' },
    { rank: 10, name: 'EjderhaYavrusu', speed: '38.6B', rebirth: 25, pet: '🔥 İnferno Ejderhası', change: 'down' },
  ],
  monthly: [
    { rank: 1, name: 'EjderhaKrali', speed: '312.5B', rebirth: 47, pet: '👑 Altın Ejderha Kralı', change: 'up' },
    { rank: 2, name: 'DragonSlayer_TR', speed: '278.4B', rebirth: 42, pet: '💎 Kristal Ejderha', change: 'up' },
    { rank: 3, name: 'AlevRüzgarı', speed: '245.7B', rebirth: 35, pet: '🔥 İnferno Ejderhası', change: 'up' },
    { rank: 4, name: 'SpeedMaster99', speed: '221.3B', rebirth: 38, pet: '⚡ Fırtına Ejderhası', change: 'down' },
    { rank: 5, name: 'BuzulSavaşçı', speed: '198.6B', rebirth: 33, pet: '❄️ Buzul Ejderhası', change: 'up' },
    { rank: 6, name: 'GölgeAvci', speed: '176.2B', rebirth: 31, pet: '🌑 Gölge Ejderhası', change: 'same' },
    { rank: 7, name: 'HizliKanat', speed: '154.8B', rebirth: 29, pet: '🐲 Yeşil Ejderha', change: 'up' },
    { rank: 8, name: 'RobloxPro_TR', speed: '142.1B', rebirth: 27, pet: '⚡ Fırtına Ejderhası', change: 'down' },
    { rank: 9, name: 'TurboDragon', speed: '128.9B', rebirth: 24, pet: '❄️ Buzul Ejderhası', change: 'up' },
    { rank: 10, name: 'EjderhaYavrusu', speed: '115.4B', rebirth: 25, pet: '🔥 İnferno Ejderhası', change: 'down' },
  ],
};

function initLeaderboard() {
  const tbody = document.getElementById('leaderboard-body');
  const filterButtons = document.querySelectorAll('.filter-btn');

  if (!tbody) return;

  renderLeaderboard('all', tbody);

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.toggle('active', b === btn));
      renderLeaderboard(btn.dataset.filter, tbody);
    });
  });
}

function renderLeaderboard(filter, tbody) {
  const data = LEADERBOARD_DATA[filter] || LEADERBOARD_DATA.all;

  tbody.innerHTML = data.map(player => `
    <tr class="leaderboard-row">
      <td class="rank-cell">#${player.rank}</td>
      <td>${player.name}</td>
      <td><strong>${player.speed}</strong> km/s</td>
      <td>${player.rebirth}</td>
      <td>${player.pet}</td>
      <td class="change-${player.change}">
        ${getChangeIcon(player.change)}
      </td>
    </tr>
  `).join('');
}

function getChangeIcon(change) {
  switch (change) {
    case 'up': return '▲ Yükseldi';
    case 'down': return '▼ Düştü';
    default: return '— Sabit';
  }
}

/* ===== Floating Particles (Dragon Ember) ===== */
function initParticles() {
  const container = document.getElementById('particles');
  if (!container) return;

  const colors = ['#ff6b2b', '#4dd9ff', '#c9a227', '#1a3a2a'];
  const count = 30;

  for (let i = 0; i < count; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    particle.style.left = `${Math.random() * 100}%`;
    particle.style.background = colors[Math.floor(Math.random() * colors.length)];
    particle.style.animationDuration = `${8 + Math.random() * 12}s`;
    particle.style.animationDelay = `${Math.random() * 10}s`;
    particle.style.width = `${2 + Math.random() * 4}px`;
    particle.style.height = particle.style.width;
    particle.style.opacity = `${0.2 + Math.random() * 0.5}`;
    container.appendChild(particle);
  }
}

/* ===== Mobile Menu ===== */
function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (!menuBtn || !mobileMenu) return;

  menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });
}

function closeMobileMenu() {
  const mobileMenu = document.getElementById('mobile-menu');
  if (mobileMenu) {
    mobileMenu.classList.add('hidden');
  }
}

/* ===== Wing Button Ripple Effect ===== */
document.querySelectorAll('.wing-btn').forEach(btn => {
  btn.addEventListener('mouseenter', () => {
    btn.style.transition = 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), box-shadow 0.3s';
  });
});
