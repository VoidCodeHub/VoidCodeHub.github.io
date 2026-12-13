// VoidCodeHub — Interactive Portal Scripts

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initRepositories();
  initCopyTriggers();
});

function initMobileMenu() {
  const btn = document.getElementById('mobile-menu-btn');
  const menu = document.getElementById('mobile-menu');
  if (!btn || !menu) return;

  btn.addEventListener('click', () => {
    menu.classList.toggle('hidden');
  });

  menu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.add('hidden');
    });
  });
}

const FALLBACK_REPOS = [
  {
    name: 'VoidCodeHub.github.io',
    html_url: 'https://github.com/VoidCodeHub/VoidCodeHub.github.io',
    homepage: 'https://voidcodehub.github.io',
    description: 'Official website for VoidCodeHub — Open-source software hub for everyday tools, Android apps, Windows utilities, and Linux CLI projects.',
    language: 'JavaScript',
    stargazers_count: 0,
    forks_count: 0,
    topics: ['website', 'open-source', 'voidcodehub'],
    updated_at: '2026-12-13T09:00:00Z'
  },
  {
    name: '.github',
    html_url: 'https://github.com/VoidCodeHub/.github',
    homepage: 'https://voidcodehub.github.io',
    description: 'Organization profile, community health files, and default repository templates for VoidCodeHub.',
    language: 'Markdown',
    stargazers_count: 0,
    forks_count: 0,
    topics: ['organization', 'profile'],
    updated_at: '2026-12-13T08:58:00Z'
  },
  {
    name: 'smoke-iso',
    html_url: 'https://github.com/VoidCodeHub/smoke-iso',
    homepage: 'https://voidcodehub.github.io/#projects',
    description: 'Official archiso profile and build recipes for generating SMOKE OS live media.',
    language: 'Shell',
    stargazers_count: 0,
    forks_count: 0,
    topics: ['linux', 'archiso', 'hyprland'],
    updated_at: '2026-12-13T08:58:00Z'
  },
  {
    name: 'smoke-configs',
    html_url: 'https://github.com/VoidCodeHub/smoke-configs',
    homepage: 'https://voidcodehub.github.io/#projects',
    description: 'Official dotfiles, desktop configurations, and themes for SMOKE OS.',
    language: 'QML',
    stargazers_count: 0,
    forks_count: 0,
    topics: ['linux', 'dotfiles', 'hyprland'],
    updated_at: '2026-12-13T08:58:00Z'
  }
];

function classifyRepo(repo) {
  const haystack = `${repo.name || ''} ${repo.description || ''} ${(repo.topics || []).join(' ')} ${repo.language || ''}`.toLowerCase();
  if (haystack.includes('android') || haystack.includes('kotlin') || haystack.includes('apk')) return 'android';
  if (haystack.includes('windows') || haystack.includes('win32') || haystack.includes('powershell')) return 'windows';
  if (haystack.includes('linux') || haystack.includes('cli') || haystack.includes('shell') || haystack.includes('archiso') || haystack.includes('dotfiles')) return 'linux';
  return 'tools';
}

function formatRelativeDate(isoString) {
  if (!isoString) return 'Recently';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return 'Recently';
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

async function initRepositories() {
  const grid = document.getElementById('repos-grid');
  const searchInput = document.getElementById('repo-search');
  const filterBtns = document.querySelectorAll('.repo-filter-btn');
  const emptyState = document.getElementById('repos-empty');

  if (!grid) return;

  let repos = FALLBACK_REPOS;
  try {
    const res = await fetch('https://api.github.com/orgs/VoidCodeHub/repos?sort=updated&per_page=100');
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data) && data.length > 0) {
        repos = data.filter(r => !r.archived);
      }
    }
  } catch (err) {
    console.log('Using fallback repositories:', err);
  }

  // Update stats
  const totalStars = repos.reduce((sum, r) => sum + (Number(r.stargazers_count) || 0), 0);
  document.querySelectorAll('.stat-repo-count').forEach(el => {
    el.textContent = String(repos.length);
  });
  document.querySelectorAll('.stat-star-count').forEach(el => {
    el.textContent = String(totalStars);
  });

  let activeFilter = 'all';
  let query = '';

  function render() {
    const filtered = repos.filter(repo => {
      const cat = classifyRepo(repo);
      const matchesFilter = activeFilter === 'all' || cat === activeFilter;
      const text = `${repo.name || ''} ${repo.description || ''} ${repo.language || ''} ${(repo.topics || []).join(' ')}`.toLowerCase();
      const matchesQuery = query === '' || text.includes(query);
      return matchesFilter && matchesQuery;
    });

    if (filtered.length === 0) {
      grid.innerHTML = '';
      if (emptyState) emptyState.classList.remove('hidden');
      return;
    }

    if (emptyState) emptyState.classList.add('hidden');

    grid.innerHTML = filtered.map(repo => {
      const name = escapeHtml(repo.name || 'repository');
      const url = escapeHtml(repo.html_url || `https://github.com/VoidCodeHub/${name}`);
      const desc = escapeHtml(repo.description || 'Open-source software maintained by VoidCodeHub.');
      const lang = escapeHtml(repo.language || 'Open Source');
      const stars = Number.isFinite(repo.stargazers_count) ? repo.stargazers_count : 0;
      const forks = Number.isFinite(repo.forks_count) ? repo.forks_count : 0;
      const updated = escapeHtml(formatRelativeDate(repo.updated_at));
      const topics = Array.isArray(repo.topics) ? repo.topics.slice(0, 3) : [];
      const homepage = repo.homepage && /^https?:\/\//i.test(repo.homepage) ? escapeHtml(repo.homepage) : '';

      return `
        <article class="surface-card p-6 flex flex-col justify-between gap-5">
          <div class="space-y-3">
            <div class="flex items-start justify-between gap-3">
              <a href="${url}" target="_blank" rel="noopener noreferrer" class="flex items-center gap-2.5 min-w-0 group">
                <span class="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center text-cyan-400 flex-shrink-0">
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                  </svg>
                </span>
                <h4 class="font-mono font-semibold text-base text-white group-hover:text-cyan-400 transition-colors truncate">${name}</h4>
              </a>
              <span class="text-[11px] font-mono text-slate-400 flex-shrink-0 pt-1">${updated}</span>
            </div>

            <p class="text-sm text-slate-400 leading-relaxed">${desc}</p>

            ${topics.length > 0 ? `
              <div class="flex flex-wrap gap-1.5 pt-1">
                ${topics.map(t => `<span class="px-2 py-0.5 text-[11px] font-mono rounded-md bg-white/[0.04] border border-white/10 text-slate-300">${escapeHtml(t)}</span>`).join('')}
              </div>
            ` : ''}
          </div>

          <div class="pt-4 border-t border-white/5 flex items-center justify-between gap-3 text-xs font-mono text-slate-400">
            <div class="flex items-center gap-4">
              <span class="inline-flex items-center gap-1.5 text-cyan-300">
                <span class="w-2 h-2 rounded-full bg-cyan-400"></span>
                ${lang}
              </span>
              <span>★ ${stars}</span>
              <span>⑂ ${forks}</span>
            </div>
            <div class="flex items-center gap-3">
              ${homepage ? `<a href="${homepage}" target="_blank" rel="noopener noreferrer" class="text-slate-300 hover:text-cyan-400 transition-colors">Site</a>` : ''}
              <a href="${url}" target="_blank" rel="noopener noreferrer" class="text-cyan-400 hover:text-cyan-300 transition-colors">Source &rarr;</a>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  if (searchInput) {
    searchInput.addEventListener('input', e => {
      query = e.target.value.toLowerCase().trim();
      render();
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => {
        b.classList.remove('bg-cyan-500/15', 'text-cyan-300', 'border-cyan-500/40');
        b.classList.add('bg-white/[0.03]', 'text-slate-400', 'border-white/10');
      });
      btn.classList.remove('bg-white/[0.03]', 'text-slate-400', 'border-white/10');
      btn.classList.add('bg-cyan-500/15', 'text-cyan-300', 'border-cyan-500/40');
      activeFilter = btn.dataset.filter || 'all';
      render();
    });
  });

  render();
}

function initCopyTriggers() {
  document.querySelectorAll('.copy-trigger').forEach(btn => {
    btn.addEventListener('click', () => {
      const text = btn.dataset.copyText;
      if (!text) return;

      navigator.clipboard.writeText(text).then(() => {
        const original = btn.innerHTML;
        btn.innerHTML = '<span class="text-cyan-400">Copied!</span>';
        setTimeout(() => {
          btn.innerHTML = original;
        }, 1800);
      }).catch(err => {
        console.error('Copy failed:', err);
      });
    });
  });
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
